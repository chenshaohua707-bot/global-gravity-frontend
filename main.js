// Global Gravity — main.js
// Simple behaviors: mobile nav, language toggle, dynamic year, smooth anchor scrolling

document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav
const navToggle = document.querySelector('.nav-toggle');
const navList = document.getElementById('nav-list');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const open = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
  });
}

// Smooth scroll for in-page anchors
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
      if (navList.classList.contains('open')) {
        navList.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });
});

// i18n — zh/en
const dict = {
  zh: {
    brand:"Global Gravity",
    nav_mission:"使命",
    nav_solutions:"精品",
    nav_work:"案例",
    nav_about:"关于",
    nav_contact:"联系",
    hero_title_top:"以精品",
    hero_title_bottom:"连接世界",
    hero_sub:"我们用创意、设计与数据，打造精品的品牌体验。",
    cta_primary:"浏览精品",
    cta_secondary:"预约交流",
    trust_1:"响应式",
    trust_2:"轻量快速",
    trust_3:"易于部署",
    mission_title:"我们的使命",
    mission_p1:"成为全球精品与消费者之间的“使者”。",
    mission_p2:"",
    stat_1:"组件组合",
    stat_2:"首屏 CSS/JS",
    stat_3:"交互就绪",
    solutions_title:"精品展示",
    sol_1_t:"服饰箱包",
    sol_1_d:"",
    sol_2_t:"化妆品、美容",
    sol_2_d:"",
    sol_3_t:"食品",
    sol_3_d:"",
    work_title:"精选案例",
    case_1:"宇宙视觉：环球引力品牌视觉升级",
    case_2:"数字场景：沉浸式活动主视觉",
    case_3:"轻交互：数据驱动的内容编排",
    about_title:"关于 Global Gravity",
    about_p1:"Global Gravity由一群热爱生活的人组成。他们擅长把美好的想法变为现实。",
    about_b1:"品牌策略与命名",
    about_b2:"视觉系统与网页设计",
    about_b3:"前端工程与性能优化",
    contact_card_title:"快速联系",
    form_name:"姓名",
    form_email:"邮箱",
    form_message:"留言",
    form_send:"发送",
    form_note:"表单将发送至：2914750800@qq.com",
    cta_block_title:"Global Gravity 环球引力",
    cta_block_sub:"让每一件精品都拥有跨越山海的力量",
    cta_block_btn:"精品选购",
    footer_mission:"使命",
    footer_solutions:"精品",
    footer_work:"案例",
    footer_about:"关于",
    footer_contact:"联系",
    rights:"保留所有权利"
  },
  en: {
    brand:"Global Gravity",
    nav_mission:"Mission",
    nav_solutions:"Solutions",
    nav_work:"Work",
    nav_about:"About",
    nav_contact:"Contact",
    hero_title_top:"Gravity that",
    hero_title_bottom:"connects the world",
    hero_sub:"We blend creativity, engineering, and data to craft brand experiences with real 'gravity'—pulling audiences closer to your core.",
    cta_primary:"View Solutions",
    cta_secondary:"Book a Call",
    trust_1:"Responsive",
    trust_2:"Fast & lightweight",
    trust_3:"Easy to deploy",
    mission_title:"Our Mission",
    mission_p1:"Every brand–audience encounter should feel as natural and irresistible as gravity. Narrative + design + engineering form a long‑term field of attraction.",
    mission_p2:"Built for small teams: minimal files, zero dependencies, one‑click deploy to Netlify / Vercel / GitHub Pages.",
    stat_1:"UI combos",
    stat_2:"Above‑the‑fold CSS/JS",
    stat_3:"Interactive ready",
    solutions_title:"Solutions",
    sol_1_t:"Brand Website",
    sol_1_d:"Oceanic blue & white palette to convey trust and openness, with dark‑mode support.",
    sol_2_t:"Campaign Landing",
    sol_2_d:"Spin up promo pages and forms quickly; social and SEO meta included.",
    sol_3_t:"Content Showcase",
    sol_3_d:"Portfolio / media / news modules with responsive masonry and lightbox.",
    work_title:"Selected Work",
    case_1:"Cosmic Lens: Visual identity refresh",
    case_2:"Digital Venue: Immersive event key visuals",
    case_3:"Light Interactions: Data‑driven content layouts",
    about_title:"About Global Gravity",
    about_p1:"We’re designers and engineers who turn complex ideas into experiences everyone can reach.",
    about_b1:"Brand strategy & naming",
    about_b2:"Visual systems & web design",
    about_b3:"Frontend engineering & performance",
    contact_card_title:"Quick Contact",
    form_name:"Your name",
    form_email:"Email",
    form_message:"Message",
    form_send:"Send",
    form_note:"Form handled by a third‑party service. You can also email: hello@globalgravity.example",
    cta_block_title:"Ready to be captured by gravity?",
    cta_block_sub:"Tell us your idea; we’ll send a proposal & estimate within three days.",
    cta_block_btn:"Start the conversation",
    footer_mission:"Mission",
    footer_solutions:"Solutions",
    footer_work:"Work",
    footer_about:"About",
    footer_contact:"Contact",
    rights:"All rights reserved"
  },
  ja: {
  "nav_solutions": "精品",
  "hero_title_top": "逸品で",
  "hero_title_bottom": "世界をつなぐ",
  "hero_sub": "創造性・デザイン・データで、逸品のブランド体験をつくります。",
  "cta_primary": "逸品を閲覧",
  "mission_title": "私たちの使命",
  "mission_p1": "世界の逸品と消費者の“使者”になる。",
  "mission_p2": "",
  "solutions_title": "逸品展示",
  "sol_1_t": "衣類・バッグ",
  "sol_1_d": "",
  "sol_2_t": "化粧品・美容",
  "sol_2_d": "",
  "sol_3_t": "食品",
  "sol_3_d": "",
  "sol_4_t": "3C電子",
  "sol_4_d": "",
  "sol_5_t": "スポーツ",
  "sol_5_d": "",
  "sol_6_t": "アウトドア・釣り・旅行",
  "sol_6_d": "",
  "solutions_more": "もっと見る",
  "about_title": "Global Gravityについて",
  "about_p1": "美しいアイデアを現実にする、生活を愛するチームです。",
  "form_name": "お名前",
  "form_email": "メール",
  "form_message": "メッセージ",
  "form_send": "送信",
  "form_note": "送信先：2914750800@qq.com",
  "cta_block_title": "Global Gravity",
  "cta_block_sub": "すべての逸品に海を越える力を。",
  "cta_block_btn": "逸品を購入",
  "footer_solutions": "精品"
},
  de: {
  "nav_solutions": "Boutique",
  "hero_title_top": "Boutique verbindet",
  "hero_title_bottom": "die Welt",
  "hero_sub": "Wir schaffen Boutique-Marken­erlebnisse mit Kreativität, Design und Daten.",
  "cta_primary": "Boutique ansehen",
  "mission_title": "Unsere Mission",
  "mission_p1": "Botschafter zwischen globalen Boutique-Produkten und Verbrauchern sein.",
  "mission_p2": "",
  "solutions_title": "Boutique-Showcase",
  "sol_1_t": "Bekleidung & Taschen",
  "sol_1_d": "",
  "sol_2_t": "Kosmetik & Beauty",
  "sol_2_d": "",
  "sol_3_t": "Lebensmittel",
  "sol_3_d": "",
  "sol_4_t": "3C Elektronik",
  "sol_4_d": "",
  "sol_5_t": "Sport",
  "sol_5_d": "",
  "sol_6_t": "Outdoor, Angeln, Reisen",
  "sol_6_d": "",
  "solutions_more": "Mehr ansehen",
  "about_title": "Über Global Gravity",
  "about_p1": "Ein Team, das schöne Ideen in die Realität umsetzt.",
  "form_name": "Name",
  "form_email": "E‑Mail",
  "form_message": "Nachricht",
  "form_send": "Senden",
  "form_note": "Wird gesendet an: 2914750800@qq.com",
  "cta_block_title": "Global Gravity",
  "cta_block_sub": "Damit jedes Produkt Grenzen überwindet.",
  "cta_block_btn": "Boutique einkaufen",
  "footer_solutions": "Boutique"
},
  fr: {
  "nav_solutions": "Boutique",
  "hero_title_top": "Relier le monde",
  "hero_title_bottom": "par l’exception",
  "hero_sub": "Nous créons des expériences de marque d’exception par la créativité, le design et les données.",
  "cta_primary": "Parcourir la boutique",
  "mission_title": "Notre mission",
  "mission_p1": "Être le messager entre les produits d’exception et les consommateurs.",
  "mission_p2": "",
  "solutions_title": "Vitrine d’exception",
  "sol_1_t": "Vêtements & Sacs",
  "sol_1_d": "",
  "sol_2_t": "Cosmétiques & Beauté",
  "sol_2_d": "",
  "sol_3_t": "Alimentation",
  "sol_3_d": "",
  "sol_4_t": "Électronique 3C",
  "sol_4_d": "",
  "sol_5_t": "Sport",
  "sol_5_d": "",
  "sol_6_t": "Plein air, Pêche, Voyage",
  "sol_6_d": "",
  "solutions_more": "Voir plus",
  "about_title": "À propos de Global Gravity",
  "about_p1": "Une équipe qui transforme de belles idées en réalité.",
  "form_name": "Nom",
  "form_email": "E‑mail",
  "form_message": "Message",
  "form_send": "Envoyer",
  "form_note": "Envoyé à : 2914750800@qq.com",
  "cta_block_title": "Global Gravity",
  "cta_block_sub": "Donner à chaque produit la force de franchir les mers.",
  "cta_block_btn": "Acheter l’exception",
  "footer_solutions": "Boutique"
},
  ko: {
  "nav_solutions": "精品",
  "hero_title_top": "명품으로",
  "hero_title_bottom": "세계를 잇다",
  "hero_sub": "창의성·디자인·데이터로 명품 브랜드 경험을 만듭니다.",
  "cta_primary": "명품 둘러보기",
  "mission_title": "우리의 사명",
  "mission_p1": "전 세계 명품과 소비자 사이의 ‘전령’이 되다.",
  "mission_p2": "",
  "solutions_title": "명품 전시",
  "sol_1_t": "의류 & 가방",
  "sol_1_d": "",
  "sol_2_t": "화장품 & 뷰티",
  "sol_2_d": "",
  "sol_3_t": "식품",
  "sol_3_d": "",
  "sol_4_t": "3C 전자",
  "sol_4_d": "",
  "sol_5_t": "스포츠",
  "sol_5_d": "",
  "sol_6_t": "아웃도어·낚시·여행",
  "sol_6_d": "",
  "solutions_more": "더 보기",
  "about_title": "Global Gravity 소개",
  "about_p1": "아름다운 아이디어를 현실로 만드는 팀입니다.",
  "form_name": "이름",
  "form_email": "이메일",
  "form_message": "메시지",
  "form_send": "보내기",
  "form_note": "전송 대상: 2914750800@qq.com",
  "cta_block_title": "Global Gravity",
  "cta_block_sub": "모든 명품에 바다를 넘는 힘을.",
  "cta_block_btn": "명품 구매",
  "footer_solutions": "精品"
},
  it: {
  "nav_solutions": "Boutique",
  "hero_title_top": "Eccellenza che",
  "hero_title_bottom": "collega il mondo",
  "hero_sub": "Creiamo esperienze di marca d’eccellenza con creatività, design e dati.",
  "cta_primary": "Sfoglia Boutique",
  "mission_title": "La nostra missione",
  "mission_p1": "Essere il messaggero tra i prodotti d’eccellenza e i consumatori.",
  "mission_p2": "",
  "solutions_title": "Vetrina Boutique",
  "sol_1_t": "Abbigliamento & Borse",
  "sol_1_d": "",
  "sol_2_t": "Cosmetici & Bellezza",
  "sol_2_d": "",
  "sol_3_t": "Alimentari",
  "sol_3_d": "",
  "sol_4_t": "Elettronica 3C",
  "sol_4_d": "",
  "sol_5_t": "Sport",
  "sol_5_d": "",
  "sol_6_t": "Outdoor, Pesca, Viaggi",
  "sol_6_d": "",
  "solutions_more": "Vedi altro",
  "about_title": "Chi è Global Gravity",
  "about_p1": "Un team che trasforma belle idee in realtà.",
  "form_name": "Nome",
  "form_email": "Email",
  "form_message": "Messaggio",
  "form_send": "Invia",
  "form_note": "Inviato a: 2914750800@qq.com",
  "cta_block_title": "Global Gravity",
  "cta_block_sub": "Dare a ogni prodotto la forza di superare i mari.",
  "cta_block_btn": "Acquista Boutique",
  "footer_solutions": "Boutique"
}
};

function setLang(lang){
  const strings = dict[lang] || dict.zh;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (strings[key]) el.textContent = strings[key];
  });
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  localStorage.setItem('gg_lang', lang);
}

// init lang
const saved = localStorage.getItem('gg_lang') || (navigator.language || 'zh').startsWith('zh') ? 'zh' : 'en';
setLang(saved);

// events
document.querySelectorAll('.lang-switch button').forEach(btn => {
  btn.addEventListener('click', () => setLang(btn.dataset.lang));
});
