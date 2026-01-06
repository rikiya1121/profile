// モバイルメニュー切替（ハンバーガーの挙動）
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('active');
}

// メニュー外をクリックしたら閉じる
document.addEventListener('click', function(e) {
  const menu = document.getElementById('mobileMenu');
  const menuIcon = document.querySelector('.menu-icon');

  if (!menu || !menuIcon) return;

  if (
    menu.classList.contains('active') &&
    !menu.contains(e.target) &&
    !menuIcon.contains(e.target)
  ) {
    menu.classList.remove('active');
  }
});

// メニュー内リンクをクリックしたら閉じる
document.querySelectorAll('.mobile-menu nav ul li a').forEach(link => {
  link.addEventListener('click', function() {
    const menu = document.getElementById('mobileMenu');
    if (menu) menu.classList.remove('active');
  });
});

// ページ内リンクはスムーススクロール
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* =========================
   i18n辞書
========================= */
const I18N = {
  ja: {
    "nav.mens": "メンズ",
    "nav.womens": "ウィメンズ",
    "nav.lifestyle": "ライフスタイル",
    "nav.hotels": "ホテル",
    "nav.about": "アバウト",
    "nav.stores": "店舗検索",

    "hero.subtitle": "ジョルジオ・アルマーニ 2025",
    "hero.title": "静かな<br>ラグジュアリー",
    "hero.cta": "詳しく見る",

    "section.collection.sub": "ARMANI COLLECTION",
    "section.collection.title": "コレクションを見る",
    "section.collection.desc": "メンズ、ウィメンズ、ライフスタイル。アルマーニが提案する洗練された世界観を体験してください。",

    "cat.mens": "メンズ",
    "cat.womens": "ウィメンズ",
    "cat.lifestyle": "ライフスタイル",

    "section.lifestyle.title": "アルマーニ ライフスタイル",
    "section.lifestyle.sub": "ファッションを超えた、豊かな暮らしの提案",

    "life.hotel.name": "ホテル",
    "life.hotel.desc": "世界の主要都市に展開するラグジュアリーホテル。アルマーニの美学が息づく空間。",
    "life.casa.name": "カーサ",
    "life.casa.desc": "インテリアからテーブルウェアまで。暮らしを彩るホームコレクション。",

    "section.values.title": "アルマーニの価値観",
    "section.values.desc": "ジョルジオ・アルマーニが培ってきた哲学。サステナビリティ、クラフツマンシップ、エレガンスを通じて、時代を超えた価値を創造し続けます。",

    "values.sust.name": "サステナビリティ",
    "values.sust.desc": "環境に配慮した素材選びとプロセス。持続可能な未来のために、アルマーニが取り組む責任。",
    "values.craft.name": "クラフツマンシップ",
    "values.craft.desc": "イタリアの伝統技術と職人の手仕事。細部まで妥協しない、ものづくりへのこだわり。",
    "values.eleg.name": "エレガンス",
    "values.eleg.desc": "時代を超えて愛される洗練されたデザイン。シンプルでありながら、存在感のある美しさ。",

    "footer.support": "カスタマーサポート",
    "footer.company": "企業情報",
    "footer.service": "サービス",
    "footer.newsletter": "ニュースレター",
    "footer.newsletter.text": "最新情報をお届けします",
    "footer.newsletter.placeholder": "メールアドレス",
    "footer.newsletter.cta": "登録",

    "footer.link.contact": "お問い合わせ",
    "footer.link.shipping": "配送について",
    "footer.link.returns": "返品・交換",
    "footer.link.size": "サイズガイド",
    "footer.link.care": "お手入れ方法",
    "footer.link.about": "アバウトアルマーニ",
    "footer.link.history": "ブランドヒストリー",
    "footer.link.sustain": "サステナビリティ",
    "footer.link.careers": "採用情報",
    "footer.link.press": "プレス",
    "footer.link.stores": "店舗検索",
    "footer.link.personal": "パーソナルショッピング",
    "footer.link.gift": "ギフトサービス",
    "footer.link.members": "会員特典",
  },

  en: {
    "nav.mens": "Men",
    "nav.womens": "Women",
    "nav.lifestyle": "Lifestyle",
    "nav.hotels": "Hotels",
    "nav.about": "About",
    "nav.stores": "Store Locator",

    "hero.subtitle": "GIORGIO ARMANI 2025",
    "hero.title": "Quiet<br>Luxury",
    "hero.cta": "Discover",

    "section.collection.sub": "ARMANI COLLECTION",
    "section.collection.title": "Explore the Collections",
    "section.collection.desc": "Men, Women, Lifestyle. Experience Armani’s refined world.",

    "cat.mens": "Men",
    "cat.womens": "Women",
    "cat.lifestyle": "Lifestyle",

    "section.lifestyle.title": "Armani Lifestyle",
    "section.lifestyle.sub": "A refined proposal beyond fashion",

    "life.hotel.name": "Hotels",
    "life.hotel.desc": "Luxury hotels in major cities worldwide — spaces shaped by Armani aesthetics.",
    "life.casa.name": "Casa",
    "life.casa.desc": "From interiors to tableware — a home collection that elevates everyday life.",

    "section.values.title": "Armani Values",
    "section.values.desc": "A philosophy shaped by Giorgio Armani — creating timeless value through sustainability, craftsmanship, and elegance.",

    "values.sust.name": "Sustainability",
    "values.sust.desc": "Responsible materials and processes — Armani’s commitment to a sustainable future.",
    "values.craft.name": "Craftsmanship",
    "values.craft.desc": "Italian heritage and artisanship — uncompromising attention to detail.",
    "values.eleg.name": "Elegance",
    "values.eleg.desc": "Timeless design — minimal yet unmistakably sophisticated.",

    "footer.support": "Customer Support",
    "footer.company": "Company",
    "footer.service": "Services",
    "footer.newsletter": "Newsletter",
    "footer.newsletter.text": "Receive the latest updates",
    "footer.newsletter.placeholder": "Email address",
    "footer.newsletter.cta": "Sign Up",

    "footer.link.contact": "Contact",
    "footer.link.shipping": "Shipping",
    "footer.link.returns": "Returns & Exchanges",
    "footer.link.size": "Size Guide",
    "footer.link.care": "Care Instructions",
    "footer.link.about": "About Armani",
    "footer.link.history": "Brand History",
    "footer.link.sustain": "Sustainability",
    "footer.link.careers": "Careers",
    "footer.link.press": "Press",
    "footer.link.stores": "Store Locator",
    "footer.link.personal": "Personal Shopping",
    "footer.link.gift": "Gift Services",
    "footer.link.members": "Member Benefits",
  },

  zh: {
    "nav.mens": "男士",
    "nav.womens": "女士",
    "nav.lifestyle": "生活方式",
    "nav.hotels": "酒店",
    "nav.about": "关于",
    "nav.stores": "门店查询",

    "hero.subtitle": "GIORGIO ARMANI 2025",
    "hero.title": "静奢<br>美学",
    "hero.cta": "了解更多",

    "section.collection.sub": "ARMANI COLLECTION",
    "section.collection.title": "浏览系列",
    "section.collection.desc": "男士、女士、生活方式。体验 Armani 的精致世界观。",

    "cat.mens": "男士",
    "cat.womens": "女士",
    "cat.lifestyle": "生活方式",

    "section.lifestyle.title": "Armani 生活方式",
    "section.lifestyle.sub": "超越时装的优雅生活提案",

    "life.hotel.name": "酒店",
    "life.hotel.desc": "遍布全球主要城市的奢华酒店，沉浸式 Armani 美学空间。",
    "life.casa.name": "Casa",
    "life.casa.desc": "从家居到餐具，为日常生活注入精致品味。",

    "section.values.title": "Armani 价值观",
    "section.values.desc": "Giorgio Armani 的哲学：以可持续、匠心与优雅，持续创造历久弥新的价值。",

    "values.sust.name": "可持续",
    "values.sust.desc": "更负责任的材料与流程，为未来承担品牌责任。",
    "values.craft.name": "匠心工艺",
    "values.craft.desc": "意大利传统技艺与手工精神，对细节绝不妥协。",
    "values.eleg.name": "优雅",
    "values.eleg.desc": "跨越时代的洗练设计，极简却极具存在感。",

    "footer.support": "客户支持",
    "footer.company": "企业信息",
    "footer.service": "服务",
    "footer.newsletter": "新闻通讯",
    "footer.newsletter.text": "订阅最新资讯",
    "footer.newsletter.placeholder": "电子邮箱",
    "footer.newsletter.cta": "订阅",

    "footer.link.contact": "联系我们",
    "footer.link.shipping": "配送说明",
    "footer.link.returns": "退换货",
    "footer.link.size": "尺码指南",
    "footer.link.care": "护理方式",
    "footer.link.about": "关于 Armani",
    "footer.link.history": "品牌历史",
    "footer.link.sustain": "可持续",
    "footer.link.careers": "招聘",
    "footer.link.press": "媒体",
    "footer.link.stores": "门店查询",
    "footer.link.personal": "私人购物",
    "footer.link.gift": "礼品服务",
    "footer.link.members": "会员权益",
  },

  ko: {
    "nav.mens": "남성",
    "nav.womens": "여성",
    "nav.lifestyle": "라이프스타일",
    "nav.hotels": "호텔",
    "nav.about": "소개",
    "nav.stores": "매장 찾기",

    "hero.subtitle": "GIORGIO ARMANI 2025",
    "hero.title": "조용한<br>럭셔리",
    "hero.cta": "자세히 보기",

    "section.collection.sub": "ARMANI COLLECTION",
    "section.collection.title": "컬렉션 보기",
    "section.collection.desc": "남성, 여성, 라이프스타일. 아르마니의 세련된 세계를 경험하세요.",

    "cat.mens": "남성",
    "cat.womens": "여성",
    "cat.lifestyle": "라이프스타일",

    "section.lifestyle.title": "아르마니 라이프스타일",
    "section.lifestyle.sub": "패션을 넘어선 우아한 라이프 제안",

    "life.hotel.name": "호텔",
    "life.hotel.desc": "세계 주요 도시에 펼쳐진 럭셔리 호텔, 아르마니 미학이 살아있는 공간.",
    "life.casa.name": "까사",
    "life.casa.desc": "인테리어부터 테이블웨어까지, 일상에 품격을 더하는 홈 컬렉션.",

    "section.values.title": "아르마니의 가치",
    "section.values.desc": "지속가능성, 장인정신, 우아함을 통해 시대를 초월한 가치를 창조합니다.",

    "values.sust.name": "지속가능성",
    "values.sust.desc": "책임 있는 소재와 프로세스, 지속가능한 미래를 위한 약속.",
    "values.craft.name": "장인정신",
    "values.craft.desc": "이탈리아 전통 기술과 디테일에 대한 타협 없는 고집.",
    "values.eleg.name": "우아함",
    "values.eleg.desc": "시간을 초월하는 세련된 디자인, 미니멀하지만 존재감 있는 아름다움.",

    "footer.support": "고객지원",
    "footer.company": "회사정보",
    "footer.service": "서비스",
    "footer.newsletter": "뉴스레터",
    "footer.newsletter.text": "최신 소식을 받아보세요",
    "footer.newsletter.placeholder": "이메일 주소",
    "footer.newsletter.cta": "등록",

    "footer.link.contact": "문의",
    "footer.link.shipping": "배송 안내",
    "footer.link.returns": "반품/교환",
    "footer.link.size": "사이즈 가이드",
    "footer.link.care": "관리 방법",
    "footer.link.about": "아르마니 소개",
    "footer.link.history": "브랜드 히스토리",
    "footer.link.sustain": "지속가능성",
    "footer.link.careers": "채용",
    "footer.link.press": "프레스",
    "footer.link.stores": "매장 찾기",
    "footer.link.personal": "퍼스널 쇼핑",
    "footer.link.gift": "기프트 서비스",
    "footer.link.members": "회원 혜택",
  }
};

