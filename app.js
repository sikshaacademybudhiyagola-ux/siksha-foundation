/* ==========================================================================
   Siksha Foundation & Siksha Academy — Interactive Client Logic
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Bilingual UI Dictionary (EN / HI) ---------- */
  const I18N = {
    en: {
      annLabel: 'Starts Mon, 28 Dec · 7:00 PM IST',
      annText: "Siksha AcadE's – Digital Skills Batch (60-Day Live Online · 7:00–8:30 PM IST daily).",
      annCta: 'View Launch Blueprint →',
      brandSub: 'Siksha Academy · Banmankhi, Purnia',
      navAbout: 'About',
      navPrograms: 'Programs',
      navClassroom: 'Live Classroom',
      navVault: 'Study Vault',
      navInvolved: 'Get Involved',
      navContact: 'Contact',
      navDonate: 'Support Us',
      heroEyebrow: 'Siksha Foundation · Banmankhi, Purnia, Bihar',
      heroTitle: 'Arts as the bedrock of leadership and public service.',
      heroMotto: 'कला से सफलता तक — पढ़ाई भी, हुनर भी, सरकारी नौकरी भी।',
      heroSubtitle: 'A mission-driven educational initiative preparing BSEB Class 11th & 12th students across Purnia and Bihar with structured Humanities scholarship, competitive exam foundations, practical computer literacy, and spoken English.',
      heroCtaPrimary: 'Explore Batch Samarth',
      heroCtaSecondary: 'Support a Scholar',
      heroWatchIntro: 'Watch Introduction ↗',
      fact1: 'Integrated Learning Pillars',
      fact2: 'Batch Samarth Academic Session',
      fact3Val: '7 Days',
      fact3: 'Structured Weekly Rhythm & Tests',
      fact4: 'Non-Profit Educational Purpose',
      aboutEyebrow: 'Our Mission & Identity',
      aboutTitle: 'Reclaiming the dignity of Humanities education in Bihar.',
      aboutLead: 'Siksha Foundation is a community-rooted educational initiative operating its flagship academic unit, Siksha Academy, to make structured, high-expectation learning accessible to Arts students across Purnia and Bihar.',
      c1Title: 'Humanities for Civic Leadership',
      c1Text: 'History, Political Science, Geography, and Economics taught not for rote recall, but as the analytical bedrock for UPSC, BPSC, and public policy careers.',
      c2Title: 'Disciplined Digital Access',
      c2Text: 'A clean virtual learning ecosystem combining live interactive lectures, OMR drills, structured Google Drive study vaults, and weekly full-length assessments.',
      c3Title: 'Practical Skills & Employability',
      c3Text: 'Every scholar builds real-world capability alongside board exams through ADCA, Tally Prime, Google Workspace, AI literacy, and confident spoken English.',
      gov1Label: 'Structure',
      gov1Title: 'Foundation & Academy',
      gov1Text: 'Siksha Academy operates as the academic and virtual learning unit of Siksha Foundation, serving Class 11th & 12th BSEB students and early competitive exam aspirants.',
      gov2Label: 'Academic Alignment',
      gov2Title: 'Bihar Board & National Standards',
      gov2Text: 'Curriculum maps directly to BSEB Arts (History, Pol. Science, Geography, Economics, Psychology, Sociology, Hindi & English) and SSC, Railway, Police, and BPSC foundations.',
      gov3Label: 'Transparency',
      gov3Title: 'Public Accountability',
      gov3Text: 'Annual academic outcomes, scholarship allocations, and official registration disclosures are maintained openly for parents, community partners, and supporters upon request.',
      founderEyebrow: "Founder's Desk",
      founderTitle: 'Message from the Founder',
      founderQuote: '“Embrace the Arts with pride and purpose. It is not just an academic stream; it is your stepping stone to shaping the future of our country.”',
      progEyebrow: 'Academic Ecosystem',
      progTitle: 'The Four-Pillar Curriculum',
      progLead: 'Instead of treating school exams, government jobs, computers, and English as separate coaching tracks, Siksha Academy integrates all four into one disciplined student journey.',
      progApply: 'Apply for Batch Samarth',
      batchEyebrow: 'Flagship Cohort · 2026–28 Session',
      batchTitle: 'Batch Samarth — 11th & 12th B.S.E.B. Arts',
      batchDesc: 'A structured two-year foundation beginning Monday, August 24, 2026 at 06:00 PM IST. Includes daily live classes, OMR drills, handwritten notes, weekend skill labs, and Sunday full-length mock tests.',
      batchCta: 'Register Interest →',
      p1Title: 'BSEB Arts Mastery (11th & 12th)',
      p1Desc: 'Deep conceptual mastery aligned with the Bihar School Examination Board, reinforced with chapter summaries, handwritten notes, previous year papers, and MCQ objective banks.',
      p2Title: 'Govt. Exam Foundation',
      p2Desc: 'Early preparation for SSC, Railway, Police, and BPSC examinations integrated directly alongside Class 11 & 12 studies—including Bihar Special GK and zero-formula math drills.',
      p3Title: 'Practical Computer Lab',
      p3Desc: 'Hands-on workplace computing designed to make every Humanities student digitally fluent, office-ready, and confident using modern productivity and AI tools.',
      p4Title: 'Spoken English & Life Skills',
      p4Desc: 'Structured communication coaching helping students move past stage hesitation toward articulate speaking, strong interview presence, and disciplined time management.',
      mentorsEyebrow: 'Faculty & AI-Assisted Study Guides',
      mentorsTitle: '24/7 academic revision alongside live teaching',
      mentorsLead: 'Every live faculty lecture is reinforced by dedicated AI-assisted study guides structured around the 2026–28 BSEB Arts curriculum for doubt revision and objective drills.',
      classEyebrow: 'Virtual Learning Hub',
      classTitle: 'Live Classroom Hall',
      classLead: 'Our daily interactive timetable blends Humanities lectures, government exam practice, computer lab modules, and spoken English—all conducted live via Google Meet with disciplined classroom protocol.',
      classJoinBtn: 'Enter Live Classroom',
      vaultEyebrow: 'Curated E-Library Index',
      vaultTitle: 'Study Vault & Resource Hub',
      vaultLead: 'Search the complete 4-pillar resource catalog and copy standard file naming codes used across the authorized Google Drive folders.',
      invEyebrow: 'Community & Philanthropy',
      invTitle: 'Join the mission to elevate every Arts scholar.',
      invLead: 'As a non-profit educational initiative serving students in Purnia and Bihar, Siksha Foundation grows through generous supporters, committed volunteer mentors, and institutional partners.',
      contactEyebrow: 'Admissions & Outreach Desk',
      contactTitle: 'Connect with Siksha Foundation',
      contactLead: 'Whether you are a student seeking admission, a parent with questions about Batch Samarth, a volunteer educator, or a donor wishing to sponsor a scholar, we welcome your message.'
    },
    hi: {
      annLabel: 'सोमवार, 28 दिसम्बर 2026 से शुरू',
      annText: "शिक्षा एकेड्स – डिजिटल स्किल्स बैच (60 दिन लाइव ऑनलाइन · शाम 7:00–8:30 बजे रोज़)।",
      annCta: 'बैच विवरण देखें →',
      brandSub: 'शिक्षा एकेडमी · बनमनखी, पूर्णिया',
      navAbout: 'परिचय',
      navPrograms: 'पाठ्यक्रम',
      navClassroom: 'लाइव कक्षा',
      navVault: 'स्टडी वॉल्ट',
      navInvolved: 'सहयोग करें',
      navContact: 'संपर्क',
      navDonate: 'समर्थन करें',
      heroEyebrow: 'शिक्षा फ़ाउंडेशन · बनमनखी, पूर्णिया, बिहार',
      heroTitle: 'कला: नेतृत्व, शासन और जनसेवा की आधारशिला।',
      heroMotto: 'कला से सफलता तक — पढ़ाई भी, हुनर भी, सरकारी नौकरी भी।',
      heroSubtitle: 'पूर्णिया और बिहार के BSEB कक्षा 11वीं व 12वीं के विद्यार्थियों को मानविकी शिक्षा, प्रतियोगी परीक्षाओं की नींव, व्यावहारिक कंप्यूटर ज्ञान और स्पोकन इंग्लिश से सशक्त बनाने वाला गैर-लाभकारी शैक्षणिक अभियान।',
      heroCtaPrimary: 'बैच समर्थ देखें',
      heroCtaSecondary: 'विद्यार्थी सहयोग करें',
      heroWatchIntro: 'परिचय वीडियो देखें ↗',
      fact1: 'एकीकृत शिक्षण स्तंभ',
      fact2: 'बैच समर्थ शैक्षणिक सत्र',
      fact3Val: '7 दिन',
      fact3: 'नियमित साप्ताहिक कक्षाएँ व टेस्ट',
      fact4: 'गैर-लाभकारी शैक्षणिक उद्देश्य',
      aboutEyebrow: 'हमारा उद्देश्य और पहचान',
      aboutTitle: 'बिहार में कला संकाय की गरिमा और नेतृत्व क्षमता को पुनर्स्थापित करना।',
      aboutLead: 'शिक्षा फ़ाउंडेशन एक सामुदायिक गैर-लाभकारी शैक्षणिक पहल है, जो अपनी शैक्षणिक इकाई शिक्षा एकेडमी के माध्यम से पूर्णिया और बिहार के विद्यार्थियों को गुणवत्तापूर्ण और अनुशासित शिक्षा प्रदान करती है।',
      c1Title: 'नागरिक नेतृत्व के लिए मानविकी',
      c1Text: 'इतिहास, राजनीति विज्ञान, भूगोल और अर्थशास्त्र की ऐसी विश्लेषणात्मक समझ जो UPSC, BPSC और जननीति निर्माण की मजबूत नींव रखे।',
      c2Title: 'अनुशासित डिजिटल पहुँच',
      c2Text: 'लाइव इंटरएक्टिव कक्षाएँ, OMR ड्रिल, सुव्यवस्थित Google Drive स्टडी वॉल्ट और साप्ताहिक पूर्ण-लंबाई मॉक टेस्ट का समन्वय।',
      c3Title: 'व्यावहारिक कौशल और रोजगार',
      c3Text: 'बोर्ड परीक्षा के साथ ADCA, Tally Prime, Google Workspace, AI टूल्स और आत्मविश्वासपूर्ण स्पोकन इंग्लिश का प्रशिक्षण।',
      gov1Label: 'संरचना',
      gov1Title: 'फ़ाउंडेशन एवं एकेडमी',
      gov1Text: 'शिक्षा एकेडमी, शिक्षा फ़ाउंडेशन की शैक्षणिक एवं वर्चुअल लर्निंग इकाई के रूप में कक्षा 11वीं–12वीं के विद्यार्थियों को सेवा प्रदान करती है।',
      gov2Label: 'पाठ्यक्रम संरेखण',
      gov2Title: 'बिहार बोर्ड एवं राष्ट्रीय मानक',
      gov2Text: 'BSEB कला पाठ्यक्रम के साथ SSC, Railway, Police और BPSC परीक्षाओं की बुनियादी तैयारी से सीधा जुड़ाव।',
      gov3Label: 'पारदर्शिता',
      gov3Title: 'सार्वजनिक जवाबदेही',
      gov3Text: 'वार्षिक शैक्षणिक परिणाम, छात्रवृत्ति विवरण और आधिकारिक पंजीकरण जानकारियाँ अभिभावकों व सहयोगियों के अनुरोध पर उपलब्ध कराई जाती हैं।',
      founderEyebrow: 'संस्थापक की कलम से',
      founderTitle: 'संस्थापक का संदेश',
      founderQuote: '“कला संकाय को गर्व और स्पष्ट उद्देश्य के साथ अपनाएँ। यह केवल एक विषय नहीं, बल्कि हमारे देश के भविष्य को संवारने की आपकी पहली सीढ़ी है।”',
      progEyebrow: 'शैक्षणिक प्रणाली',
      progTitle: 'चार-स्तंभ पाठ्यक्रम',
      progLead: 'बोर्ड परीक्षा, सरकारी नौकरी, कंप्यूटर और इंग्लिश को अलग-अलग कोचिंग के बजाय एक ही अनुशासित छात्र यात्रा में जोड़ा गया है।',
      progApply: 'बैच समर्थ में आवेदन करें',
      batchEyebrow: 'प्रमुख बैच · सत्र 2026–28',
      batchTitle: 'बैच समर्थ — 11वीं व 12वीं B.S.E.B. कला',
      batchDesc: 'सोमवार, 24 अगस्त 2026 शाम 6:00 बजे से प्रारंभ होने वाला दो वर्षीय कार्यक्रम: दैनिक लाइव कक्षाएँ, OMR अभ्यास, हस्तलिखित नोट्स और रविवार मॉक टेस्ट।',
      batchCta: 'आवेदन दर्ज करें →',
      p1Title: 'BSEB कला महारत (11वीं व 12वीं)',
      p1Desc: 'बिहार बोर्ड के अनुरूप गहन समझ, अध्याय सारांश, हस्तलिखित नोट्स, पिछले वर्षों के प्रश्नपत्र और वस्तुनिष्ठ प्रश्न बैंक।',
      p2Title: 'सरकारी परीक्षा फ़ाउंडेशन',
      p2Desc: 'SSC, रेलवे, पुलिस और BPSC परीक्षाओं के लिए प्रारंभिक तैयारी, बिहार विशेष GK और त्वरित गणित अभ्यास।',
      p3Title: 'प्रैक्टिकल कंप्यूटर लैब',
      p3Desc: 'आधुनिक कार्यस्थल के लिए Google Workspace, MS Office, ADCA, Tally Prime और AI प्रॉम्प्ट कौशल का व्यावहारिक ज्ञान।',
      p4Title: 'स्पोकन इंग्लिश व जीवन कौशल',
      p4Desc: 'मंच का भय दूर कर आत्मविश्वासपूर्ण बोलने, साक्षात्कार तैयारी, रिज्यूमे लेखन और समय प्रबंधन का प्रशिक्षण।',
      mentorsEyebrow: 'शिक्षक एवं AI अध्ययन मार्गदर्शक',
      mentorsTitle: 'लाइव शिक्षण के साथ 24/7 रिवीज़न सहयोग',
      mentorsLead: 'हर लाइव कक्षा के साथ BSEB कला 2026–28 पाठ्यक्रम पर आधारित AI अध्ययन मार्गदर्शक दोहराव और अभ्यास में सहायता करते हैं।',
      classEyebrow: 'वर्चुअल लर्निंग हब',
      classTitle: 'लाइव क्लासरूम हॉल',
      classLead: 'दैनिक लाइव कक्षाएँ जो कला विषय, सरकारी परीक्षा अभ्यास, कंप्यूटर लैब और स्पोकन इंग्लिश को Google Meet पर एक निश्चित समय-सारिणी में जोड़ती हैं।',
      classJoinBtn: 'लाइव कक्षा में प्रवेश करें',
      vaultEyebrow: 'डिजिटल ई-लाइब्रेरी सूची',
      vaultTitle: 'स्टडी वॉल्ट और रिसोर्स हब',
      vaultLead: 'चारों स्तंभों के संसाधनों को खोजें और Google Drive फ़ोल्डर के मानक फ़ाइल कोड कॉपी करें।',
      invEyebrow: 'समुदाय और सहयोग',
      invTitle: 'हर विद्यार्थी को आगे बढ़ाने के अभियान से जुड़ें।',
      invLead: 'पूर्णिया और बिहार में एक गैर-लाभकारी शैक्षणिक पहल के रूप में, शिक्षा फ़ाउंडेशन सहयोगियों, स्वयंसेवी मेंटर्स और साझेदार संस्थानों के साथ आगे बढ़ता है।',
      contactEyebrow: 'प्रवेश एवं संपर्क डेस्क',
      contactTitle: 'शिक्षा फ़ाउंडेशन से संपर्क करें',
      contactLead: 'चाहे आप प्रवेश लेने वाले विद्यार्थी हों, अभिभावक हों, स्वयंसेवी शिक्षक हों या किसी विद्यार्थी को सहयोग देना चाहते हों—हम आपका स्वागत करते हैं।'
    }
  };

  /* ---------- Pillar Syllabus Modal Content ---------- */
  const PILLARS = {
    arts: {
      eyebrow: 'Pillar 01 · Folder Color: Terracotta / Orange',
      title: 'BSEB Arts Mastery (Class 11th & 12th)',
      desc: 'Comprehensive board preparation combining conceptual Humanities lectures with disciplined objective and subjective practice.',
      items: [
        ['Core Humanities', 'History, Political Science, Geography, Economics, Psychology, Sociology'],
        ['Compulsory Languages', 'Hindi (100 Marks) & English (100 Marks)'],
        ['Study Resources', 'Handwritten Class Notes & Topic-wise Chapter Summaries'],
        ['Exam Readiness', 'BSEB Previous Year Papers, Model Test Papers & MCQ Objective Banks']
      ],
      schedule: 'Live Mon–Thu · 06:00 PM – 06:45 PM IST + Sunday 10:00 AM Mock Test'
    },
    govt: {
      eyebrow: 'Pillar 02 · Folder Color: Civic Emerald / Green',
      title: 'Govt. Exam Foundation (SSC, Railway, Police, BPSC Base)',
      desc: 'Builds an early competitive edge alongside intermediate studies so students graduate Class 12 ready for national and state examinations.',
      items: [
        ['General Studies (GS)', 'Indian History (Ancient, Medieval, Modern), Polity & Constitution, Geography & Economy'],
        ['Bihar GK Special', 'State-specific History, Geography, Economy & Administrative Polity'],
        ['Quantitative Aptitude', 'Zero-Formula Math Tricks & Speed Math Calculations'],
        ['Assessment Resources', 'Monthly Current Affairs Digests, Solved PYQs & Mock Test Series']
      ],
      schedule: 'Live Mon–Thu · 06:45 PM – 07:15 PM IST + Fri–Sat Speed Math'
    },
    computer: {
      eyebrow: 'Pillar 03 · Folder Color: Academic Slate / Blue',
      title: 'Practical Computer Lab',
      desc: 'Transforms theoretical knowledge into practical office, accounting, and modern AI productivity skills demanded in today’s workplace.',
      items: [
        ['Office Productivity', 'Google Workspace (Docs, Sheets, Slides, Forms, Drive) & Microsoft Office Suite'],
        ['Specialized Diplomas', 'ADCA (Advanced Diploma in Computer Applications) Course Modules'],
        ['Accounting Skills', 'Tally Prime (Practical Accounting with GST)'],
        ['Modern AI & Design', 'Introduction to AI Tools (Prompts, Image Generation) & Basic Graphic Design']
      ],
      schedule: 'Live Fri–Sat · 06:45 PM – 07:05 PM IST'
    },
    english: {
      eyebrow: 'Pillar 04 · Folder Color: Muted Plum / Purple',
      title: 'Spoken English & Life Skills',
      desc: 'Develops clear articulation, poise, and practical workplace readiness so Bihar’s Humanities scholars speak with confidence anywhere.',
      items: [
        ['Spoken Communication', 'Grammar, Daily Vocabulary, Pronunciation & Conversation Scripts'],
        ['Public Speaking', 'Presentation Skills & JAM (Just A Minute) Speaking Topics'],
        ['Confidence & Growth', 'Personality Development & Stage Fear Removal Techniques'],
        ['Career Readiness', 'Interview Preparation, Resume Writing & Time Management']
      ],
      schedule: 'Live Fri–Sat · 07:05 PM – 07:15 PM IST'
    }
  };

  /* ---------- Curated Study Vault Resource Index ---------- */
  const VAULT_ITEMS = [
    { title: 'Day 01 Notes — Introduction to Computer & Digital World (6-Page PDF)', pillar: 'computer', pillarLabel: 'Computer Lab', format: 'PDF Notes + Quiz', code: '2026-12-28_Day01_Intro-Computer_Notes', url: 'assets/notes/Siksha_Academy_Day_01_Student_Notes.pdf' },
    { title: 'History — Core Notes & Timeline (1857 to Modern India)', pillar: 'arts', pillarLabel: 'BSEB Arts', format: 'Handwritten PDF', code: '2026-08-24_History_1857-Revolt_Notes' },
    { title: 'Political Science — Indian Constitution & Civics', pillar: 'arts', pillarLabel: 'BSEB Arts', format: 'Chapter Summary', code: '2026-08-25_PolSci_Constitution_Notes' },
    { title: 'Geography — Physical & Indian Geography Atlas Guide', pillar: 'arts', pillarLabel: 'BSEB Arts', format: 'Handwritten PDF', code: '2026-08-26_Geography_India-Physical_Notes' },
    { title: 'Economics, Psychology & Sociology Unit Summaries', pillar: 'arts', pillarLabel: 'BSEB Arts', format: 'Revision Bank', code: '2026-08-27_Arts_Core-Electives_Summary' },
    { title: 'Hindi (100 Marks) & English (100 Marks) Compulsory Set', pillar: 'arts', pillarLabel: 'BSEB Arts', format: 'PYQ + MCQ Bank', code: '2026-08-28_Languages_BSEB-200M_Bank' },
    { title: 'Indian History, Polity & Economy (GS Foundation)', pillar: 'govt', pillarLabel: 'Govt. Exams', format: 'Topic GS Notes', code: '2026-08-24_GS_Polity-History_Notes' },
    { title: 'Bihar Special GK — History, Geography & Polity', pillar: 'govt', pillarLabel: 'Govt. Exams', format: 'State Special PDF', code: '2026-08-25_BiharGK_Complete_Digest' },
    { title: 'Quantitative Aptitude — Zero-Formula Speed Math Sheets', pillar: 'govt', pillarLabel: 'Govt. Exams', format: 'Worksheet Pack', code: '2026-08-28_Math_ZeroFormula_Drills' },
    { title: 'SSC / Railway / Police / BPSC Monthly Current Affairs', pillar: 'govt', pillarLabel: 'Govt. Exams', format: 'Monthly Digest', code: '2026-08-31_CA_Monthly-Digest_Notes' },
    { title: 'Google Workspace & Microsoft Office Lab Manuals', pillar: 'computer', pillarLabel: 'Computer Lab', format: 'Assignment Sheet', code: '2026-08-28_Comp_Workspace-Office_Lab' },
    { title: 'ADCA Complete Module Guide & Practical Projects', pillar: 'computer', pillarLabel: 'Computer Lab', format: 'Course Module', code: '2026-08-29_ADCA_Module-01_Guide' },
    { title: 'Tally Prime — Practical Accounting with GST', pillar: 'computer', pillarLabel: 'Computer Lab', format: 'Project Guide', code: '2026-08-29_TallyPrime_GST_Manual' },
    { title: 'AI Tools, Prompt Literacy & Basic Graphic Design', pillar: 'computer', pillarLabel: 'Computer Lab', format: 'Shortcut Sheet', code: '2026-08-29_AI-Design_Basics_Notes' },
    { title: 'Digital Skills Batch (Dec 2026) — Welcome Kit & Campus Shell', pillar: 'computer', pillarLabel: 'Computer Lab', format: 'Welcome Kit PDF', code: 'SIKSHA_ACADE_CAMPUS_2026' },
    { title: 'Canva Design, Video Editing & Local Digital Readiness', pillar: 'computer', pillarLabel: 'Computer Lab', format: '60-Day Live Track', code: '2026-12-28_DigitalSkills_Canva-Video_Kit' },
    { title: 'Spoken English — Grammar, Vocabulary & Pronunciation', pillar: 'english', pillarLabel: 'Spoken English', format: 'Practice Sheet', code: '2026-08-28_English_Daily-Vocab_List' },
    { title: 'Public Speaking & JAM (Just A Minute) Topic Bank', pillar: 'english', pillarLabel: 'Spoken English', format: 'Speaking Scripts', code: '2026-08-29_English_JAM-Topics_Guide' },
    { title: 'Interview Prep, Resume Writing & Time Management', pillar: 'english', pillarLabel: 'Spoken English', format: 'Workshop Notes', code: '2026-08-29_LifeSkills_Resume-Prep_Notes' }
  ];

  /* ---------- Utilities ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[m]);
  }

  /* ---------- Sticky Header & Scroll Spy ---------- */
  const header = $('#site-header');
  const navLinks = $$('.nav__link');
  const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 18);
    const pos = window.scrollY + 140;
    let activeId = '';
    for (const sec of sections) {
      if (sec.offsetTop <= pos) activeId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile Navigation Drawer ---------- */
  const menuToggle = $('#menu-toggle');
  const mobileDrawer = $('#mobile-drawer');

  function closeDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      menuToggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    $$('a, button', mobileDrawer).forEach((el) => el.addEventListener('click', closeDrawer));
  }

  /* ---------- Bilingual EN / HI Toggle ---------- */
  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.documentElement.lang = lang;
    $$('.lang-toggle__btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });
    // Keep founder's letter in sync
    switchFounderLetter(lang);
    showToast(lang === 'hi' ? 'भाषा हिन्दी में बदली गई' : 'Language switched to English');
  }

  $$('.lang-toggle__btn').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  /* ---------- Founder's Letter Language Switch ---------- */
  const toggleLetterBtn = $('#toggle-letter-lang');
  const letterEn = $('#founder-letter-en');
  const letterHi = $('#founder-letter-hi');

  function switchFounderLetter(lang) {
    if (!letterEn || !letterHi || !toggleLetterBtn) return;
    const isHi = lang === 'hi';
    letterEn.hidden = isHi;
    letterHi.hidden = !isHi;
    toggleLetterBtn.dataset.letterLang = isHi ? 'hi' : 'en';
    toggleLetterBtn.textContent = isHi ? 'Read in English' : 'हिन्दी में पढ़ें';
  }

  if (toggleLetterBtn) {
    toggleLetterBtn.addEventListener('click', () => {
      const next = toggleLetterBtn.dataset.letterLang === 'en' ? 'hi' : 'en';
      switchFounderLetter(next);
    });
  }

  /* ---------- Scroll Reveal Observer ---------- */
  const reveals = $$('.reveal');
  function revealPassed() {
    const cutoff = window.innerHeight * 1.15;
    reveals.forEach((el) => {
      if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top <= cutoff) {
        el.classList.add('is-visible');
      }
    });
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    reveals.forEach((el) => io.observe(el));
    window.addEventListener('scroll', revealPassed, { passive: true });
    revealPassed();
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Live IST Schedule Monitor ---------- */
  const istClockEl = $('#ist-clock');
  const nextClassEl = $('#next-class-text');
  const statusLabelEl = $('#session-status-label');

  function updateISTClock() {
    if (!istClockEl || !nextClassEl) return;
    const now = new Date();
    const istDateStr = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
    const ist = new Date(istDateStr);
    const day = ist.getDay(); // 0 = Sun
    const mins = ist.getHours() * 60 + ist.getMinutes();

    istClockEl.textContent = ist.toLocaleTimeString('en-IN', {
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
    }).toUpperCase() + ' IST';

    if (day === 0 && mins >= 10 * 60 && mins < 12 * 60) {
      statusLabelEl.textContent = 'ASSESSMENT WINDOW';
      nextClassEl.textContent = 'Sunday Full-Length Mock Test underway (started 10:00 AM IST sharp).';
    } else if (mins >= 19 * 60 + 15 && mins < 20 * 60 + 30) {
      statusLabelEl.textContent = 'LIVE DIGITAL SKILLS WINDOW';
      nextClassEl.textContent = 'In session: Digital Skills Batch — 7:00 PM – 8:30 PM IST daily (60-Day Live).';
    } else if (day >= 1 && day <= 6 && mins >= 19 * 60 && mins < 19 * 60 + 15) {
      statusLabelEl.textContent = 'LIVE OVERLAP WINDOW';
      nextClassEl.textContent = 'Batch Samarth (ends 7:15 PM) & Digital Skills Batch (7:00–8:30 PM IST) both live!';
    } else if (day >= 1 && day <= 6 && mins >= 18 * 60 && mins < 19 * 60) {
      statusLabelEl.textContent = 'LIVE SESSION WINDOW';
      if (day <= 4) {
        nextClassEl.textContent = mins < 18 * 60 + 45
          ? 'In session: BSEB Arts Core Lecture (ends 06:45 PM IST)'
          : 'In session: Govt. Exam GK Special (Digital Skills starts 07:00 PM IST)';
      } else {
        nextClassEl.textContent = mins < 18 * 60 + 45
          ? 'In session: Speed Math Calculations (ends 06:45 PM IST)'
          : 'In session: Virtual Computer Lab (Digital Skills starts 07:00 PM IST)';
      }
    } else {
      statusLabelEl.textContent = 'IST SCHEDULE MONITOR';
      if (day === 0 && mins < 10 * 60) {
        nextClassEl.textContent = 'Next: Sunday Mock Test (10:00 AM) · Digital Skills (7:00–8:30 PM IST).';
      } else if (mins < 18 * 60 && day !== 0) {
        nextClassEl.textContent = 'Next: Batch Samarth (6:00 PM) · Digital Skills Batch (7:00 PM IST).';
      } else if (mins < 19 * 60) {
        nextClassEl.textContent = 'Next: Digital Skills Batch today at 07:00 PM – 08:30 PM IST.';
      } else if (day === 6) {
        nextClassEl.textContent = 'Next: Sunday Full-Length Mock Test (10:00 AM IST sharp).';
      } else {
        nextClassEl.textContent = 'Next: Tomorrow — Batch Samarth (6:00 PM) & Digital Skills (7:00 PM IST).';
      }
    }
  }
  updateISTClock();
  setInterval(updateISTClock, 1000);

  /* ---------- Timetable Tabs ---------- */
  $$('[data-schedule-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.scheduleTab;
      $$('[data-schedule-tab]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      $$('[data-schedule-group]').forEach((card) => {
        const show = target === 'all' || card.dataset.scheduleGroup === target;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- Study Vault Search & Filter ---------- */
  let activeVaultFilter = 'all';
  const vaultTbody = $('#vault-tbody');
  const vaultSearch = $('#vault-search');
  const vaultEmpty = $('#vault-empty');

  function pillarTagClass(p) {
    if (p === 'arts') return 'pillar-tag pillar-tag--arts';
    if (p === 'govt') return 'pillar-tag pillar-tag--govt';
    if (p === 'computer') return 'pillar-tag pillar-tag--comp';
    return 'pillar-tag pillar-tag--eng';
  }

  function renderVault() {
    if (!vaultTbody) return;
    const q = (vaultSearch ? vaultSearch.value : '').trim().toLowerCase();
    const filtered = VAULT_ITEMS.filter((item) => {
      const matchPillar = activeVaultFilter === 'all' || item.pillar === activeVaultFilter;
      const matchQuery = !q
        || item.title.toLowerCase().includes(q)
        || item.pillarLabel.toLowerCase().includes(q)
        || item.format.toLowerCase().includes(q)
        || item.code.toLowerCase().includes(q);
      return matchPillar && matchQuery;
    });

    vaultEmpty.hidden = filtered.length > 0;
    vaultTbody.innerHTML = filtered.map((item) => `
      <tr>
        <td><strong>${escapeHtml(item.title)}</strong></td>
        <td><span class="${pillarTagClass(item.pillar)}" style="margin:0;">${escapeHtml(item.pillarLabel)}</span></td>
        <td>${escapeHtml(item.format)}</td>
        <td><code class="code-pill">${escapeHtml(item.code)}</code></td>
        <td style="text-align:right;white-space:nowrap;">
          ${item.url ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="copy-btn" style="text-decoration:none;margin-right:6px;display:inline-block;background:#0d9488;color:#fff;border-color:#0d9488;">Open PDF ↗</a>` : ''}
          <button type="button" class="copy-btn" data-copy-code="${escapeHtml(item.code)}">Copy Code</button>
        </td>
      </tr>
    `).join('');
  }

  if (vaultSearch) {
    vaultSearch.addEventListener('input', renderVault);
  }

  $$('[data-vault-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      activeVaultFilter = chip.dataset.vaultFilter;
      $$('[data-vault-filter]').forEach((c) => c.classList.toggle('is-active', c === chip));
      renderVault();
    });
  });

  // Cross-links from Pillar cards to Vault filter
  $$('[data-filter-vault]').forEach((link) => {
    link.addEventListener('click', () => {
      const f = link.dataset.filterVault;
      activeVaultFilter = f;
      $$('[data-vault-filter]').forEach((c) => c.classList.toggle('is-active', c.dataset.vaultFilter === f));
      renderVault();
    });
  });

  // Delegate Copy Code buttons
  if (vaultTbody) {
    vaultTbody.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-copy-code]');
      if (!btn) return;
      const code = btn.dataset.copyCode;
      try {
        await navigator.clipboard.writeText(code);
        showToast(`Copied: ${code}`);
      } catch {
        showToast(`File code: ${code}`);
      }
    });
  }
  renderVault();

  /* ---------- Modals Helper ---------- */
  function openModal(id) {
    const backdrop = document.getElementById(id);
    if (!backdrop) return;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const backdrop = document.getElementById(id);
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  $$('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  $$('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      $$('.modal-backdrop.is-open').forEach((b) => closeModal(b.id));
      closeDrawer();
    }
  });

  /* ---------- Pillar Syllabus Modal ---------- */
  $$('[data-open-pillar]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.openPillar;
      const data = PILLARS[key];
      if (!data) return;
      $('#pillar-modal-eyebrow').textContent = data.eyebrow;
      $('#pillar-modal-title').textContent = data.title;
      $('#pillar-modal-body').innerHTML = `
        <p style="margin:0; font-size:0.95rem; color:var(--ink-secondary); line-height:1.68;">${escapeHtml(data.desc)}</p>
        <ul class="syllabus-list">
          ${data.items.map(([k, v]) => `<li><strong>${escapeHtml(k)}</strong><span style="text-align:right; max-width:58%;">${escapeHtml(v)}</span></li>`).join('')}
        </ul>
        <p style="font-size:0.84rem; color:var(--ink-muted); margin:0 0 22px;"><strong>Schedule:</strong> ${escapeHtml(data.schedule)}</p>
        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <button type="button" class="btn btn--primary" id="modal-apply-pillar">Apply for Batch Samarth</button>
          <a href="#vault" class="btn btn--outline" id="modal-vault-pillar">View Study Vault Index</a>
        </div>
      `;
      $('#modal-apply-pillar').addEventListener('click', () => {
        closeModal('pillar-modal-backdrop');
        jumpToInquiry('Student Admission — Batch Samarth');
      });
      $('#modal-vault-pillar').addEventListener('click', () => {
        activeVaultFilter = key;
        $$('[data-vault-filter]').forEach((c) => c.classList.toggle('is-active', c.dataset.vaultFilter === key));
        renderVault();
        closeModal('pillar-modal-backdrop');
      });
      openModal('pillar-modal-backdrop');
    });
  });

  /* ---------- Live Classroom & Google Meet Hub Modal ---------- */
  // Faculty: paste permanent Google Meet room URLs here when finalized (leave '' to let students enter their class code).
  const MEET_CONFIG = {
    digitalSkills: {
      label: 'Digital Skills Batch (7:00–8:30 PM IST)',
      url: '',
      whatsappText: "Namaste, please share today's Google Meet link for Digital Skills Batch (Dec 2026)."
    },
    samarth: {
      label: 'Batch Samarth (6:00–7:15 PM IST)',
      url: '',
      whatsappText: "Namaste, please share today's Google Meet link for Batch Samarth (BSEB Arts)."
    }
  };

  let activeMeetBatch = 'digitalSkills';
  const openJoinBtn = $('#open-join-modal');
  const openChecklistBtn = $('#open-checklist-btn');
  const dsJoinMeetBtn = $('#ds-join-meet');
  const meetCodeInput = $('#meet-code-input');
  const launchMeetBtn = $('#launch-meet-btn');
  const meetBatchStatus = $('#meet-batch-status');
  const meetWhatsappLink = $('#meet-whatsapp-link');
  const checks = $$('.join-check');
  const checklistStatus = $('#checklist-status');
  const confirmJoinBtn = $('#confirm-join-btn');
  const linkNotice = $('#classroom-link-notice');
  const reqAccessBtn = $('#classroom-request-access');

  function setMeetBatch(batchKey) {
    activeMeetBatch = MEET_CONFIG[batchKey] ? batchKey : 'digitalSkills';
    const cfg = MEET_CONFIG[activeMeetBatch];
    $$('[data-meet-batch]').forEach((tab) => {
      tab.classList.toggle('is-active', tab.dataset.meetBatch === activeMeetBatch);
    });
    if (meetCodeInput) meetCodeInput.value = cfg.url || '';
    if (meetBatchStatus) {
      meetBatchStatus.textContent = cfg.url
        ? `Ready for ${cfg.label}. Click "Join Meet ↗" to enter the live classroom.`
        : `Verified/Green-Listed students receive the Live Meet link in Classroom or WhatsApp for ${cfg.label}. Enter that code or link here.`;
    }
    if (meetWhatsappLink) {
      meetWhatsappLink.href = `https://wa.me/918102320911?text=${encodeURIComponent(cfg.whatsappText)}`;
    }
  }

  function normalizeMeetUrl(raw) {
    const val = (raw || '').trim();
    if (!val) return null;
    if (/^https:\/\/meet\.google\.com\/[a-z0-9-]+/i.test(val)) return val;
    if (/^meet\.google\.com\/[a-z0-9-]+/i.test(val)) return `https://${val}`;
    const cleanCode = val.replace(/\s+/g, '');
    if (/^[a-z]{3}-[a-z]{4}-[a-z]{3}$/i.test(cleanCode) || /^[a-z0-9-]{6,32}$/i.test(cleanCode)) {
      return `https://meet.google.com/${cleanCode.toLowerCase()}`;
    }
    return null;
  }

  function openClassroomModal(batchKey = 'digitalSkills') {
    if (linkNotice) linkNotice.hidden = true;
    setMeetBatch(batchKey);
    openModal('classroom-modal-backdrop');
  }

  if (openJoinBtn) openJoinBtn.addEventListener('click', () => openClassroomModal('digitalSkills'));
  if (openChecklistBtn) openChecklistBtn.addEventListener('click', () => openClassroomModal('samarth'));
  if (dsJoinMeetBtn) dsJoinMeetBtn.addEventListener('click', () => openClassroomModal('digitalSkills'));

  $$('[data-meet-batch]').forEach((tab) => {
    tab.addEventListener('click', () => setMeetBatch(tab.dataset.meetBatch));
  });

  if (launchMeetBtn) {
    launchMeetBtn.addEventListener('click', () => {
      const cfg = MEET_CONFIG[activeMeetBatch];
      const url = normalizeMeetUrl((meetCodeInput && meetCodeInput.value) || cfg.url);
      if (!url) {
        showToast('Enter a valid Meet code (e.g. abc-defg-hij) or tap Get Link on WhatsApp.');
        meetCodeInput?.focus();
        return;
      }
      window.open(url, '_blank', 'noopener,noreferrer');
      showToast('Opening Google Meet class…');
    });
  }

  checks.forEach((cb) => {
    cb.addEventListener('change', () => {
      const done = checks.filter((c) => c.checked).length;
      checklistStatus.textContent = `${done} of 5 protocols confirmed`;
      confirmJoinBtn.disabled = done < 5;
    });
  });

  if (confirmJoinBtn) {
    confirmJoinBtn.addEventListener('click', () => {
      linkNotice.hidden = false;
      showToast('Classroom protocol confirmed.');
    });
  }

  if (reqAccessBtn) {
    reqAccessBtn.addEventListener('click', () => {
      closeModal('classroom-modal-backdrop');
      jumpToInquiry(activeMeetBatch === 'digitalSkills'
        ? 'Digital Skills Batch (Dec 2026) — 60-Day Live Online'
        : 'Student Admission — Batch Samarth');
    });
  }

  /* ---------- Inquiry Form & Deep-Link Triggers ---------- */
  const inquiryForm = $('#inquiry-form');
  const inquiryType = $('#inq-type');
  const inquiryReceipt = $('#inquiry-receipt');
  const receiptTitle = $('#receipt-title');
  const receiptBody = $('#receipt-body');
  const copyReceiptBtn = $('#copy-receipt-btn');
  const newInquiryBtn = $('#new-inquiry-btn');
  let latestSummaryText = '';

  function jumpToInquiry(category) {
    if (inquiryType && category) {
      const optionExists = Array.from(inquiryType.options).some((o) => o.value === category);
      if (optionExists) inquiryType.value = category;
    }
    const contactSec = $('#contact');
    if (contactSec) {
      contactSec.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => $('#inq-name')?.focus(), 550);
    }
  }

  $$('[data-open-inquiry]').forEach((btn) => {
    btn.addEventListener('click', () => jumpToInquiry(btn.dataset.openInquiry));
  });

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#inq-name').value.trim();
      const contact = $('#inq-phone').value.trim();
      const type = $('#inq-type').value;
      const city = $('#inq-city').value.trim() || 'Not specified';
      const message = $('#inq-message').value.trim();

      if (!name || !contact || !message) {
        showToast('Please complete name, contact, and message fields.');
        return;
      }

      const ref = `SKF-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      latestSummaryText = [
        `Siksha Foundation Inquiry Reference: ${ref}`,
        `Category: ${type}`,
        `Name: ${name}`,
        `Contact: ${contact}`,
        `District/City: ${city}`,
        `Message: ${message}`
      ].join('\n');

      receiptTitle.textContent = `Reference Slip Ready — ${ref}`;
      receiptBody.textContent = `${name} (${type}) — your formatted summary is ready to copy or print. Save this slip when contacting the Siksha Foundation admissions desk.`;
      inquiryReceipt.hidden = false;
      inquiryForm.hidden = true;
      showToast(`Generated reference ${ref}`);
    });
  }

  if (copyReceiptBtn) {
    copyReceiptBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(latestSummaryText);
        showToast('Inquiry summary copied to clipboard.');
      } catch {
        showToast('Please select and print the reference slip.');
      }
    });
  }

  if (newInquiryBtn) {
    newInquiryBtn.addEventListener('click', () => {
      inquiryForm.reset();
      inquiryReceipt.hidden = true;
      inquiryForm.hidden = false;
    });
  }

  /* ---------- Digital Skills Batch: Ready-to-Send WhatsApp Copy ---------- */
  const copyDsBtn = $('#copy-ds-broadcast');
  const dsBroadcastText = [
    "Siksha AcadE's – 60-Day Digital Skills Batch (Mon, 28 Dec से शुरू)",
    'शाम 7:00 – 8:30 PM | बिल्कुल आसान देसी भाषा + 100% प्रैक्टिकल',
    '✅ Computer, Typing, Google Workspace & AI Tools',
    '✅ Canva Design, Video Editing & Local Digital Readiness',
    'Digital Partner: Wizard Tech Computers (Banmankhi Hub)',
    'Contact / WhatsApp: +91 81023 20911',
    'Google Classroom: https://classroom.google.com/h/tv',
    'Portal: https://sikshaacademybudhiyagola-ux.github.io/siksha-foundation/#digital-skills'
  ].join('\n');

  if (copyDsBtn) {
    copyDsBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(dsBroadcastText);
        showToast('WhatsApp broadcast message copied!');
      } catch {
        showToast('Copy unavailable — share Contact / WhatsApp +91 81023 20911.');
      }
    });
  }

  /* ---------- OpenAI ChatGPT Student Helping Hand Drawer ---------- */
  const aiFab = $('#ai-fab');
  const aiDrawer = $('#ai-drawer');
  const aiClose = $('#ai-drawer-close');
  const aiForm = $('#ai-form');
  const aiInput = $('#ai-input');
  const aiMessages = $('#ai-messages');
  const dsOpenAi = $('#ds-open-ai');
  const classroomOpenAi = $('#classroom-open-ai');

  function toggleAiDrawer(forceOpen) {
    if (!aiDrawer || !aiFab) return;
    const willOpen = typeof forceOpen === 'boolean' ? forceOpen : !aiDrawer.classList.contains('is-open');
    aiDrawer.classList.toggle('is-open', willOpen);
    aiDrawer.setAttribute('aria-hidden', String(!willOpen));
    aiFab.setAttribute('aria-expanded', String(willOpen));
    if (willOpen) setTimeout(() => aiInput?.focus(), 180);
  }

  if (aiFab) aiFab.addEventListener('click', () => toggleAiDrawer());
  if (aiClose) aiClose.addEventListener('click', () => toggleAiDrawer(false));
  if (dsOpenAi) dsOpenAi.addEventListener('click', () => toggleAiDrawer(true));
  if (classroomOpenAi) classroomOpenAi.addEventListener('click', () => toggleAiDrawer(true));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && aiDrawer && aiDrawer.classList.contains('is-open')) {
      toggleAiDrawer(false);
    }
  });

  function buildTutorReply(question) {
    const q = question.toLowerCase();
    let tip = 'Aapka sawal badhiya hai! Is topic ko step-by-step aur aasan Hindi/English me samajhne ke liye neeche "Open in ChatGPT" button par click karein — aapka tailored prompt OpenAI ChatGPT me turant khul jayega.';
    let extraAction = '';

    if (q.includes('day 1') || q.includes('day 01') || q.includes('ipo') || q.includes('input') || q.includes('output') || q.includes('cpu') || q.includes('notes') || q.includes('homework')) {
      tip = 'Day 01 Recap (Introduction to Computer & Digital World):\n• Computer = Electronic machine jo Data/Instructions ko Process karke Information deta hai.\n• IPO Cycle: Input (Keyboard/Mouse) → Process (CPU) → Output (Monitor/Printer).\n• Practical: Calculator (25+25=50) & Notepad me apna naam likhna.\n• PDF Notes (6 pages + 5-Q Quiz + Homework) #day1-notes aur Study Vault me live hai!';
    } else if (q.includes('guide') || q.includes('reel') || q.includes('verify') || q.includes('kaise join') || q.includes('how to join') || q.includes('start here')) {
      tip = '60-Day Digital Skills Batch (Starts Mon, 28 Dec · 7:00 PM IST) join karne ke 2 easy steps:\n1. "1. Verify Profile Form" par click karke apna naam verify karein.\n2. "2. Open Classroom (00 | Start Here)" kholein.\nSecurity Rule: Live Meet link sirf Verified/Green-Listed students ko Classroom ya WhatsApp (+91 81023 20911) par milega.';
      extraAction = 'meet';
    } else if (q.includes('meet') || q.includes('join') || q.includes('class link') || q.includes('live class')) {
      tip = 'Google Meet live class join karne ke 3 aasan steps:\n1. Registered Google email se login rakhein.\n2. Class se 5 min pehle (Batch Samarth 5:55 PM / Digital Skills 6:55 PM IST) mic mute karke join karein.\n3. Upar "Join Live Meet" me apna WhatsApp Meet code dalein ya seedha link maangne ke liye button dabayein.';
      extraAction = 'meet';
    } else if (q.includes('bihar') || q.includes('gk') || q.includes('bpsc') || q.includes('ssc') || q.includes('railway')) {
      tip = 'Bihar GK & Govt. Exam ke liye roz 20 min focus karein: Prachin Bihar (Magadh, Maurya, Gupta), 1857 me Kunwar Singh, Bihar ka bhugol/nadiyan (Kosi, Ganga), aur Monthly Current Affairs. Study Vault me code: 2026-08-25_BiharGK_Complete_Digest.';
    } else if (q.includes('arts') || q.includes('history') || q.includes('polity') || q.includes('bseb') || q.includes('civics')) {
      tip = 'BSEB Arts (11th & 12th) me 90+ ke liye har chapter ki 1-page timeline + 50% objective MCQ drill banayein. Handwritten notes Study Vault se download karein (2026-08-24_History_1857-Revolt_Notes) aur live class me notebook saath rakhein.';
    } else if (q.includes('math') || q.includes('speed') || q.includes('trick') || q.includes('aptitude')) {
      tip = 'Zero-Formula Speed Math trick: Percentage ko fractions me yaad karein (1/4=25%, 1/8=12.5%, 1/6=16.67%) aur ratio method se questions solve karein. Fri–Sat 6:00 PM IST class aur Sunday Mock Test me zaroor judiye.';
    } else if (q.includes('canva') || q.includes('video') || q.includes('edit') || q.includes('poster') || q.includes('design')) {
      tip = 'Canva & Video Editing (Digital Skills Batch · Mon, 28 Dec): Clean poster ke liye sirf 2 fonts + 3 colors use karein aur 3-sec hook rakhein. 7:00–8:30 PM IST daily live practical session me step-by-step sikhaya jayega.';
    } else if (q.includes('workspace') || q.includes('typing') || q.includes('ai') || q.includes('chatgpt') || q.includes('prompt') || q.includes('computer')) {
      tip = 'Smart Prompt Formula (ChatGPT / AI Tools): [Role] + [Topic] + [Language/Level] + [Format]. Example: "Act as a Bihar Board teacher, explain Fundamental Rights in simple Hindi with 5 MCQ questions." Daily practice: Typing + Google Docs/Sheets.';
    } else if (q.includes('english') || q.includes('spoken') || q.includes('jam') || q.includes('interview')) {
      tip = 'Spoken English & JAM tip: Roz 5 naye shabd seekhein, sheeshe ke saamne 1 minute (JAM) bina ruke kisi simple topic par bolein, aur ChatGPT se apni grammar check karwayein.';
    }

    const tutorPrompt = `You are a supportive teacher at Siksha Academy (Banmankhi, Purnia, Bihar). Answer the following student question step-by-step in simple Hinglish/Hindi and English with practical examples and 2 quick practice questions:\n\nStudent Question: ${question}`;
    return { tip, tutorPrompt, extraAction };
  }

  function appendAiMessage(question) {
    if (!aiMessages || !question.trim()) return;
    const cleanQ = question.trim();

    const userBubble = document.createElement('div');
    userBubble.className = 'ai-msg ai-msg--user';
    userBubble.textContent = cleanQ;
    aiMessages.appendChild(userBubble);

    const { tip, tutorPrompt, extraAction } = buildTutorReply(cleanQ);
    const chatgptUrl = `https://chatgpt.com/?q=${encodeURIComponent(tutorPrompt)}`;

    const botBubble = document.createElement('div');
    botBubble.className = 'ai-msg ai-msg--bot';
    const textDiv = document.createElement('div');
    textDiv.style.whiteSpace = 'pre-line';
    textDiv.textContent = tip;
    botBubble.appendChild(textDiv);

    const actions = document.createElement('div');
    actions.className = 'ai-msg__actions';

    const openLink = document.createElement('a');
    openLink.href = chatgptUrl;
    openLink.target = '_blank';
    openLink.rel = 'noopener noreferrer';
    openLink.className = 'ai-action-link ai-action-link--openai';
    openLink.textContent = 'Open in ChatGPT (OpenAI) ↗';
    actions.appendChild(openLink);

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'ai-action-link ai-action-link--copy';
    copyBtn.textContent = 'Copy Prompt';
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(tutorPrompt);
        showToast('ChatGPT prompt copied!');
      } catch {
        showToast('Tap Open in ChatGPT to continue.');
      }
    });
    actions.appendChild(copyBtn);

    if (extraAction === 'meet') {
      const meetBtn = document.createElement('button');
      meetBtn.type = 'button';
      meetBtn.className = 'ai-action-link ai-action-link--copy';
      meetBtn.textContent = 'Open Meet Join Hub';
      meetBtn.addEventListener('click', () => {
        toggleAiDrawer(false);
        openClassroomModal('digitalSkills');
      });
      actions.appendChild(meetBtn);
    }

    botBubble.appendChild(actions);
    aiMessages.appendChild(botBubble);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  if (aiForm) {
    aiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = aiInput ? aiInput.value : '';
      if (!val.trim()) return;
      appendAiMessage(val);
      aiInput.value = '';
    });
  }

  $$('[data-ai-chip]').forEach((chip) => {
    chip.addEventListener('click', () => appendAiMessage(chip.dataset.aiChip));
  });

  /* ---------- 60-Day Digital Skills Syllabus Explorer ---------- */
  const DS_WEEKS = [
    {
      week: 1,
      range: 'Day 1–7',
      title: 'Week 1 (Day 1–7): डिजिटल दुनिया से दोस्ती',
      motto: 'डर भगाओ, कंप्यूटर और मोबाइल को अपना दोस्त बनाओ।',
      days: [
        [1, 'Introduction to Computer & Digital World — IPO Cycle (Input → Process → Output), 4 Smart Devices, Main Parts & I/O, Calculator & Notepad Practical, 5-Q Quiz & Homework (PDF Notes Live).', 'PDF Notes'],
        [2, 'Computer Parts & Their Functions + कीबोर्ड शॉर्टकट्स और सही तरीके से इस्तेमाल।'],
        [3, 'Hindi और English टाइपिंग की शुरुआत (सही उंगलियों का तरीका + प्रैक्टिस)।'],
        [4, 'फाइल और फोल्डर मैनेजमेंट (डेटा साफ-सुथरा कैसे रखें, ताकि ढूँढने में टाइम न लगे)।'],
        [5, 'स्मार्ट Google Search (सही जानकारी, फोटो और डॉक्यूमेंट जल्दी कैसे ढूँढें)।'],
        [6, 'Gmail सेटअप (प्रोफेशनल ईमेल आईडी, ईमेल लिखना, फोटो/PDF अटैच करना)।'],
        [7, 'टाइपिंग स्पीड चेक + 1 प्रोफेशनल ईमेल भेजने का टास्क।', 'Weekly Test']
      ]
    },
    {
      week: 2,
      range: 'Day 8–14',
      title: 'Week 2 (Day 8–14): ऑफिस और हिसाब-किताब के टूल्स',
      motto: 'दुकान, स्कूल या ऑफिस का काम अब चुटकियों में।',
      days: [
        [8, 'Google Drive (डॉक्यूमेंट्स को सुरक्षित रखना, लिंक शेयर करना और मोबाइल से सिंक)।'],
        [9, 'MS Word / Google Docs (पार्ट-1): एप्लिकेशन, नोटिस और लेटर लिखना।'],
        [10, 'MS Word / Google Docs (पार्ट-2): एक शानदार और साफ Resume / Biodata बनाना।'],
        [11, 'Google Sheets / Excel (पार्ट-1): टेबल बनाना, हिसाब-किताब लिखना और फॉर्मेटिंग।'],
        [12, 'Google Sheets / Excel (पार्ट-2): जरूरी फॉर्मूले (SUM, AVERAGE, COUNT, IF)।'],
        [13, 'Google Forms (ऑनलाइन रजिस्ट्रेशन फॉर्म, सर्वे या अटेंडेंस फॉर्म बनाना)।'],
        [14, 'एक दुकान का पूरा मासिक खर्च शीट + खुद का रेज़्यूमे सबमिट करना।', 'Mini Project']
      ]
    },
    {
      week: 3,
      range: 'Day 15–21',
      title: 'Week 3 (Day 15–21): Canva से डिज़ाइन का जादू (Part 1)',
      motto: 'अब किसी डिज़ाइनर को पैसे नहीं, खुद बनाओ तगड़े पोस्टर।',
      days: [
        [15, 'डिज़ाइन की समझ (रंग, फॉन्ट और स्पेस का सही मेल) + Canva अकाउंट सेटअप।'],
        [16, 'त्योहारों और शुभकामनाओं के लिए सोशल मीडिया पोस्ट बनाना।'],
        [17, 'लोकल बिज़नेस (दुकान, जिम, कोचिंग) के लिए ऑफर पोस्टर और पम्फलेट।'],
        [18, 'शादी का डिजिटल कार्ड / निमंत्रण पत्र और विज़िटिंग कार्ड डिज़ाइन।'],
        [19, 'YouTube थंबनेल और बैनर (क्लिक आने वाला डिज़ाइन कैसे बनाएं)।'],
        [20, 'फोटो का बैकग्राउंड हटाना, क्वालिटी बढ़ाना और Hindi फॉन्ट का सही इस्तेमाल।'],
        [21, 'एक लोकल कोचिंग सेंटर के लिए 3 पोस्टर + 1 विज़िटिंग कार्ड का पैक।', 'Mini Project']
      ]
    },
    {
      week: 4,
      range: 'Day 22–28',
      title: 'Week 4 (Day 22–28): Canva (Part 2) & प्रेज़ेंटेशन',
      motto: 'काम को प्रोफेशनल तरीके से दिखाना सीखो।',
      days: [
        [22, 'लोगो (Logo) बनाना (किसी नई दुकान या यूट्यूब चैनल के लिए)।'],
        [23, 'Instagram Carousel (स्लाइड वाले इंफॉर्मेटिव पोस्ट) डिज़ाइन करना।'],
        [24, 'मेनू कार्ड (रेस्टोरेंट/कैफे के लिए) और प्राइस लिस्ट/रेट कार्ड बनाना।'],
        [25, 'PowerPoint / Canva Presentation (पढ़ाई या बिज़नेस पिच के लिए स्लाइड्स)।'],
        [26, 'QR Code बनाना (दुकान के पेमेंट, वेबसाइट या गूगल मैप के लिए) और पोस्टर में लगाना।'],
        [27, 'PDF एडिटिंग, मर्ज करना, साइज कम करना और प्रिंट-रेडी फाइल निकालना।'],
        [28, 'हर स्टूडेंट अपने 5 सबसे अच्छे डिज़ाइन क्लास में दिखाएगा।', 'Design Showcase']
      ]
    },
    {
      week: 5,
      range: 'Day 29–35',
      title: 'Week 5 (Day 29–35): मोबाइल वीडियो एडिटिंग (Reels & Shorts)',
      motto: 'आज का जमाना वीडियो का है — एडिटिंग सीखो और आगे बढ़ो।',
      days: [
        [29, 'मोबाइल से अच्छा वीडियो कैसे शूट करें (लाइटिंग, एंगल और साफ आवाज़ के टिप्स)।'],
        [30, 'VN / CapCut ऐप का परिचय, वीडियो काटना (Trim/Split) और जोड़ना।'],
        [31, 'बैकग्राउंड म्यूजिक, साउंड इफेक्ट्स और आवाज़ को साफ (Noise Reduce) करना।'],
        [32, 'वीडियो पर टेक्स्ट, Hindi/English सबटाइटल और ऑटो-कैप्शन लगाना।'],
        [33, 'ट्रांज़िशन, स्पीड कंट्रोल (Slow-mo/Fast) और प्रोफेशनल कलर फिल्टर।'],
        [34, 'किसी दुकान या प्रोडक्ट का 30-सेकंड का प्रमोशनल Reel एडिट करना।'],
        [35, 'हर स्टूडेंट 1 पूरा एडिटेड Reel/Short बनाकर ग्रुप में शेयर करेगा।', 'Video Challenge']
      ]
    },
    {
      week: 6,
      range: 'Day 36–42',
      title: 'Week 6 (Day 36–42): AI टूल्स का स्मार्ट इस्तेमाल',
      motto: 'जो काम 2 घंटे में होता है, उसे AI से 10 मिनट में करो।',
      days: [
        [36, 'AI क्या है और ChatGPT को सही से बोलकर (Prompting) काम कैसे करवाएं।'],
        [37, 'AI से हिंदी और इंग्लिश में पोस्ट, ईमेल, एप्लिकेशन और वीडियो स्क्रिप्ट लिखना।'],
        [38, 'AI से पढ़ाई में मदद लेना (मुश्किल टॉपिक को आसान भाषा में समझना, नोट्स बनाना)।'],
        [39, 'AI से इमेज/आर्ट बनाना (पोस्टर और थंबनेल के लिए यूनिक फोटो)।'],
        [40, 'AI वॉइस-ओवर और प्रेज़ेंटेशन टूल्स का बेसिक इस्तेमाल।'],
        [41, 'AI का इस्तेमाल करते समय क्या सावधानी रखें (गलत जानकारी और कॉपी-पेस्ट से बचाव)।'],
        [42, 'AI की मदद से 1 ब्रांड का नाम, लोगो आइडिया, 5 पोस्ट के कैप्शन और 1 वीडियो स्क्रिप्ट बनाना।', 'AI Task']
      ]
    },
    {
      week: 7,
      range: 'Day 43–49',
      title: 'Week 7 (Day 43–49): ऑनलाइन पहचान और सोशल मीडिया',
      motto: 'सिर्फ चलाना नहीं, सोशल मीडिया से बिज़नेस बढ़ाना सीखो।',
      days: [
        [43, 'Instagram Business और Facebook Page की सही सेटिंग (Bio, Contact, Link)।'],
        [44, 'YouTube चैनल सेटअप, SEO (सही Title, Description, Tags) और अपलोड का तरीका।'],
        [45, 'WhatsApp Business (कैटलॉग, ऑटो-रिप्लाई, लेबल और ब्रॉडकास्ट का सही यूज़)।'],
        [46, 'Google Business Profile (गूगल मैप पर किसी भी दुकान या ऑफिस को लिस्ट करना)।'],
        [47, 'कंटेंट कैलेंडर बनाना (पूरे हफ्ते क्या और कब पोस्ट करना है)।'],
        [48, 'ऑनलाइन सेफ्टी (साइबर फ्रॉड, फेक लिंक, OTP स्कैम और अकाउंट हैकिंग से बचाव)।'],
        [49, 'एक डमी/असली बिज़नेस का पूरा सोशल मीडिया और गूगल मैप सेटअप चेक करना।', 'Review Day']
      ]
    },
    {
      week: 8,
      range: 'Day 50–56',
      title: 'Week 8 (Day 50–56): लोकल कमाई और फ्रीलांसिंग की तैयारी',
      motto: 'अब सीखे हुए हुनर से पहली कमाई की शुरुआत।',
      days: [
        [50, 'अपने गाँव-कस्बे में ग्राहक कैसे ढूँढें (दुकान, कोचिंग, डॉक्टर, स्कूल को क्या बेचें)।'],
        [51, 'काम की सही कीमत (Pricing) कैसे तय करें (पोस्टर, वीडियो और सोशल मीडिया पैकेज)।'],
        [52, 'ग्राहक से बात कैसे करें (कॉल पर और आमने-सामने अपनी सर्विस पिच करना)।'],
        [53, 'ऑनलाइन फ्रीलांसिंग का परिचय (Fiverr, Upwork और LinkedIn प्रोफाइल की बेसिक समझ)।'],
        [54, 'अपना Digital Portfolio बनाना (Google Drive या Canva पर अपने बेस्ट काम की एक लिंक)।'],
        [55, 'असली दुकान/कोचिंग का काम लेकर उस पर काम करना।', 'Live Client Project'],
        [56, 'लाइव प्रोजेक्ट पर फीडबैक और सुधार।']
      ]
    },
    {
      week: 9,
      range: 'Day 57–60',
      title: 'Week 9 (Day 57–60): फाइनल फिनिश और सर्टिफिकेशन',
      motto: 'आत्मविश्वास के साथ नई शुरुआत।',
      days: [
        [57, 'फाइनल लाइव प्रोजेक्ट का प्रेज़ेंटेशन (हर स्टूडेंट 5 मिनट स्टेज/क्लास में अपना काम दिखाएगा)।'],
        [58, 'इंटरव्यू की तैयारी (आम सवालों के जवाब और खुद का परिचय देना)।'],
        [59, 'फाइनल प्रैक्टिकल असेसमेंट (Word + Excel + Canva + Video का मिला-जुला टेस्ट)।'],
        [60, 'सर्टिफिकेट वितरण, बेस्ट स्टूडेंट अवार्ड और आगे का करियर रोडमैप।', 'Graduation Day']
      ]
    }
  ];

  const dsWeekTabs = $('#ds-week-tabs');
  const dsWeekPanel = $('#ds-week-panel');
  const dsSearch = $('#ds-syllabus-search');
  const dsPrintBtn = $('#ds-print-syllabus');
  let activeDsWeek = 1; // 0 = show all 60 days

  /* ---------- Verified Profile Form Config ---------- */
  // Faculty: paste your Google Form viewform URL here once ready (leave '' to route students to the verification inquiry desk).
  const PROFILE_FORM_URL = '';
  const dsVerifyFormBtn = $('#ds-verify-form-btn');
  if (dsVerifyFormBtn) {
    dsVerifyFormBtn.addEventListener('click', () => {
      if (PROFILE_FORM_URL && /^https:\/\/(docs\.google\.com\/forms|forms\.gle)\//i.test(PROFILE_FORM_URL)) {
        window.open(PROFILE_FORM_URL, '_blank', 'noopener,noreferrer');
        return;
      }
      jumpToInquiry('Digital Skills Batch (Dec 2026) — 60-Day Live Online');
      showToast('Share your details here or on WhatsApp (+91 81023 20911) to verify your profile.');
    });
  }

  /* ---------- 15-Sec Student Guide & Reel Tutorial Modal ---------- */
  const dsOpenGuideBtn = $('#ds-open-guide-btn');
  const guideStep1Btn = $('#guide-step1-btn');
  const guideAiBtn = $('#guide-ai-btn');
  const REEL_PROMPT_TEXT = [
    'Create a clean, fast-paced, upbeat 15-second vertical 9:16 educational Instagram Reel tutorial for Indian students on a smartphone screen.',
    'Brand theme: Deep Navy Blue (#0B192C), Emerald Teal (#0D9488), Bright Amber Gold (#FFC107), Poppins + Noto Sans Devanagari.',
    '0-3s Hook: Smiling student holding smartphone; text: "60-Day Digital Skills Batch - Kaise Join Karein?" with Siksha Academy badge.',
    '3-6s Step 1: Smooth zoom on Deep Navy onboarding card tapping Emerald Teal button "1. Verify Profile Form".',
    '6-10s Step 2: Finger taps Bright Gold button "2. Open Classroom (00 | Start Here)".',
    '10-13s Safety & Help: Shield icon "Live Meet Verified Students Only" + AI Help icon "Doubt? AI Helping Hand & 60-Day Syllabus".',
    '13-15s End Card: "Mon, 28 Dec • 7:00 PM IST" | WhatsApp: +91 81023 20911 | Instagram: @sikshaacademy__banmankhi.'
  ].join('\n');

  const REEL_VO_TEXT = [
    '0-3s: "Siksha AcadE\'s ki Digital Skills Class kaise join karein? Sirf 2 easy steps mein!"',
    '3-6s: "Step 1: Site kholein aur Verify Profile Form par click karke apna naam verify karein."',
    '6-10s: "Step 2: Open Classroom par click karein aur 00 | Start Here folder dekhein."',
    '10-13s: "Verified Live Meet link aapko Classroom ya WhatsApp par hi milega. Doubt ke liye AI Help use karein!"',
    '13-15s: "Milte hain shaam 7 baje! Help ke liye WhatsApp karein: 8102320911."'
  ].join('\n');

  const REEL_CAPTION_TEXT = [
    "🚀 Siksha AcadE's – 60-Day Digital Skills Batch (Starts Mon, 28 Dec • 7:00 PM IST)",
    'Sirf 2 easy steps mein apni class join karein 👇',
    '1️⃣ "1. Verify Profile Form" bharein',
    '2️⃣ "2. Open Classroom (00 | Start Here)" kholein',
    '🔒 Security Rule: Live Meet link sirf Verified/Green-Listed students ko Classroom ya WhatsApp par milega.',
    '🌐 https://sikshaacademybudhiyagola-ux.github.io/siksha-foundation/#ds-onboarding',
    '📞 Helpdesk / WhatsApp: +91 81023 20911',
    '📸 Instagram: @sikshaacademy__banmankhi',
    '#SikshaAcademy #Banmankhi #Purnea #DigitalSkills #FreeEducation #ComputerCourse #AITools #BiharStudents'
  ].join('\n');

  function copyGuideText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(`${label} copied! Ready to paste.`))
        .catch(() => showToast(`Unable to copy automatically — please try again.`));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(`${label} copied! Ready to paste.`);
      } catch {
        showToast('Copy failed — please copy manually.');
      }
      document.body.removeChild(ta);
    }
  }

  if (dsOpenGuideBtn) dsOpenGuideBtn.addEventListener('click', () => openModal('guide-modal-backdrop'));
  $('#copy-reel-prompt')?.addEventListener('click', () => copyGuideText(REEL_PROMPT_TEXT, '15s AI Reel Prompt'));
  $('#copy-reel-vo')?.addEventListener('click', () => copyGuideText(REEL_VO_TEXT, 'Voiceover Script'));
  $('#copy-reel-caption')?.addEventListener('click', () => copyGuideText(REEL_CAPTION_TEXT, 'Caption & Hashtags'));
  if (guideStep1Btn) {
    guideStep1Btn.addEventListener('click', () => {
      closeModal('guide-modal-backdrop');
      dsVerifyFormBtn?.click();
    });
  }
  if (guideAiBtn) {
    guideAiBtn.addEventListener('click', () => {
      closeModal('guide-modal-backdrop');
      toggleAiDrawer(true);
    });
  }

  /* ---------- Dynamic Live Batch Day (Mon, 28 Dec 2026 = Day 1, IST) ---------- */
  function getDigitalSkillsLiveDay() {
    const now = new Date();
    const istDate = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    const todayMidnight = Date.UTC(istDate.getFullYear(), istDate.getMonth(), istDate.getDate());
    const startMidnight = Date.UTC(2026, 11, 28); // Mon, 28 Dec 2026
    const diffDays = Math.floor((todayMidnight - startMidnight) / 86400000) + 1;
    const mins = istDate.getHours() * 60 + istDate.getMinutes();
    if (diffDays < 1) return { state: 'upcoming', day: 1, daysLeft: 1 - diffDays };
    if (diffDays > 60) return { state: 'completed', day: 60 };
    if (mins > 20 * 60 + 30 && diffDays < 60) {
      const nextDate = new Date(todayMidnight + 86400000);
      const nextLabel = nextDate.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
      const nextHiDate = nextDate.toLocaleDateString('hi-IN', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
      return { state: 'afterClass', day: diffDays, nextDay: diffDays + 1, nextLabel, nextHiDate };
    }
    return { state: 'live', day: diffDays };
  }

  const liveBatchInfo = getDigitalSkillsLiveDay();
  const dsLiveBadge = $('#ds-live-day-badge');
  const annLiveLabel = $('#ann-live-label');
  const annLiveText = $('#ann-live-text');
  const annLiveCta = $('#ann-live-cta');
  if (liveBatchInfo.state === 'afterClass') {
    const nextLbl = liveBatchInfo.nextLabel;
    if (dsLiveBadge) dsLiveBadge.textContent = `DAY ${liveBatchInfo.day} DONE · NEXT: DAY ${liveBatchInfo.nextDay} · ${nextLbl.toUpperCase()}`;
    if (annLiveLabel) annLiveLabel.textContent = `NEXT: DAY ${liveBatchInfo.nextDay} · ${nextLbl.toUpperCase()}`;
    if (annLiveText) annLiveText.textContent = `Day ${liveBatchInfo.day} complete! Next live class (${nextLbl} · 7:00–8:30 PM IST).`;
    if (annLiveCta) {
      annLiveCta.textContent = `Preview Day ${liveBatchInfo.nextDay} →`;
      annLiveCta.setAttribute('href', '#ds-syllabus');
    }
    I18N.en.annLabel = `NEXT: DAY ${liveBatchInfo.nextDay} · ${nextLbl.toUpperCase()}`;
    I18N.en.annText = `Day ${liveBatchInfo.day} complete! Next live class (${nextLbl} · 7:00–8:30 PM IST).`;
    I18N.en.annCta = `Preview Day ${liveBatchInfo.nextDay} →`;
    I18N.hi.annLabel = `अगली क्लास: Day ${liveBatchInfo.nextDay} · ${liveBatchInfo.nextHiDate}`;
    I18N.hi.annText = `Day ${liveBatchInfo.day} पूरा! अगली लाइव क्लास शाम 7:00 बजे (6:55 PM पर जुड़ें)।`;
    I18N.hi.annCta = `Day ${liveBatchInfo.nextDay} देखें →`;
  } else if (liveBatchInfo.state === 'live') {
    if (dsLiveBadge) dsLiveBadge.textContent = `LIVE NOW · DAY ${liveBatchInfo.day} OF 60`;
    if (annLiveLabel) annLiveLabel.textContent = `LIVE · DAY ${liveBatchInfo.day}/60`;
    if (annLiveText) annLiveText.textContent = `Digital Skills Batch (7:00–8:30 PM IST daily) — Day ${liveBatchInfo.day} live today.`;
    if (annLiveCta) {
      annLiveCta.textContent = "Open Today's Class →";
      annLiveCta.setAttribute('href', '#ds-syllabus');
    }
    I18N.en.annLabel = `LIVE · DAY ${liveBatchInfo.day}/60`;
    I18N.en.annText = `Digital Skills Batch (7:00–8:30 PM IST daily) — Day ${liveBatchInfo.day} live today.`;
    I18N.en.annCta = "Open Today's Class →";
    I18N.hi.annLabel = `लाइव · दिन ${liveBatchInfo.day}/60`;
    I18N.hi.annText = `डिजिटल स्किल्स बैच (शाम 7:00–8:30 बजे रोज़) — आज Day ${liveBatchInfo.day} की क्लास।`;
    I18N.hi.annCta = 'आज की क्लास देखें →';
  } else if (liveBatchInfo.state === 'upcoming') {
    const daysWord = liveBatchInfo.daysLeft === 1 ? '1 DAY' : `${liveBatchInfo.daysLeft} DAYS`;
    if (dsLiveBadge) dsLiveBadge.textContent = `STARTS IN ${daysWord} · MON, 28 DEC`;
    if (annLiveLabel) annLiveLabel.textContent = `STARTS IN ${daysWord} · 28 DEC`;
    if (annLiveText) annLiveText.textContent = '60-Day Digital Skills Batch (7:00 PM IST) — Step 1: Verify Profile Form, Step 2: Open Classroom.';
    if (annLiveCta) {
      annLiveCta.textContent = 'Verify & Start →';
      annLiveCta.setAttribute('href', '#ds-onboarding');
    }
    I18N.en.annLabel = `STARTS IN ${daysWord} · 28 DEC`;
    I18N.en.annText = '60-Day Digital Skills Batch (7:00 PM IST) — Step 1: Verify Profile Form, Step 2: Open Classroom.';
    I18N.en.annCta = 'Verify & Start →';
    I18N.hi.annLabel = `${liveBatchInfo.daysLeft} दिन बाद शुरू · 28 दिसम्बर`;
    I18N.hi.annText = '60-Day डिजिटल स्किल्स बैच (शाम 7:00 बजे) — पहले नाम वेरिफ़ाई करें, फिर Classroom खोलें।';
    I18N.hi.annCta = 'वेरिफ़ाई करें →';
  } else {
    if (dsLiveBadge) dsLiveBadge.textContent = `BATCH COMPLETED · 60 DAYS`;
    if (annLiveCta) {
      annLiveCta.textContent = 'Explore Syllabus →';
      annLiveCta.setAttribute('href', '#ds-syllabus');
    }
  }

  /* ---------- 60-Day Student Progress Tracker (localStorage) ---------- */
  const PROGRESS_KEY = 'siksha_ds_progress_v1';
  let completedDays = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]');
    if (Array.isArray(saved)) completedDays = new Set(saved.filter((n) => Number.isInteger(n) && n >= 1 && n <= 60));
  } catch {
    completedDays = new Set();
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(Array.from(completedDays).sort((a, b) => a - b)));
    } catch { /* ignore private-mode quota issues */ }
  }

  function updateProgressUI() {
    const count = completedDays.size;
    const pct = Math.round((count / 60) * 100);
    const fill = $('#ds-progress-fill');
    const text = $('#ds-progress-text');
    const track = $('#ds-progress-track');
    if (fill) fill.style.width = `${pct}%`;
    if (track) track.setAttribute('aria-valuenow', String(count));
    if (text) text.textContent = `Your Progress: ${count} / 60 days completed (${pct}% · saved on this device)`;
  }

  function renderDsTabs() {
    if (!dsWeekTabs) return;
    const btns = DS_WEEKS.map((w) => `
      <button type="button" class="ds-week-tab${activeDsWeek === w.week ? ' is-active' : ''}" role="tab" aria-selected="${activeDsWeek === w.week}" data-ds-week="${w.week}">
        Week ${w.week} <span style="opacity:0.75;">(${w.range})</span>
      </button>
    `).join('');
    dsWeekTabs.innerHTML = btns + `
      <button type="button" class="ds-week-tab${activeDsWeek === 0 ? ' is-active' : ''}" role="tab" aria-selected="${activeDsWeek === 0}" data-ds-week="0">All 60 Days</button>
    `;
  }

  function renderDsSyllabus() {
    if (!dsWeekPanel) return;
    const q = (dsSearch ? dsSearch.value : '').trim().toLowerCase();
    const weeksToRender = q || activeDsWeek === 0
      ? DS_WEEKS
      : DS_WEEKS.filter((w) => w.week === activeDsWeek);

    const html = weeksToRender.map((w) => {
      const matchedDays = q
        ? w.days.filter(([num, text, tag]) =>
            `day ${num}`.includes(q)
            || text.toLowerCase().includes(q)
            || (tag && tag.toLowerCase().includes(q))
            || w.title.toLowerCase().includes(q)
          )
        : w.days;
      if (matchedDays.length === 0) return '';
      return `
        <div class="ds-week-card">
          <div class="ds-week-card__head">
            <h5>${escapeHtml(w.title)}</h5>
            <span class="ds-week-card__motto">मोटो: ${escapeHtml(w.motto)}</span>
          </div>
          <ul class="ds-day-list">
            ${matchedDays.map(([num, text, tag]) => {
              const isDone = completedDays.has(num);
              const isToday = liveBatchInfo.state === 'live' && num === liveBatchInfo.day;
              return `
              <li class="ds-day-item${tag ? ' ds-day-item--milestone' : ''}${isDone ? ' ds-day-item--done' : ''}${isToday ? ' ds-day-item--today' : ''}">
                <button type="button" class="ds-day-check" data-toggle-day="${num}" aria-label="Mark Day ${num} as ${isDone ? 'incomplete' : 'complete'}" aria-pressed="${isDone}">${isDone ? '✓' : ''}</button>
                <span class="ds-day-num">Day ${num}</span>
                <span class="ds-day-text">${escapeHtml(text)}${isToday ? ' <span class="ds-day-today-tag">TODAY</span>' : ''}${tag ? ` <span class="ds-day-tag">${escapeHtml(tag)}</span>` : ''}</span>
              </li>`;
            }).join('')}
          </ul>
        </div>
      `;
    }).join('');

    dsWeekPanel.innerHTML = html || '<div class="ds-empty">कोई मैचिंग टॉपिक नहीं मिला। दूसरा शब्द खोजें (जैसे Canva, AI, Excel, Reel, Resume)।</div>';
    updateProgressUI();
  }

  if (dsWeekPanel) {
    dsWeekPanel.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-toggle-day]');
      if (!btn) return;
      const dayNum = Number(btn.dataset.toggleDay);
      if (completedDays.has(dayNum)) {
        completedDays.delete(dayNum);
      } else {
        completedDays.add(dayNum);
        if (completedDays.size === 60) {
          showToast('Congratulations! All 60 Digital Skills days completed!');
        } else if (completedDays.size % 10 === 0) {
          showToast(`Great job! ${completedDays.size} of 60 days completed.`);
        }
      }
      saveProgress();
      renderDsSyllabus();
    });
  }

  const dsJumpToday = $('#ds-jump-today');
  const dsResetProgress = $('#ds-reset-progress');
  function jumpToWeekOfDay(dayNum) {
    const found = DS_WEEKS.find((w) => w.days.some(([n]) => n === dayNum));
    activeDsWeek = found ? found.week : 1;
    if (dsSearch) dsSearch.value = '';
    renderDsTabs();
    renderDsSyllabus();
  }

  if (dsJumpToday) {
    const targetDay = liveBatchInfo.state === 'afterClass' ? liveBatchInfo.nextDay : liveBatchInfo.day;
    dsJumpToday.textContent = liveBatchInfo.state === 'afterClass'
      ? `Preview Day ${liveBatchInfo.nextDay}`
      : liveBatchInfo.state === 'live'
      ? `Jump to Today (Day ${liveBatchInfo.day})`
      : 'Preview Day 1';
    dsJumpToday.addEventListener('click', () => {
      jumpToWeekOfDay(targetDay);
      $('#ds-syllabus')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  if (dsResetProgress) {
    dsResetProgress.addEventListener('click', () => {
      if (completedDays.size === 0) return;
      completedDays.clear();
      saveProgress();
      renderDsSyllabus();
      showToast('60-day progress reset.');
    });
  }

  if (dsWeekTabs) {
    dsWeekTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ds-week]');
      if (!btn) return;
      activeDsWeek = Number(btn.dataset.dsWeek);
      if (dsSearch) dsSearch.value = '';
      renderDsTabs();
      renderDsSyllabus();
    });
  }

  if (dsSearch) {
    dsSearch.addEventListener('input', renderDsSyllabus);
  }

  if (dsPrintBtn) {
    dsPrintBtn.addEventListener('click', () => {
      activeDsWeek = 0;
      if (dsSearch) dsSearch.value = '';
      renderDsTabs();
      renderDsSyllabus();
      showToast('Showing all 60 days — ready to print.');
      setTimeout(() => window.print(), 200);
    });
  }

  renderDsTabs();
  renderDsSyllabus();

  /* ---------- Quick Search Command Palette (Ctrl+K / /) ---------- */
  const cmdOpenBtn = $('#cmd-open-btn');
  const mobileCmdBtn = $('#mobile-cmd-btn');
  const cmdInput = $('#cmd-input');
  const cmdResults = $('#cmd-results');

  const CMD_ITEMS = [
    { title: 'Day 01 Notes PDF (Intro to Computer)', sub: '6-page Hindi/English notes, IPO Cycle, Quiz & Homework', kind: 'PDF', href: 'assets/notes/Siksha_Academy_Day_01_Student_Notes.pdf', ext: true },
    { title: 'Siksha Student App (Installable PWA)', sub: 'Mobile app: Today, 60-Day tracker, Meet, AI Help & Profile', kind: 'App', href: 'student-app/' },
    { title: '15s Student Guide & Reel Kit', sub: '2-step onboarding + copyable Reel prompt & voiceover', kind: 'Action', run: () => openModal('guide-modal-backdrop') },
    { title: 'Join Live Google Meet', sub: 'Enter class code or open WhatsApp for today’s link', kind: 'Action', run: () => openClassroomModal('digitalSkills') },
    { title: 'Open Google Classroom', sub: 'classroom.google.com/h/tv — assignments & updates', kind: 'Link', href: 'https://classroom.google.com/h/tv', ext: true },
    { title: 'OpenAI Student Helping Hand', sub: 'Ask doubts in Hindi/English & launch ChatGPT tutor', kind: 'Action', run: () => toggleAiDrawer(true) },
    { title: 'Call Official Desk (+91 81023 20911)', sub: 'Direct phone call to Siksha Academy', kind: 'Call', href: 'tel:+918102320911' },
    { title: 'WhatsApp (+91 81023 20911)', sub: 'Instant chat for admission & Meet links', kind: 'Chat', href: 'https://wa.me/918102320911', ext: true },
    { title: 'Instagram (@sikshaacademy__banmankhi)', sub: 'Follow updates & scan official QR code', kind: 'Social', href: 'https://www.instagram.com/sikshaacademy__banmankhi/', ext: true },
    { title: 'Digital Skills Batch (Dec 2026)', sub: '60-day live online batch · 7:00–8:30 PM IST', kind: 'Section', href: '#digital-skills' },
    { title: 'Batch Samarth (BSEB Arts)', sub: 'Class 11th & 12th 2026–28 session', kind: 'Section', href: '#programs' },
    { title: 'Live Classroom Hall & Timetable', sub: 'Weekly schedule, IST monitor & 5 rules', kind: 'Section', href: '#classroom' },
    { title: 'Study Vault & E-Library', sub: 'Curated Drive folder index & file codes', kind: 'Section', href: '#vault' },
    { title: 'Founder’s Message (CA Ashu Kumar)', sub: 'Read in English or Hindi', kind: 'Section', href: '#founder' },
    { title: 'Scholarships & Get Involved', sub: 'Sponsor a scholar, volunteer, or partner', kind: 'Section', href: '#involved' },
    { title: 'Submit Admission / Support Inquiry', sub: 'Generate printable reference slip', kind: 'Section', href: '#contact' },
    ...DS_WEEKS.flatMap((w) => w.days.map(([num, text, tag]) => ({
      title: `Day ${num}: ${text}`,
      sub: w.title + (tag ? ` · ${tag}` : ''),
      kind: '60-Day',
      run: () => {
        jumpToWeekOfDay(num);
        $('#ds-syllabus')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }))),
    ...VAULT_ITEMS.map((v) => ({
      title: v.title,
      sub: `${v.pillarLabel} · ${v.code}`,
      kind: 'Vault',
      run: () => {
        activeVaultFilter = v.pillar;
        if (vaultSearch) vaultSearch.value = '';
        $$('[data-vault-filter]').forEach((c) => c.classList.toggle('is-active', c.dataset.vaultFilter === v.pillar));
        renderVault();
        $('#vault')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }))
  ];

  function renderCmdResults(query) {
    if (!cmdResults) return;
    const q = (query || '').trim().toLowerCase();
    const matches = (q
      ? CMD_ITEMS.filter((it) => it.title.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q) || it.kind.toLowerCase().includes(q))
      : CMD_ITEMS.slice(0, 10)
    ).slice(0, 14);

    if (!matches.length) {
      cmdResults.innerHTML = '<div class="cmd-empty">No matching topics or shortcuts found.</div>';
      return;
    }

    cmdResults.innerHTML = matches.map((it, idx) => `
      <button type="button" class="cmd-item" role="option" data-cmd-idx="${idx}">
        <span style="min-width:0;">
          <span class="cmd-item__title">${escapeHtml(it.title)}</span>
          <span class="cmd-item__sub">${escapeHtml(it.sub)}</span>
        </span>
        <span class="cmd-item__kind">${escapeHtml(it.kind)}</span>
      </button>
    `).join('');

    $$('[data-cmd-idx]', cmdResults).forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = matches[Number(btn.dataset.cmdIdx)];
        closeModal('cmd-backdrop');
        if (item.run) {
          item.run();
        } else if (item.href) {
          if (item.ext) {
            window.open(item.href, '_blank', 'noopener,noreferrer');
          } else {
            window.location.hash = item.href;
          }
        }
      });
    });
  }

  function openCmdPalette() {
    closeDrawer();
    openModal('cmd-backdrop');
    if (cmdInput) cmdInput.value = '';
    renderCmdResults('');
    setTimeout(() => cmdInput?.focus(), 60);
  }

  if (cmdOpenBtn) cmdOpenBtn.addEventListener('click', openCmdPalette);
  if (mobileCmdBtn) mobileCmdBtn.addEventListener('click', openCmdPalette);
  if (cmdInput) cmdInput.addEventListener('input', () => renderCmdResults(cmdInput.value));

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCmdPalette();
    } else if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      openCmdPalette();
    }
  });

  /* ---------- Mobile Dock & Back-to-Top ---------- */
  const dockMeetBtn = $('#dock-meet-btn');
  const dockAiBtn = $('#dock-ai-btn');
  const backToTopBtn = $('#back-to-top');

  if (dockMeetBtn) dockMeetBtn.addEventListener('click', () => openClassroomModal('digitalSkills'));
  if (dockAiBtn) dockAiBtn.addEventListener('click', () => toggleAiDrawer());

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      backToTopBtn.classList.toggle('is-visible', window.scrollY > 520);
    }, { passive: true });
    backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- Progressive Web App (Service Worker + Install Prompt) ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  let deferredInstallPrompt = null;
  const pwaInstallBtn = $('#pwa-install-btn');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (pwaInstallBtn) pwaInstallBtn.hidden = false;
  });

  if (pwaInstallBtn) {
    pwaInstallBtn.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      pwaInstallBtn.hidden = true;
      closeDrawer();
      if (outcome === 'accepted') showToast('Siksha Academy installed on your device!');
    });
  }
})();
