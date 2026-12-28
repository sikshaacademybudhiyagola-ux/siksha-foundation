/* Siksha Student App — Interactive Logic (PWA, Shared Progress, Live IST Timer, AI Helper) */
(() => {
  'use strict';

  const CFG = window.SIKSHA_APP_CONFIG || { weeks: [], vault: [], meet: {} };
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

  const PROGRESS_KEY = 'siksha_ds_progress_v1'; // Shared with main website!
  const PROFILE_KEY = 'siksha_student_profile_v1';
  const LANG_KEY = 'siksha_app_lang_v1';
  const AI_KEY = 'siksha_app_ai_history_v1';

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function showToast(msg) {
    const el = $('#app-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2800);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(`${label} copied!`))
        .catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`${label} copied!`);
    } catch {
      showToast('Copy failed — please copy manually.');
    }
    document.body.removeChild(ta);
  }

  /* ---------- i18n (EN / हिं) ---------- */
  const I18N = {
    en: {
      installBtn: 'Install',
      navHome: 'Today',
      navCourse: '60-Day',
      navClass: 'Class',
      navAi: 'AI Help',
      navProfile: 'Profile',
      fullWebsite: 'Full Website',
      istTimeLabel: 'IST Time',
      securityRule: '<strong>सुरक्षा नियम:</strong> Live Meet लिंक केवल Verified/Green-Listed छात्रों को Classroom या WhatsApp पर मिलेगा।',
      qtMeet: 'Live Meet',
      qtMeetSub: 'Join class',
      qtClassroom: 'Classroom',
      qtClassroomSub: '00 | Start Here',
      qtAi: 'AI Help',
      qtAiSub: 'Ask doubts',
      qtHelp: 'WhatsApp',
      todayLessonTitle: "Today's Class Topic",
      askAiToday: 'Practice with AI Tutor →',
      viewAll60: 'All 60 Days →',
      formulaEyebrow: 'Daily 90-Minute Class Formula',
      formulaTitle: '7:00 PM – 8:30 PM IST (Easy & Practical)',
      f1: 'Warm-up & Revision',
      f2: 'Easy Live Demo',
      f3: 'Hands-on Practice',
      f4: 'Homework & Tip',
      installCardTitle: 'Add Siksha App to Your Phone',
      installCardSub: 'Opens full-screen like an Android/iPhone app & works offline on slow internet.',
      installCta: 'How to Install',
      courseTitle: '60-Day Course Tracker',
      filterAll: 'All',
      filterPending: 'Pending',
      filterDone: 'Done',
      evalEyebrow: 'Evaluation System (100 Marks)',
      evalTitle: 'How Your Progress Is Scored',
      m1: 'Daily Attendance & Practice',
      m2: 'Weekly Mini Projects',
      m3: 'Final Live Client Project',
      m4: 'Practical Test + Presentation',
      classTitle: 'Live Class & Vault',
      classSub: 'Meet launcher, pre-class rules & Drive file codes',
      readyEyebrow: 'Pre-Class Checklist',
      readyTitle: '5 Rules Before You Join',
      vaultTitle: 'Quick Notes & Drive Codes',
      profileTitle: 'My Student Profile',
      profileSub: 'Saved safely on your phone only (no password needed)',
      fldName: 'Full Name',
      fldPhone: 'WhatsApp Number',
      fldVillage: 'Village / City',
      fldBatch: 'Batch',
      saveProfile: 'Save Profile',
      shareProgress: 'Share on WhatsApp',
      appControlsTitle: 'App & Progress Tools',
      officialLinks: 'Official Links'
    },
    hi: {
      installBtn: 'इंस्टॉल',
      navHome: 'आज',
      navCourse: '60-दिन',
      navClass: 'क्लास',
      navAi: 'AI मदद',
      navProfile: 'मेरा',
      fullWebsite: 'पूरी वेबसाइट',
      istTimeLabel: 'भारत समय',
      securityRule: '<strong>सुरक्षा नियम:</strong> Live Meet लिंक केवल Verified/Green-Listed छात्रों को Classroom या WhatsApp पर मिलेगा।',
      qtMeet: 'Live Meet',
      qtMeetSub: 'क्लास जुड़ें',
      qtClassroom: 'Classroom',
      qtClassroomSub: '00 | Start Here',
      qtAi: 'AI मदद',
      qtAiSub: 'डाउट पूछें',
      qtHelp: 'WhatsApp',
      todayLessonTitle: 'आज की क्लास का विषय',
      askAiToday: 'AI से अभ्यास करें →',
      viewAll60: 'सभी 60 दिन →',
      formulaEyebrow: 'रोज़ाना 90 मिनट की क्लास का फॉर्मूला',
      formulaTitle: 'शाम 7:00 – 8:30 बजे (आसान व प्रैक्टिकल)',
      f1: 'रिवीजन और डाउट्स',
      f2: 'आसान लाइव डेमो',
      f3: 'खुद प्रैक्टिस करें',
      f4: 'होमवर्क और टिप',
      installCardTitle: 'फोन में शिक्षा ऐप जोड़ें',
      installCardSub: 'बिना डाउनलोड खर्च के असली ऐप जैसा खुलेगा और धीमे नेटवर्क में भी चलेगा।',
      installCta: 'कैसे इंस्टॉल करें',
      courseTitle: '60-Day कोर्स ट्रैकर',
      filterAll: 'सभी',
      filterPending: 'बाकी',
      filterDone: 'पूरे हुए',
      evalEyebrow: 'मूल्यांकन सिस्टम (100 अंक)',
      evalTitle: 'आपकी प्रोग्रेस कैसे नापी जाती है',
      m1: 'रोज़ाना हाज़िरी और प्रैक्टिस',
      m2: 'वीकली मिनी प्रोजेक्ट्स',
      m3: 'फाइनल लाइव क्लाइंट प्रोजेक्ट',
      m4: 'प्रैक्टिकल टेस्ट + प्रेज़ेंटेशन',
      classTitle: 'लाइव क्लास और नोट्स',
      classSub: 'Meet लॉन्चर, क्लास नियम और Drive फाइल कोड',
      readyEyebrow: 'क्लास से पहले चेकलिस्ट',
      readyTitle: 'जुड़ने से पहले 5 नियम',
      vaultTitle: 'जरूरी नोट्स और Drive कोड',
      profileTitle: 'मेरी स्टूडेंट प्रोफ़ाइल',
      profileSub: 'सिर्फ़ आपके फोन में सुरक्षित सेव (कोई पासवर्ड नहीं)',
      fldName: 'पूरा नाम',
      fldPhone: 'WhatsApp नंबर',
      fldVillage: 'गाँव / शहर',
      fldBatch: 'बैच',
      saveProfile: 'प्रोफ़ाइल सेव करें',
      shareProgress: 'WhatsApp पर शेयर',
      appControlsTitle: 'ऐप और प्रोग्रेस टूल्स',
      officialLinks: 'आधिकारिक लिंक'
    }
  };

  let lang = 'en';
  try {
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === 'hi' || savedLang === 'en') lang = savedLang;
  } catch {}

  function applyLang(nextLang) {
    lang = nextLang === 'hi' ? 'hi' : 'en';
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
    document.documentElement.lang = lang;
    $$('[data-lang]').forEach((b) => b.classList.toggle('is-active', b.dataset.lang === lang));
    const dict = I18N[lang];
    $$('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) el.innerHTML = dict[k];
    });
    updateClockAndStatus();
    renderProfileHeader();
  }

  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  /* ---------- Navigation (5 App Views + Hash Routing) ---------- */
  const VALID_VIEWS = ['home', 'course', 'class', 'ai', 'profile'];
  function showView(view, updateHash = true) {
    const target = VALID_VIEWS.includes(view) ? view : 'home';
    $$('.app-view').forEach((v) => v.classList.toggle('is-active', v.id === `view-${target}`));
    $$('[data-nav]').forEach((btn) => btn.classList.toggle('is-active', btn.dataset.nav === target));
    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, '', `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (target === 'ai') {
      const box = $('#app-ai-messages');
      if (box) box.scrollTop = box.scrollHeight;
    }
  }

  $$('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      showView(btn.dataset.nav);
    });
  });

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    if (VALID_VIEWS.includes(h)) showView(h, false);
  });

  /* ---------- Shared 60-Day Progress State ---------- */
  let completedDays = new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]');
    if (Array.isArray(raw)) completedDays = new Set(raw.map(Number).filter((n) => n >= 1 && n <= 60));
  } catch {}

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(Array.from(completedDays).sort((a, b) => a - b)));
    } catch {}
  }

  function findDayInfo(dayNum) {
    for (const w of CFG.weeks || []) {
      for (const d of w.days) {
        if (d[0] === dayNum) return { week: w, day: d[0], topic: d[1], tag: d[2] || '' };
      }
    }
    return { week: { week: 1, motto: '' }, day: 1, topic: 'Digital Skills Batch Launch Day', tag: '' };
  }

  /* ---------- Live IST Clock & Batch Status ---------- */
  function getIstNow() {
    const now = new Date();
    return new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  }

  function getBatchDayInfo() {
    const ist = getIstNow();
    const todayMid = Date.UTC(ist.getFullYear(), ist.getMonth(), ist.getDate());
    const [y, m, d] = CFG.batchStartUtc || [2026, 11, 28];
    const startMid = Date.UTC(y, m, d);
    const dayNum = Math.floor((todayMid - startMid) / 86400000) + 1;
    const mins = ist.getHours() * 60 + ist.getMinutes();
    const lobbyStart = (CFG.batchStartHourIst || 19) * 60 + (CFG.batchStartMinIst || 0) - 15; // 6:45 PM
    const classEnd = (CFG.batchEndHourIst || 20) * 60 + (CFG.batchEndMinIst || 30); // 8:30 PM

    if (dayNum < 1) return { state: 'upcoming', day: 1, daysLeft: 1 - dayNum, mins, lobbyStart, classEnd, ist };
    if (dayNum > 60) return { state: 'completed', day: 60, mins, lobbyStart, classEnd, ist };
    const isLiveNow = mins >= lobbyStart && mins <= classEnd;
    if (mins > classEnd && dayNum < 60) {
      const nextDate = new Date(todayMid + 86400000);
      const nextLabel = nextDate.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
      return { state: 'afterClass', day: dayNum, nextDay: dayNum + 1, nextLabel, mins, lobbyStart, classEnd, ist };
    }
    return { state: isLiveNow ? 'liveNow' : 'active', day: dayNum, mins, lobbyStart, classEnd, ist };
  }

  function pad(n) { return String(Math.floor(n)).padStart(2, '0'); }

  function updateClockAndStatus() {
    const info = getBatchDayInfo();
    const ist = info.ist;
    const clockEl = $('#ist-clock-val');
    const cdLabel = $('#countdown-label');
    const cdVal = $('#countdown-val');
    const chip = $('#live-status-chip');
    const headline = $('#live-headline');

    if (clockEl) {
      let hr = ist.getHours();
      const ampm = hr >= 12 ? 'PM' : 'AM';
      hr = hr % 12 || 12;
      clockEl.textContent = `${pad(hr)}:${pad(ist.getMinutes())}:${pad(ist.getSeconds())} ${ampm}`;
    }

    if (info.state === 'liveNow') {
      if (chip) { chip.textContent = `● LIVE NOW · DAY ${info.day}/60`; chip.classList.add('is-live'); }
      if (headline) headline.textContent = lang === 'hi' ? 'क्लास अभी चालू है — जुड़ें!' : 'Class is Live — Join Now!';
      if (cdLabel) cdLabel.textContent = 'Session Ends In';
      const endSec = info.classEnd * 60 - (ist.getHours() * 3600 + ist.getMinutes() * 60 + ist.getSeconds());
      if (cdVal) cdVal.textContent = `${pad(Math.max(0, endSec) / 3600)}:${pad((Math.max(0, endSec) % 3600) / 60)}:${pad(Math.max(0, endSec) % 60)}`;
    } else if (info.state === 'afterClass') {
      if (chip) { chip.textContent = `DAY ${info.day} DONE · NEXT: DAY ${info.nextDay}`; chip.classList.remove('is-live'); }
      if (headline) headline.textContent = lang === 'hi' ? `अगली: Day ${info.nextDay} · ${info.nextLabel} · 7:00 PM` : `Next: Day ${info.nextDay} · ${info.nextLabel} · 7:00 PM IST`;
      const targetSec = (CFG.batchStartHourIst || 19) * 3600;
      const curSec = ist.getHours() * 3600 + ist.getMinutes() * 60 + ist.getSeconds();
      const diff = 86400 - curSec + targetSec;
      if (cdLabel) cdLabel.textContent = `Day ${info.nextDay} In`;
      if (cdVal) cdVal.textContent = `${pad(diff / 3600)}:${pad((diff % 3600) / 60)}:${pad(diff % 60)}`;
    } else if (info.state === 'upcoming') {
      if (chip) { chip.textContent = `STARTS IN ${info.daysLeft}D · 28 DEC`; chip.classList.remove('is-live'); }
      if (headline) headline.textContent = 'Mon, 28 Dec · 7:00 PM IST';
      if (cdLabel) cdLabel.textContent = 'Starts In';
      if (cdVal) cdVal.textContent = `${info.daysLeft} day${info.daysLeft > 1 ? 's' : ''}`;
    } else if (info.state === 'active') {
      if (chip) { chip.textContent = `BATCH LIVE · DAY ${info.day} OF 60`; chip.classList.remove('is-live'); }
      if (headline) headline.textContent = lang === 'hi' ? `दिन ${info.day}/60 · शाम 7:00 बजे` : `Day ${info.day} of 60 · 7:00 PM IST`;
      const targetSec = (CFG.batchStartHourIst || 19) * 3600;
      const curSec = ist.getHours() * 3600 + ist.getMinutes() * 60 + ist.getSeconds();
      const diff = curSec < targetSec ? targetSec - curSec : 86400 - curSec + targetSec;
      if (cdLabel) cdLabel.textContent = curSec < targetSec ? 'Starts In' : 'Next Class In';
      if (cdVal) cdVal.textContent = `${pad(diff / 3600)}:${pad((diff % 3600) / 60)}:${pad(diff % 60)}`;
    } else {
      if (chip) { chip.textContent = 'BATCH COMPLETED · 60/60'; chip.classList.remove('is-live'); }
      if (headline) headline.textContent = '60-Day Digital Skills Graduate!';
      if (cdLabel) cdLabel.textContent = 'Status';
      if (cdVal) cdVal.textContent = 'Done';
    }

    renderTodayLesson(info.state === 'afterClass' ? info.nextDay : info.day, info.state === 'afterClass');
  }

  let currentTodayDay = 1;
  let currentIsPreview = false;
  function renderTodayLesson(dayNum, isPreview = false) {
    currentTodayDay = dayNum;
    currentIsPreview = isPreview;
    const item = findDayInfo(dayNum);
    const eyebrow = $('#today-day-eyebrow');
    const topic = $('#today-topic-text');
    const motto = $('#today-motto-text');
    const btn = $('#today-complete-btn');
    const btnTxt = $('#today-complete-text');

    if (eyebrow) eyebrow.textContent = `${isPreview ? 'NEXT CLASS · ' : ''}Day ${item.day} of 60 · Week ${item.week.week}${item.tag ? ' · ' + item.tag : ''}`;
    if (topic) topic.textContent = item.topic;
    if (motto) motto.textContent = item.week.motto ? `“${item.week.motto}”` : '';

    const done = completedDays.has(item.day);
    if (btn) {
      btn.classList.toggle('is-done', done);
      btn.setAttribute('aria-pressed', String(done));
    }
    if (btnTxt) btnTxt.textContent = done ? (lang === 'hi' ? 'पूरा हुआ ✓' : 'Completed ✓') : (lang === 'hi' ? 'पूर्ण मार्क करें' : 'Mark Done');
  }

  function updateProgressUI() {
    const doneCount = completedDays.size;
    const pct = Math.round((doneCount / 60) * 100);
    const circ = 207.35; // 2 * pi * 33
    const fill = $('#home-ring-fill');
    if (fill) fill.setAttribute('stroke-dashoffset', String(circ - (circ * pct) / 100));
    if ($('#home-ring-pct')) $('#home-ring-pct').textContent = `${pct}%`;
    if ($('#home-ring-days')) $('#home-ring-days').textContent = `${doneCount}/60`;
    if ($('#course-bar-fill')) $('#course-bar-fill').style.width = `${pct}%`;
    if ($('#course-progress-summary')) {
      $('#course-progress-summary').textContent = lang === 'hi'
        ? `${doneCount} / 60 दिन पूरे (${pct}% · आपके फोन में सेव)`
        : `${doneCount} / 60 days completed (${pct}% · saved on device)`;
    }
    renderTodayLesson(currentTodayDay, currentIsPreview);
  }

  $('#today-complete-btn')?.addEventListener('click', () => {
    if (completedDays.has(currentTodayDay)) {
      completedDays.delete(currentTodayDay);
      showToast(`Day ${currentTodayDay} unmarked.`);
    } else {
      completedDays.add(currentTodayDay);
      showToast(`Shabash! Day ${currentTodayDay} completed!`);
    }
    saveProgress();
    updateProgressUI();
    renderCourseList();
  });

  $('#today-ask-ai-btn')?.addEventListener('click', () => {
    const item = findDayInfo(currentTodayDay);
    showView('ai');
    sendAiQuestion(`Day ${item.day}: ${item.topic} — mujhe yeh aasaan bhasha me samjhao aur 1 practice task do.`);
  });

  $('#home-verify-btn')?.addEventListener('click', () => {
    if (CFG.profileFormUrl && /^https:\/\/(docs\.google\.com\/forms|forms\.gle)\//i.test(CFG.profileFormUrl)) {
      window.open(CFG.profileFormUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const profile = loadProfile();
    const msg = `Namaste! I want to verify my profile for Siksha AcadE's 60-Day Digital Skills Batch.\nName: ${profile.name || '________'}\nVillage: ${profile.village || '________'}`;
    window.open(`https://wa.me/${CFG.phoneRaw}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp to verify your profile.');
  });

  /* ---------- 60-Day Course Tracker ---------- */
  let activeWeek = 1; // 0 = All weeks
  let courseFilter = 'all';
  const weekTabsEl = $('#app-week-tabs');
  const weekListEl = $('#app-week-list');
  const courseSearchEl = $('#course-search');

  function renderWeekTabs() {
    if (!weekTabsEl) return;
    const items = [{ week: 0, label: lang === 'hi' ? 'सभी 60 दिन' : 'All 60' }]
      .concat((CFG.weeks || []).map((w) => ({ week: w.week, label: `W${w.week} (${w.range.replace('Day ', '')})` })));
    weekTabsEl.innerHTML = items.map((t) =>
      `<button type="button" class="week-pill${activeWeek === t.week ? ' is-active' : ''}" data-week="${t.week}">${t.label}</button>`
    ).join('');
    $$('[data-week]', weekTabsEl).forEach((b) => {
      b.addEventListener('click', () => {
        activeWeek = Number(b.dataset.week);
        renderWeekTabs();
        renderCourseList();
      });
    });
  }

  function renderCourseList() {
    if (!weekListEl) return;
    const q = (courseSearchEl?.value || '').trim().toLowerCase();
    const weeksToShow = (q || activeWeek === 0)
      ? (CFG.weeks || [])
      : (CFG.weeks || []).filter((w) => w.week === activeWeek);

    let html = '';
    let matchCount = 0;

    for (const w of weeksToShow) {
      const days = w.days.filter((d) => {
        const isDone = completedDays.has(d[0]);
        if (courseFilter === 'pending' && isDone) return false;
        if (courseFilter === 'done' && !isDone) return false;
        if (q) {
          const hay = `day ${d[0]} ${d[1]} ${d[2] || ''} ${w.title}`.toLowerCase();
          return hay.includes(q);
        }
        return true;
      });
      if (!days.length) continue;
      matchCount += days.length;
      html += `<div class="week-group-head devanagari"><h3>${w.title}</h3><p>${w.motto}</p></div>`;
      html += days.map((d) => {
        const [num, text, tag] = d;
        const done = completedDays.has(num);
        const isToday = num === currentTodayDay;
        return `
          <label class="lesson-item${done ? ' is-done' : ''}${isToday ? ' is-today' : ''}">
            <input type="checkbox" data-day="${num}" ${done ? 'checked' : ''} />
            <div class="lesson-item__body">
              <div class="lesson-item__meta">
                <span class="day-badge${isToday ? ' day-badge--today' : ''}">${isToday ? `DAY ${num} · TODAY` : `DAY ${num}`}</span>
                ${tag ? `<span class="milestone-tag">${tag}</span>` : ''}
              </div>
              <p class="lesson-item__text devanagari">${text}</p>
            </div>
          </label>`;
      }).join('');
    }

    weekListEl.innerHTML = matchCount ? html : `<div class="card"><p style="margin:0;color:var(--muted);">No matching lessons found.</p></div>`;
    $$('input[data-day]', weekListEl).forEach((cb) => {
      cb.addEventListener('change', () => {
        const day = Number(cb.dataset.day);
        if (cb.checked) completedDays.add(day);
        else completedDays.delete(day);
        saveProgress();
        updateProgressUI();
        renderCourseList();
      });
    });
  }

  $$('[data-course-filter]').forEach((b) => {
    b.addEventListener('click', () => {
      courseFilter = b.dataset.courseFilter;
      $$('[data-course-filter]').forEach((x) => x.classList.toggle('is-active', x === b));
      renderCourseList();
    });
  });

  courseSearchEl?.addEventListener('input', renderCourseList);

  /* ---------- Live Class Hub & Study Vault ---------- */
  let activeBatch = 'digitalSkills';
  function setBatchTab(key) {
    activeBatch = CFG.meet[key] ? key : 'digitalSkills';
    const b = CFG.meet[activeBatch];
    $$('[data-batch-tab]').forEach((t) => t.classList.toggle('is-active', t.dataset.batchTab === activeBatch));
    if ($('#app-meet-input')) $('#app-meet-input').value = b?.url || '';
    if ($('#app-meet-status')) {
      $('#app-meet-status').textContent = b?.url
        ? `Ready for ${b.label}. Tap "Join Meet ↗" to open the live class.`
        : `Verified/Green-Listed students receive the Live Meet link in Classroom or WhatsApp for ${b?.label || 'this batch'}.`;
    }
    if ($('#app-meet-wa')) {
      $('#app-meet-wa').href = `https://wa.me/${CFG.phoneRaw}?text=${encodeURIComponent(b?.whatsappText || 'Namaste, please share today\'s Google Meet link.')}`;
    }
  }

  $$('[data-batch-tab]').forEach((t) => t.addEventListener('click', () => setBatchTab(t.dataset.batchTab)));

  function normalizeMeetUrl(raw) {
    const val = (raw || '').trim();
    if (!val) return null;
    if (/^https:\/\/meet\.google\.com\/[a-z0-9-]+/i.test(val)) return val;
    if (/^meet\.google\.com\/[a-z0-9-]+/i.test(val)) return `https://${val}`;
    const code = val.replace(/\s+/g, '');
    if (/^[a-z]{3}-[a-z]{4}-[a-z]{3}$/i.test(code) || /^[a-z0-9-]{6,32}$/i.test(code)) {
      return `https://meet.google.com/${code.toLowerCase()}`;
    }
    return null;
  }

  $('#app-meet-launch')?.addEventListener('click', () => {
    const url = normalizeMeetUrl($('#app-meet-input')?.value);
    if (!url) {
      showToast('Enter a valid Meet code (abc-defg-hij) or tap Get Link on WhatsApp.');
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening Google Meet… keep mic muted.');
  });

  $$('.app-ready-cb').forEach((cb) => {
    cb.addEventListener('change', () => {
      const n = $$('.app-ready-cb:checked').length;
      if ($('#app-ready-count')) $('#app-ready-count').textContent = `${n}/5`;
      if (n === 5) showToast('All 5 rules confirmed! Ready to join.');
    });
  });

  $('#copy-student-guide-btn')?.addEventListener('click', () => {
    const guide = [
      "Siksha AcadE's – 60-Day Digital Skills Batch (7:00–8:30 PM IST)",
      'Step 1: Verify Profile Form se apna naam verify karein.',
      `Step 2: Open Classroom (00 | Start Here): ${CFG.classroomUrl}`,
      `Security Rule: Live Meet link sirf Verified/Green-Listed students ko Classroom ya WhatsApp (+91 81023 20911) par milega.`,
      `Student App: https://sikshaacademybudhiyagola-ux.github.io/siksha-foundation/student-app/`
    ].join('\n');
    copyText(guide, 'Student guide');
  });

  function renderVault() {
    const list = $('#app-vault-list');
    if (!list) return;
    const q = ($('#app-vault-search')?.value || '').trim().toLowerCase();
    const items = (CFG.vault || []).filter((it) => {
      if (!q) return true;
      return `${it.title} ${it.pillarLabel} ${it.format} ${it.code}`.toLowerCase().includes(q);
    });
    if (!items.length) {
      list.innerHTML = `<p class="hint-text" style="margin:8px 0 0;">No vault items match "${q}".</p>`;
      return;
    }
    list.innerHTML = items.map((it) => `
      <div class="vault-row">
        <div class="vault-row__info">
          <strong>${it.title}</strong>
          <span>${it.code}</span>
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0;">
          ${it.url ? `<a href="${it.url}" target="_blank" rel="noopener noreferrer" class="btn btn--teal btn--sm">PDF ↗</a>` : ''}
          <button type="button" class="btn btn--outline btn--sm" data-copy-code="${it.code}">Copy</button>
        </div>
      </div>
    `).join('');
    $$('[data-copy-code]', list).forEach((b) => {
      b.addEventListener('click', () => copyText(b.dataset.copyCode, 'Drive code'));
    });
  }

  $('#app-vault-search')?.addEventListener('input', renderVault);

  /* ---------- AI Helping Hand Chat ---------- */
  let aiHistory = [];
  try {
    const saved = JSON.parse(localStorage.getItem(AI_KEY) || '[]');
    if (Array.isArray(saved)) aiHistory = saved.slice(-24);
  } catch {}

  function saveAiHistory() {
    try { localStorage.setItem(AI_KEY, JSON.stringify(aiHistory.slice(-24))); } catch {}
  }

  function buildAiReply(question) {
    const q = question.toLowerCase();
    let tip = 'Bahut accha sawal hai! Is topic ko step-by-step aur aasaan Hindi/English me samajhne ke liye neeche "Open in ChatGPT ↗" par click karein — tailored prompt seedha khul jayega.';
    if (q.includes('day 1') || q.includes('day 01') || q.includes('ipo') || q.includes('input') || q.includes('output') || q.includes('cpu') || q.includes('homework') || q.includes('notes')) {
      tip = 'Day 01 Notes (Introduction to Computer & Digital World):\n• Computer = Electronic machine jo Data ko Process karke Information deta hai.\n• IPO Cycle: Input (Keyboard/Mouse) → Process (CPU) → Output (Monitor/Printer).\n• Practical: Calculator (25+25=50) & Notepad me apna naam likhna.\n• Home tab par Day 01 ka 6-page PDF & 5-Q Quiz ready hai!';
    } else if (q.includes('join') || q.includes('verify') || q.includes('meet') || q.includes('guide') || q.includes('start here')) {
      tip = 'Class join karne ke 2 easy steps:\n1. Home tab se "1. Verify Profile Form" par tap karein.\n2. "2. Open Classroom (00 | Start Here)" kholein.\nSecurity Rule: Live Meet link sirf Verified/Green-Listed students ko Classroom ya WhatsApp (+91 81023 20911) par milega.';
    } else if (q.includes('canva') || q.includes('poster') || q.includes('design')) {
      tip = 'Canva Design Tip:\n• Ek poster me sirf 2 fonts + 3 colors use karein.\n• Clear headline + whitespace rakhein.\n• Local dukaan/coaching ke liye WhatsApp number bada rakhein.\nPractice: Week 3–4 (Day 15–28)!';
    } else if (q.includes('video') || q.includes('reel') || q.includes('edit')) {
      tip = 'Reel / Video Editing Tip (VN / CapCut):\n• Pehle 3 second me strong hook rakhein.\n• Noise Reduce ON karein aur bold Hindi/English captions dalein.\n• Music volume voiceover se 10–15% kam rakhein.';
    } else if (q.includes('prompt') || q.includes('chatgpt') || q.includes('ai')) {
      tip = 'Smart Prompt Formula:\n[Role] + [Topic] + [Language/Level] + [Format]\nExample: "Act as a Bihar teacher, explain Excel SUM & IF formulas in simple Hindi with 3 shop examples."';
    } else if (q.includes('bihar') || q.includes('gk') || q.includes('ssc') || q.includes('bpsc')) {
      tip = 'Bihar GK Focus:\n• Prachin Bihar (Magadh, Maurya, Gupta)\n• 1857 Kunwar Singh & freedom struggle\n• Nadiyan (Ganga, Kosi) + Monthly Current Affairs\nVault Code: 2026-08-25_BiharGK_Complete_Digest';
    } else if (q.includes('english') || q.includes('spoken') || q.includes('jam')) {
      tip = 'Spoken English Daily 15-Min Plan:\n• 5 new words roz bolkar yaad karein.\n• 1 minute mirror ke saamne JAM practice.\n• ChatGPT se apni grammar check karwayein.';
    }
    const prompt = `You are a supportive teacher at Siksha Academy (Banmankhi, Purnia, Bihar). Explain clearly in simple Hinglish/Hindi and English with practical examples and 2 practice questions:\n\nStudent Question: ${question}`;
    return { tip, prompt };
  }

  function renderAiMessages() {
    const box = $('#app-ai-messages');
    if (!box) return;
    if (!aiHistory.length) {
      box.innerHTML = `<div class="msg msg--bot devanagari">Namaste! Main <strong>Siksha AI Helping Hand</strong> hoon. 👋\nAap mujhse class join, Canva, Video Editing, AI prompts, Excel ya Bihar GK ke baare me kuch bhi pooch sakte hain!</div>`;
      return;
    }
    box.innerHTML = aiHistory.map((m) => {
      if (m.role === 'user') return `<div class="msg msg--user"></div>`;
      const gptUrl = `https://chatgpt.com/?q=${encodeURIComponent(m.prompt || m.text)}`;
      return `<div class="msg msg--bot">
        <div class="msg-text"></div>
        <div class="msg-actions">
          <a href="${gptUrl}" target="_blank" rel="noopener noreferrer" class="msg-btn msg-btn--gold">Open in ChatGPT ↗</a>
          <button type="button" class="msg-btn" data-copy-prompt="${encodeURIComponent(m.prompt || m.text)}">Copy Prompt</button>
        </div>
      </div>`;
    }).join('');

    const msgNodes = $$('.msg', box);
    aiHistory.forEach((m, idx) => {
      const node = msgNodes[idx];
      if (!node) return;
      if (m.role === 'user') node.textContent = m.text;
      else node.querySelector('.msg-text').textContent = m.text;
    });

    $$('[data-copy-prompt]', box).forEach((b) => {
      b.addEventListener('click', () => copyText(decodeURIComponent(b.dataset.copyPrompt), 'AI Prompt'));
    });
    box.scrollTop = box.scrollHeight;
  }

  function sendAiQuestion(text) {
    const q = (text || '').trim();
    if (!q) return;
    const { tip, prompt } = buildAiReply(q);
    aiHistory.push({ role: 'user', text: q });
    aiHistory.push({ role: 'bot', text: tip, prompt });
    saveAiHistory();
    renderAiMessages();
  }

  $('#app-ai-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('#app-ai-input');
    if (!inp?.value.trim()) return;
    sendAiQuestion(inp.value);
    inp.value = '';
  });

  $$('#app-ai-chips [data-ask]').forEach((chip) => {
    chip.addEventListener('click', () => sendAiQuestion(chip.dataset.ask));
  });

  $('#ai-clear-btn')?.addEventListener('click', () => {
    aiHistory = [];
    saveAiHistory();
    renderAiMessages();
    showToast('Chat cleared.');
  });

  /* ---------- Local Student Profile ---------- */
  function loadProfile() {
    try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}') || {}; }
    catch { return {}; }
  }

  function renderProfileHeader() {
    const p = loadProfile();
    const name = (p.name || '').trim();
    if ($('#home-greeting')) $('#home-greeting').textContent = name ? `Namaste, ${name}!` : (lang === 'hi' ? 'नमस्ते, विद्यार्थी!' : 'Namaste, Student!');
    if ($('#profile-display-name')) $('#profile-display-name').textContent = name || 'Student (Guest Mode)';
    if ($('#profile-display-meta')) $('#profile-display-meta').textContent = `${p.batch || 'Digital Skills Batch'} · ${p.village || 'Banmankhi, Purnia'}`;
    if ($('#prof-name')) $('#prof-name').value = p.name || '';
    if ($('#prof-phone')) $('#prof-phone').value = p.phone || '';
    if ($('#prof-village')) $('#prof-village').value = p.village || '';
    if ($('#prof-batch') && p.batch) $('#prof-batch').value = p.batch;
  }

  $('#profile-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const p = {
      name: ($('#prof-name')?.value || '').trim(),
      phone: ($('#prof-phone')?.value || '').trim(),
      village: ($('#prof-village')?.value || '').trim(),
      batch: $('#prof-batch')?.value || 'Digital Skills Batch (60-Day · 7:00 PM)'
    };
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch {}
    renderProfileHeader();
    showToast('Profile saved on your device!');
  });

  function buildProgressReport() {
    const p = loadProfile();
    const pct = Math.round((completedDays.size / 60) * 100);
    return [
      "📊 Siksha AcadE's — Student Progress Update",
      `Name: ${p.name || 'Student'}`,
      `Village: ${p.village || '-'}`,
      `Batch: ${p.batch || 'Digital Skills Batch (60-Day)'}`,
      `Completed: ${completedDays.size} / 60 days (${pct}%)`,
      `Today: Day ${currentTodayDay}`
    ].join('\n');
  }

  $('#share-progress-btn')?.addEventListener('click', () => {
    window.open(`https://wa.me/${CFG.phoneRaw}?text=${encodeURIComponent(buildProgressReport())}`, '_blank', 'noopener,noreferrer');
  });

  $('#profile-copy-report')?.addEventListener('click', () => copyText(buildProgressReport(), 'Progress report'));

  let resetArmed = false;
  let resetTimer = null;
  $('#profile-reset-btn')?.addEventListener('click', () => {
    if (!resetArmed) {
      resetArmed = true;
      if ($('#reset-hint')) $('#reset-hint').textContent = 'Tap again to clear all 60 checkboxes';
      showToast('Tap Reset again to confirm.');
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        resetArmed = false;
        if ($('#reset-hint')) $('#reset-hint').textContent = 'Tap twice to confirm reset';
      }, 4000);
      return;
    }
    resetArmed = false;
    completedDays.clear();
    saveProgress();
    updateProgressUI();
    renderCourseList();
    if ($('#reset-hint')) $('#reset-hint').textContent = 'Tap twice to confirm reset';
    showToast('60-Day checklist reset.');
  });

  /* ---------- PWA Install Prompt & Guide Sheet ---------- */
  let deferredPrompt = null;
  const installBtn = $('#install-app-btn');
  const sheetTriggerBtn = $('#sheet-trigger-install');
  const installSheet = $('#install-sheet');

  function openInstallSheet() {
    installSheet?.classList.add('is-open');
    installSheet?.setAttribute('aria-hidden', 'false');
  }

  function closeInstallSheet() {
    installSheet?.classList.remove('is-open');
    installSheet?.setAttribute('aria-hidden', 'true');
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn) installBtn.hidden = false;
    if (sheetTriggerBtn) sheetTriggerBtn.hidden = false;
  });

  async function triggerInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const res = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (installBtn) installBtn.hidden = true;
      if (sheetTriggerBtn) sheetTriggerBtn.hidden = true;
      closeInstallSheet();
      if (res?.outcome === 'accepted') showToast('Siksha Student App installed!');
      return;
    }
    openInstallSheet();
  }

  installBtn?.addEventListener('click', triggerInstall);
  sheetTriggerBtn?.addEventListener('click', triggerInstall);
  $('#home-install-btn')?.addEventListener('click', triggerInstall);
  $('#profile-install-btn')?.addEventListener('click', triggerInstall);
  $('#close-install-sheet')?.addEventListener('click', closeInstallSheet);
  installSheet?.addEventListener('click', (e) => {
    if (e.target === installSheet) closeInstallSheet();
  });

  /* ---------- Service Worker ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }


  /* ---------- Day 01 Interactive 5-Q Quiz ---------- */
  const DAY1_QUIZ = [
    { q: '1. Computer किस प्रकार की Machine है?', opts: ['Electronic Machine', 'Washing Machine', 'खिलौना'], ans: 0 },
    { q: '2. Computer का Brain किसे कहते हैं?', opts: ['Mouse', 'CPU', 'Monitor'], ans: 1 },
    { q: '3. IPO का पूरा नाम क्या है?', opts: ['Input Process Output', 'Internet Power Online', 'Input Print Office'], ans: 0 },
    { q: '4. Typing करने के लिए क्या उपयोग होता है?', opts: ['Speaker', 'Monitor', 'Keyboard'], ans: 2 },
    { q: '5. Output दिखाने वाला Device कौन है?', opts: ['Monitor', 'Mouse', 'Keyboard'], ans: 0 }
  ];

  const quizSheet = $('#quiz-sheet');
  const quizWrap = $('#quiz-questions');
  function renderDay1Quiz() {
    if (!quizWrap) return;
    quizWrap.innerHTML = DAY1_QUIZ.map((item, idx) => `
      <div class="quiz-q devanagari" data-qidx="${idx}">
        <p>${item.q}</p>
        <div class="quiz-opts">
          ${item.opts.map((opt, oi) => `
            <label class="quiz-opt"><input type="radio" name="d1q${idx}" value="${oi}" /><span>${String.fromCharCode(65 + oi)}. ${opt}</span></label>
          `).join('')}
        </div>
      </div>
    `).join('');
  }
  renderDay1Quiz();

  $('#open-day1-quiz-btn')?.addEventListener('click', () => {
    quizSheet?.classList.add('is-open');
    quizSheet?.setAttribute('aria-hidden', 'false');
  });
  $('#close-quiz-sheet')?.addEventListener('click', () => {
    quizSheet?.classList.remove('is-open');
    quizSheet?.setAttribute('aria-hidden', 'true');
  });
  quizSheet?.addEventListener('click', (e) => {
    if (e.target === quizSheet) {
      quizSheet.classList.remove('is-open');
      quizSheet.setAttribute('aria-hidden', 'true');
    }
  });
  $('#quiz-submit-btn')?.addEventListener('click', () => {
    let score = 0;
    let answered = 0;
    DAY1_QUIZ.forEach((item, idx) => {
      const box = quizWrap?.querySelector(`[data-qidx="${idx}"]`);
      const sel = quizWrap?.querySelector(`input[name="d1q${idx}"]:checked`);
      box?.classList.remove('is-correct', 'is-wrong');
      if (!sel) return;
      answered += 1;
      if (Number(sel.value) === item.ans) {
        score += 1;
        box?.classList.add('is-correct');
      } else {
        box?.classList.add('is-wrong');
      }
    });
    const out = $('#quiz-score-text');
    if (answered < DAY1_QUIZ.length) {
      if (out) out.textContent = `Answered ${answered}/5 — Score so far: ${score}/5`;
      showToast('Please answer all 5 questions!');
    } else {
      if (out) out.textContent = score === 5 ? 'Shabash! 5 / 5 Perfect Score! 🎉' : `Your Score: ${score} / 5 — Revise Day 01 PDF!`;
      showToast(`Quiz complete: ${score}/5!`);
    }
  });

  /* ---------- Boot ---------- */
  renderProfileHeader();
  applyLang(lang);
  renderWeekTabs();
  renderCourseList();
  setBatchTab('digitalSkills');
  renderVault();
  renderAiMessages();
  updateProgressUI();

  const initHash = window.location.hash.replace('#', '');
  if (VALID_VIEWS.includes(initHash)) showView(initHash, false);

  setInterval(updateClockAndStatus, 1000);
})();