function applyLanguage(lang){
  const dict = I18N[lang] || I18N.ja;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = dict[key];
    if (typeof val === 'string') el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const val = dict[key];
    if (typeof val === 'string') el.innerHTML = val;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = dict[key];
    if (typeof val === 'string') el.setAttribute('placeholder', val);
  });

  document.documentElement.setAttribute('lang', lang === 'ja' ? 'ja' : lang);

  try { localStorage.setItem('lang', lang); } catch (_) {}
}

/* =========================
   Hero Auto Slider
   - 添付画像を使用
========================= */
function initHeroSlider(){
  const hero = document.querySelector('.hero');
  const bgA = document.querySelector('.hero-bg-a');
  const bgB = document.querySelector('.hero-bg-b');
  const dotsWrap = document.querySelector('.hero-dots');
  if (!hero || !bgA || !bgB || !dotsWrap) return;

  // ✅ 添付画像は「拡大しない」表示にする
  const slides = [
    { src: "images/slide-01.jpg", fit: "contain", pos: "center" },
    { src: "images/slide-02.jpg", fit: "contain", pos: "center" },
    // 予備（不要なら削除）
    { src: "https://images.unsplash.com/photo-1520975958225-7b7f6b6f12c2?w=1600&q=80", fit: "cover", pos: "center" }
  ];

  // 文字が潰れない暗転
  const gradient = "linear-gradient(rgba(0,0,0,0.52), rgba(0,0,0,0.62))";

  let current = 0;
  let showingA = true;
  let timer = null;

  function setBg(el, slide){
    el.style.backgroundImage = `${gradient}, url('${slide.src}')`;
    el.style.backgroundSize = slide.fit || "contain";
    el.style.backgroundPosition = slide.pos || "center";
    el.style.backgroundRepeat = "no-repeat";
    el.style.backgroundColor = "#000";
  }

  function renderDots(){
    dotsWrap.innerHTML = "";
    slides.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.type = "button";
      btn.className = "hero-dot" + (i === current ? " is-active" : "");
      btn.setAttribute('aria-label', `Slide ${i + 1}`);
      btn.addEventListener('click', () => goTo(i, true));
      dotsWrap.appendChild(btn);
    });
  }

  function goTo(index, userAction=false){
    if (index === current) return;

    const visible = showingA ? bgA : bgB;
    const hidden  = showingA ? bgB : bgA;

    setBg(hidden, slides[index]);
    hidden.classList.add('is-active');
    visible.classList.remove('is-active');

    showingA = !showingA;
    current = index;
    renderDots();

    if (userAction) restart();
  }

  function next(){ goTo((current + 1) % slides.length, false); }
  function start(){
    if (timer) return;
    timer = setInterval(next, 6500);
  }
  function stop(){
    if (timer) clearInterval(timer);
    timer = null;
  }
  function restart(){ stop(); start(); }

  // 初期表示
  setBg(bgA, slides[0]);
  bgA.classList.add('is-active');
  setBg(bgB, slides[1] || slides[0]); // 先読み（プリロード）
  renderDots();
  start();

  // ホバー中は停止（上品な操作感）
  hero.addEventListener('mouseenter', stop);
  hero.addEventListener('mouseleave', start);
}

/* =========================
   Scroll animation
========================= */
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver(function(entries){
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

window.addEventListener('DOMContentLoaded', function(){
  // i18n初期化
  const langSelect = document.getElementById('langSelect');
  const saved = (() => { try { return localStorage.getItem('lang'); } catch(_) { return null; } })();
  const initial = saved && I18N[saved] ? saved : 'ja';

  if (langSelect){
    langSelect.value = initial;
    langSelect.addEventListener('change', () => applyLanguage(langSelect.value));
  }
  applyLanguage(initial);

  // ヒーローの自動スライド
  initHeroSlider();

  // アニメーション
  const animated = document.querySelectorAll('.category-card, .lifestyle-card, .value-item, .section-title-wrapper');
  animated.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});
