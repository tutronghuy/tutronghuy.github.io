/*!
 * Từ Trọng Huy — Marketing Portfolio v2 · main.js
 * Vanilla JS, no dependencies.
 */
(() => {
  'use strict';

  /* ================================================================
   * 0 · Helpers & state
   * ================================================================ */
  const d = document;
  const root = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => Array.from(c.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const mq = (q) => (window.matchMedia ? window.matchMedia(q) : { matches: false });
  const reduced = mq('(prefers-reduced-motion: reduce)').matches;
  const finePointer = mq('(hover: hover) and (pointer: fine)').matches;
  const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
  const EASE = 'cubic-bezier(.22,.8,.2,1)';
  const EMAIL = 'tutronghuy.work@gmail.com';
  const PHONE = '0707398857';
  const CV_URL = 'assets/docs/CV_TuTrongHuy_MarketingExecutive.pdf';
  const PDF_URL = 'assets/docs/Portfolio_TuTrongHuy_MarketingExecutive.pdf';

  const store = {
    get(k, session) { try { return (session ? sessionStorage : localStorage).getItem(k); } catch (e) { return null; } },
    set(k, v, session) { try { (session ? sessionStorage : localStorage).setItem(k, v); } catch (e) { /* private mode */ } }
  };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plain = (html) => { const t = d.createElement('template'); t.innerHTML = String(html == null ? '' : html); return t.content.textContent.replace(/\s+/g, ' ').trim(); };
  const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
  const isTyping = (el) => !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);
  const pad2 = (n) => String(n).padStart(2, '0');
  const failed = [];
  const safe = (name, fn) => { try { fn(); } catch (err) { failed.push(name); if (window.console) console.error('[portfolio:' + name + ']', err); } };

  // UI state (declared up-front so every function can read it)
  let lang = root.getAttribute('lang') === 'en' ? 'en' : 'vi';
  let menuOpen = false;
  let caseKey = null;
  let caseReturn = null;
  let lbOpen = false;
  let lbItems = [];
  let lbIdx = 0;
  let lbReturn = null;
  let cmdkOpen = false;
  let cmdkItems = [];
  let cmdkActive = 0;
  let cmdkReturn = null;
  let lastY = window.scrollY || 0;
  let stickTops = [];
  let toastTimer = 0;
  const locks = new Set();

  // DOM references
  const nav = $('#nav');
  const burger = $('#burger');
  const mmenu = $('#mmenu');
  const mainEl = $('#main');
  const footer = $('.footer');
  const skip = $('.skip');
  const progress = $('#progress');
  const totop = $('#totop');
  const ringFg = $('.totop__ring .fg');
  const indicator = $('.nav__indicator');
  const spyLinks = $$('.nav__menu [data-spy]');
  const spySections = spyLinks.map((a) => d.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  const proc = $('.process');
  const procLine = $('.process__line');
  const procSteps = $$('.steps .step');
  const tl = $('.tl');
  const tlItems = $$('.tl__item');
  const cards = $$('.stack .pcard');
  const caseEl = $('#case');
  const casePanel = $('.case__panel');
  const caseContent = $('#caseContent');
  const caseCrumb = $('#caseCrumb');
  const lbEl = $('#lb');
  const lbStage = $('#lbStage');
  const lbImg = $('#lbImg');
  const lbCap = $('#lbCap');
  const lbCount = $('#lbCount');
  const cmdkEl = $('#cmdk');
  const cmdkInput = $('#cmdkInput');
  const cmdkList = $('#cmdkList');
  const stackMQ = mq('(min-width: 961px)');

  /* ================================================================
   * 1 · Content: English dictionary, UI strings, case studies
   * ================================================================ */
  const EN = {
    'skip': 'Skip to content',
    'brand.aria': 'Từ Trọng Huy – back to top',
    'nav.aria': 'Main navigation',
    'nav.about': 'About',
    'nav.process': 'Process',
    'nav.skills': 'Skills',
    'nav.work': 'Work',
    'nav.journey': 'Journey',
    'nav.contact': 'Contact',
    'nav.cmd': 'Open quick navigation',
    'nav.cv': 'Download CV',
    'mm.quick': 'Quick contact',
    'cta.cv': 'Download CV',
    'cta.work': 'View my work',

    'hero.badge': 'Open to Marketing Executive roles',
    'hero.hello': 'Hi, I’m',
    'hero.title': 'I turn content<br>into <em class="brush">orders</em>.',
    'hero.lead': 'Marketing Executive with strengths in content marketing, website management and e-commerce — I built a TikTok review channel from zero to <b>3,000 orders</b>.',
    'hero.s1': 'affiliate orders',
    'unit.mil': ' M VND',
    'hero.s2': 'revenue in 3 months',
    'hero.s3': 'businesses &amp; real projects',
    'img.portrait': 'Portrait of Từ Trọng Huy',
    'fc.views': 'views · top video',
    'fc.likesv': '28.4K',
    'fc.likes': 'likes on the channel',
    'fc.edu': 'Nong Lam University, HCMC',
    'hero.rb': 'View my work',
    'hero.scroll': 'Scroll to explore',

    'about.eyebrow': 'About',
    'about.title': 'Hands-on,<br>measured by <em>results</em>.',
    'about.sub': 'Every marketing activity should be feasible and bring real value to the business.',
    'about.role': 'Marketing Executive · Ho Chi Minh City',
    'about.p1': 'I work in marketing with strengths in <b>content marketing, website management and e-commerce</b>. I built a TikTok review channel from scratch to <b>3,000 orders</b>, and I have run websites, fanpages and Zalo OA for businesses hands-on.',
    'about.p2': 'In my work I focus on <b>feasibility and the real value</b> each activity brings to the business, rather than stopping at ideas.',
    'about.pill': 'Feasible · Real value',
    'about.k1tag': 'Review channel',
    'about.k1': 'orders from a review channel I built myself',
    'about.k2': 'affiliate revenue after 3 months',
    'about.k2sub': '₫8.34M commission · 486 products sold via links',
    'about.k3': 'views on the top-performing video',
    'about.k3sub': '789 followers · 28.4K likes',
    'about.edutag': 'Education',
    'about.edu': 'Nong Lam University – Ho Chi Minh City',
    'about.degree': 'Bachelor of Business Administration',
    'about.loctag': 'Based in',
    'about.loc': 'Ho Chi Minh City',
    'about.time': 'Local time',
    'about.langs': 'English: reading industry materials, basic conversation',
    'about.roadtag': 'Career path',
    'about.roadtitle': 'My <em>5-year</em> goals',
    'road.n1t': 'Now',
    'road.n2t': '1–2 years',
    'road.n2d': 'Grow brand awareness &amp; business performance',
    'road.n3t': '3–5 years',
    'road.n3d': 'Lead a team that delivers brand strategy',

    'proc.eyebrow': 'How I work',
    'proc.title': 'From idea<br>to <em>conversion</em>.',
    'proc.sub': 'A process drawn from my review channel and the business projects I have delivered.',
    'p1.t': 'Understand product &amp; customer',
    'p1.d': 'Try the product first-hand, find its strengths and what buyers really care about.',
    'p2.t': 'Ideation',
    'p2.d': 'Write review and unboxing scripts; use ChatGPT and Gemini to expand ideas faster.',
    'p3.t': 'Produce it myself',
    'p3.d': 'Shoot photos and video, edit in CapCut and design visuals in Canva.',
    'p4.t': 'Multi-channel distribution',
    'p4.d': 'Publish on TikTok, livestreams, the website, the fanpage and Zalo OA.',
    'p5.t': 'Measure &amp; optimise',
    'p5.d': 'Track views, engagement and orders; optimise content to lift the conversion rate.',

    'skills.eyebrow': 'Skills',
    'skills.title': 'A <em>well-rounded</em><br>digital marketing toolkit.',
    'skills.sub': 'Four core skill sets — each one backed by evidence from real projects.',
    's1.i3': 'Multi-platform content: TikTok, Fanpage, Website',
    's.proof': 'See the evidence',
    's2.i1': 'WordPress management (Flatsome, UX Builder)',
    's2.i2': 'Product listings &amp; optimisation with Rank Math SEO',
    's3.t': 'Design &amp; Production',
    's3.i1': 'Canva: graphics, posters, social',
    's3.i3': 'Product photography &amp; video',
    's3.i4': 'Livestream room setup',
    's4.t': 'AI &amp; Tools',
    's4.i1': 'ChatGPT, Gemini: ideation and copywriting',
    's.tools': 'Toolkit',

    'work.eyebrow': 'Selected work',
    'work.title': 'Work I’ve done<br><em>hands-on</em>.',
    'work.sub': 'Scroll through each project — click to open the full case study.',
    'w1.title': 'DoubleH Rì Viu review channel',
    'w1.desc': 'Built a product review channel from zero and earned revenue through TikTok Shop affiliate marketing.',
    'w1.r1v': '3,000',
    'w1.r1': 'orders',
    'w1.r2v': '₫85.99M',
    'w1.r2': 'revenue / 3 months',
    'w1.r3': 'views on the top video',
    'w.cta': 'View case study',
    'w2.desc': 'Set up the Zalo OA, updated product descriptions for 4 brands and optimised product pages for SEO on hoangnamhome.com.',
    'w2.r1': 'brands updated',
    'w2.r2': 'set up from scratch',
    'w2.r3': 'product pages with Rank Math',
    'w3.cat': 'E-commerce website',
    'w3.role': 'Website restoration',
    'w3.desc': 'Helped restore the content of the e-commerce website dienmayklp.vn: articles, images and product links.',
    'w3.r1v': 'Articles',
    'w3.r1': 'restored &amp; re-edited',
    'w3.r2v': 'Images',
    'w3.r2': 'restored across the site',
    'w3.r3v': 'Links',
    'w3.r3': 'product links restored',
    'w4.cat': 'Web design',
    'w4.role': 'UI design',
    'w4.desc': 'Helped design the interface of a website presenting the logistics services of Ngôi Sao Xanh, an international freight forwarding company.',
    'w4.r1': '&amp; menu with Flatsome',
    'w4.r2v': '3 pages',
    'w4.r3': 'used to build content pages',

    'journey.eyebrow': 'Journey',
    'journey.title': 'Every stage,<br>a <em>lesson</em>.',
    'journey.sub': 'Work and education — most recent first.',
    'j1.sub': 'Corporate website project · Logistics',
    'j1.b1': 'Helped design the company website interface on WordPress.',
    'j1.b2': 'Built the header, menu and content pages with Flatsome UX Builder.',
    'j2.b1': 'Set up and managed the company’s <b>Zalo Official Account</b> from scratch.',
    'j2.b2': 'Uploaded and optimised product information on the website.',
    'j2.b3': 'Produced content and managed the company website and fanpage.',
    'j3.sub': 'dienmayklp.vn website restoration project',
    'j3.b1': 'Helped restore the e-commerce website <b>dienmayklp.vn</b>.',
    'j3.b2': 'Restored articles, images and product links.',
    'j4.sub': 'DoubleH Rì Viu review channel',
    'j4.b1': 'Built and grew a review channel from zero to <b>3,000 orders</b>.',
    'j4.b2': 'Came up with ideas, took photos, shot and edited videos (CapCut) for multi-platform content.',
    'j4.b3': 'Created content that lifted engagement and the conversion rate.',
    'j5.sub': 'Bachelor of Business Administration · GPA 3.4 / 4.0',
    'lb.open': 'Enlarge image',
    'ach1.t': 'Livestream room',
    'ach1.d': 'Set up a livestream room that helped lift the conversion rate.',
    'ach2.t': 'From 0 to 3,000 orders',
    'ach2.d': 'Built and ran a product review channel on TikTok on my own.',
    'ach3.t': 'A diverse portfolio',
    'ach3.d': 'Spanning content, imagery and video marketing.',
    'hob.label': 'Interests',
    'hob1': 'Reading about marketing &amp; business',
    'hob2': 'Studying case studies &amp; trends',
    'hob3': 'Volunteering',

    'contact.eyebrow': 'Contact',
    'c.title': 'Looking for a Marketing Executive who <em>gets things done</em>?',
    'c.lead': 'Ready to join your team as a Marketing Executive. Leave a message or reach me directly.',
    'c.phone': 'Phone / Zalo',
    'c.call': 'Call',
    'c.copy': 'Copy',
    'c.send': 'Email me',
    'c.loc': 'Location',
    'c.locv': 'Tam Bình, Ho Chi Minh City',
    'c.cv': 'Download CV (PDF)',
    'c.vcard': 'Save contact',
    'f.title': 'Send a message',
    'f.hint': 'The form opens your email app with the message filled in.',
    'f.name': 'Name / Company',
    'f.e1': 'Please enter your name.',
    'f.email': 'Your email',
    'f.e2': 'That email address doesn’t look right.',
    'f.topic': 'You’re interested in',
    'f.t1': 'Hiring',
    'f.t2': 'Project collaboration',
    'f.t3': 'Other',
    'f.msg': 'Message',
    'f.e3': 'Your message is a little short — add a few more words.',
    'f.send': 'Send message',
    'f.doneT': 'Your email app is open!',
    'f.doneD': 'Thanks for reaching out. If your email app didn’t open, write to tutronghuy.work@gmail.com directly.',
    'f.again': 'Write another message',

    'ft.cta': 'Thanks for stopping by — see you on the next project.',
    'ft.nav': 'Footer links',
    'ft.hint': 'Press <kbd data-mod>Ctrl</kbd> <kbd>K</kbd> for quick navigation',
    'ft.top': 'Back to top',
    'case.prev': 'Previous project',
    'case.next': 'Next project',
    'case.close': 'Close',
    'lb.aria': 'Image viewer',
    'lb.prev': 'Previous image',
    'lb.next': 'Next image',
    'k.aria': 'Quick navigation',
    'k.ph': 'Search sections, projects or actions…',
    'k.foot': '<span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>Enter</kbd> select</span><span><kbd>Esc</kbd> close</span>'
  };

  const UI = {
    vi: {
      langTo: 'Switch to English', langToast: 'Đã chuyển sang tiếng Việt',
      theme: 'Đổi giao diện sáng / tối', menuOpen: 'Mở menu', menuClose: 'Đóng menu',
      copied: 'Đã sao chép: {v}', copyFail: 'Không thể sao chép, bạn thử lại nhé', linkCopied: 'Đã sao chép liên kết trang',
      vcard: 'Đã tải danh bạ (.vcf)', shareText: 'Portfolio của Từ Trọng Huy – Marketing Executive',
      cRole: 'Vai trò', cTime: 'Thời gian', cPlatform: 'Nền tảng', cContext: 'Bối cảnh', cDid: 'Việc tôi đã làm',
      cResult: 'Kết quả', cEvidence: 'Minh chứng', cGallery: 'Hình ảnh dự án', cNext: 'Dự án tiếp theo', cZoom: 'Phóng to ảnh',
      kg_go: 'Đi tới', kg_proj: 'Case study', kg_act: 'Thao tác',
      kTop: 'Lên đầu trang', kCv: 'Tải CV (PDF)', kPdf: 'Xem Portfolio PDF', kDark: 'Chuyển sang giao diện tối', kLight: 'Chuyển sang giao diện sáng',
      kLang: 'Switch to English', kMail: 'Gửi email cho Huy', kCopyMail: 'Sao chép email', kCopyPhone: 'Sao chép số điện thoại',
      kVcard: 'Lưu danh bạ (vCard)', kShare: 'Chia sẻ trang này', kEmpty: 'Không tìm thấy kết quả cho “{q}”'
    },
    en: {
      langTo: 'Chuyển sang tiếng Việt', langToast: 'Switched to English',
      theme: 'Toggle light / dark theme', menuOpen: 'Open menu', menuClose: 'Close menu',
      copied: 'Copied: {v}', copyFail: 'Couldn’t copy — please try again', linkCopied: 'Page link copied',
      vcard: 'Contact card downloaded (.vcf)', shareText: 'Portfolio of Từ Trọng Huy – Marketing Executive',
      cRole: 'Role', cTime: 'Timeline', cPlatform: 'Platforms', cContext: 'Context', cDid: 'What I did',
      cResult: 'Outcome', cEvidence: 'Evidence', cGallery: 'Project gallery', cNext: 'Next project', cZoom: 'Enlarge image',
      kg_go: 'Go to', kg_proj: 'Case studies', kg_act: 'Actions',
      kTop: 'Back to top', kCv: 'Download CV (PDF)', kPdf: 'Open portfolio PDF', kDark: 'Switch to dark mode', kLight: 'Switch to light mode',
      kLang: 'Chuyển sang tiếng Việt', kMail: 'Email Huy', kCopyMail: 'Copy email address', kCopyPhone: 'Copy phone number',
      kVcard: 'Save contact (vCard)', kShare: 'Share this page', kEmpty: 'No results for “{q}”'
    }
  };

  const CURSOR = { view: { vi: 'Xem', en: 'View' }, zoom: { vi: 'Phóng to', en: 'Zoom' } };

  const ORDER = ['doubleh', 'hoangnam', 'klp', 'ngoisaoxanh'];
  const CASES = {
    doubleh: {
      cat: 'Content & Affiliate',
      title: { vi: 'Kênh review DoubleH Rì Viu', en: 'DoubleH Rì Viu review channel' },
      lead: {
        vi: 'Tự xây dựng kênh review sản phẩm trên TikTok từ con số 0 và tạo doanh thu qua tiếp thị liên kết (affiliate) trên TikTok Shop.',
        en: 'Built a TikTok product review channel from zero and generated revenue through TikTok Shop affiliate marketing.'
      },
      role: 'Founder · Content Creator & Channel Builder',
      time: '12/2022 – 01/2024',
      platform: 'TikTok · TikTok Shop',
      kpis: [
        { num: 3000, label: { vi: 'đơn hàng bán được', en: 'orders sold' } },
        { num: 85.99, dec: 2, unit: { vi: 'tr', en: 'M VND' }, label: { vi: 'doanh thu affiliate sau 3 tháng', en: 'affiliate revenue after 3 months' } },
        { num: 8.34, dec: 2, unit: { vi: 'tr', en: 'M VND' }, label: { vi: 'hoa hồng nhận được', en: 'commission earned' } },
        { num: 486, label: { vi: 'sản phẩm đã bán qua liên kết', en: 'products sold via affiliate links' } }
      ],
      context: {
        vi: 'Tự xây dựng một kênh review sản phẩm từ con số 0, kiếm doanh thu qua tiếp thị liên kết (affiliate) trên TikTok Shop. Nội dung tập trung vào review, unboxing mỹ phẩm và đồ dùng.',
        en: 'A product review channel built from zero, earning revenue through TikTok Shop affiliate marketing. The content focuses on reviews and unboxings of cosmetics and everyday products.'
      },
      did: [
        { vi: 'Lên ý tưởng, chụp ảnh, quay và dựng video review, unboxing bằng CapCut.', en: 'Came up with ideas, took photos, shot and edited review and unboxing videos in CapCut.' },
        { vi: 'Thiết kế và vận hành phòng livestream bán hàng.', en: 'Designed and ran a livestream sales room.' },
        { vi: 'Tối ưu nội dung để tăng engagement và tỷ lệ chuyển đổi.', en: 'Optimised content to lift engagement and the conversion rate.' }
      ],
      resultKey: 'cResult',
      result: {
        vi: '<b>3.000 đơn hàng</b> và <b>85,99 triệu đồng</b> doanh thu affiliate sau 3 tháng. Video cao nhất đạt <b>612K lượt xem</b>; kênh có 789 follower và 28,4K lượt thích.',
        en: '<b>3,000 orders</b> and <b>₫85.99M</b> in affiliate revenue after 3 months. The top video reached <b>612K views</b>; the channel has 789 followers and 28.4K likes.'
      },
      gallery: [
        { src: 'assets/img/doubleh-affiliate.webp', w: 720, h: 540, cap: { vi: 'Dữ liệu liên kết TikTok Shop của kênh @doubleh.r.viu', en: 'TikTok Shop affiliate data for @doubleh.r.viu' } },
        { src: 'assets/img/doubleh-profile.webp', w: 369, h: 800, cap: { vi: 'Trang hồ sơ kênh DoubleH Rì Viu trên TikTok', en: 'DoubleH Rì Viu channel profile on TikTok' } },
        { src: 'assets/img/doubleh-chipp.webp', w: 369, h: 800, cap: { vi: 'Trang hồ sơ kênh review Chipp rìviu trên TikTok', en: 'Chipp rìviu review channel profile on TikTok' } },
        { src: 'assets/img/doubleh-shop.webp', w: 449, h: 800, cap: { vi: 'Bảng điều khiển TikTok Shop của tài khoản doubleh.r.viu', en: 'TikTok Shop dashboard for the doubleh.r.viu account' } }
      ]
    },
    hoangnam: {
      cat: 'Website & Owned media',
      title: { vi: 'Hoàng Nam Home', en: 'Hoàng Nam Home' },
      lead: {
        vi: 'Sản xuất nội dung, quản trị website, fanpage và Zalo Official Account cho Công ty TNHH Hoàng Nam Home.',
        en: 'Content production and management of the website, fanpage and Zalo Official Account for Hoàng Nam Home Co., Ltd.'
      },
      role: 'Digital Marketing',
      time: '07/2024 – 02/2025',
      platform: 'Website · Fanpage · Zalo OA',
      kpis: [
        { num: 4, label: { vi: 'thương hiệu được cập nhật mô tả: Kaff, Kocher, GrandX, Eurosun', en: 'brands with updated descriptions: Kaff, Kocher, GrandX, Eurosun' } },
        { text: 'Zalo OA', label: { vi: 'khởi tạo và quản lý từ đầu', en: 'set up and managed from scratch' } },
        { text: 'Rank Math', label: { vi: 'đăng và tối ưu SEO trang sản phẩm', en: 'product pages published and optimised for SEO' } },
        { text: { vi: 'Nghiệm thu', en: 'Signed off' }, label: { vi: 'công việc được nghiệm thu bằng biên bản', en: 'work approved with a formal acceptance report' } }
      ],
      context: {
        vi: 'Hoàng Nam Home kinh doanh thiết bị nhà bếp qua website hoangnamhome.com, với sản phẩm của nhiều thương hiệu như Kaff, Kocher, GrandX, Eurosun.',
        en: 'Hoàng Nam Home sells kitchen appliances through hoangnamhome.com, carrying brands such as Kaff, Kocher, GrandX and Eurosun.'
      },
      did: [
        { vi: 'Khởi tạo và quản lý <b>Zalo Official Account</b> của doanh nghiệp.', en: 'Set up and managed the company’s <b>Zalo Official Account</b>.' },
        { vi: 'Cập nhật mô tả ngắn sản phẩm cho 4 thương hiệu Kaff, Kocher, GrandX, Eurosun trên website hoangnamhome.com.', en: 'Updated short product descriptions for 4 brands — Kaff, Kocher, GrandX and Eurosun — on hoangnamhome.com.' },
        { vi: 'Đăng và tối ưu SEO trang sản phẩm bằng Rank Math SEO.', en: 'Published product pages and optimised them for SEO with Rank Math SEO.' },
        { vi: 'Sản xuất content và phân phối trên website; quản trị website và fanpage.', en: 'Produced and distributed content on the website; managed the website and fanpage.' }
      ],
      resultKey: 'cEvidence',
      result: {
        vi: 'Công việc được nghiệm thu bằng <b>biên bản nghiệm thu công việc marketing</b> của dự án.',
        en: 'The work was approved with the project’s <b>marketing work acceptance report</b>.'
      },
      gallery: [
        { src: 'assets/img/hnh-acceptance.webp', w: 800, h: 361, cap: { vi: 'Biên bản nghiệm thu công việc marketing', en: 'Marketing work acceptance report' } },
        { src: 'assets/img/hnh-editor.webp', w: 552, h: 560, cap: { vi: 'Cập nhật mô tả sản phẩm trên hoangnamhome.com', en: 'Updating a product description on hoangnamhome.com' } },
        { src: 'assets/img/hnh-seo.webp', w: 560, h: 532, cap: { vi: 'Mô tả ngắn sản phẩm và kiểm tra Rank Math SEO', en: 'Short product description and Rank Math SEO checks' } }
      ]
    },
    klp: {
      cat: { vi: 'Website thương mại điện tử', en: 'E-commerce website' },
      title: { vi: 'Kim Long Phát', en: 'Kim Long Phát' },
      lead: {
        vi: 'Hỗ trợ Công ty CP Tập đoàn Kim Long Phát khôi phục nội dung website thương mại điện tử dienmayklp.vn.',
        en: 'Helped Kim Long Phát Group JSC restore the content of its e-commerce website, dienmayklp.vn.'
      },
      role: { vi: 'Hỗ trợ khôi phục website', en: 'Website restoration support' },
      time: '07/2024 – 02/2025',
      platform: 'dienmayklp.vn · WordPress',
      kpis: [
        { text: { vi: 'Bài viết', en: 'Articles' }, label: { vi: 'khôi phục và biên tập lại', en: 'restored and re-edited' } },
        { text: { vi: 'Hình ảnh', en: 'Images' }, label: { vi: 'khôi phục trên website', en: 'restored across the site' } },
        { text: { vi: 'Liên kết', en: 'Links' }, label: { vi: 'sản phẩm được khôi phục', en: 'product links restored' } },
        { text: 'WordPress', label: { vi: 'biên tập bài viết, thông báo', en: 'posts and announcements edited' } }
      ],
      context: {
        vi: 'Website thương mại điện tử dienmayklp.vn của doanh nghiệp cần được khôi phục nội dung.',
        en: 'The company’s e-commerce website, dienmayklp.vn, needed its content restored.'
      },
      did: [
        { vi: 'Tham gia hỗ trợ khôi phục website.', en: 'Supported the website restoration.' },
        { vi: 'Khôi phục bài viết, hình ảnh và liên kết sản phẩm.', en: 'Restored articles, images and product links.' },
        { vi: 'Biên tập lại bài viết, thông báo của doanh nghiệp trên WordPress.', en: 'Re-edited the company’s posts and announcements in WordPress.' }
      ],
      resultKey: 'cResult',
      result: {
        vi: 'Bài viết, hình ảnh và liên kết sản phẩm trên <b>dienmayklp.vn</b> được khôi phục; bài viết, thông báo của doanh nghiệp được biên tập lại trên WordPress.',
        en: 'Articles, images and product links on <b>dienmayklp.vn</b> were restored, and the company’s posts and announcements were re-edited in WordPress.'
      },
      gallery: [
        { src: 'assets/img/klp-site.webp', w: 800, h: 364, cap: { vi: 'Website thương mại điện tử dienmayklp.vn', en: 'The dienmayklp.vn e-commerce website' } },
        { src: 'assets/img/klp-notice.webp', w: 600, h: 800, cap: { vi: 'Biên tập bài thông báo của doanh nghiệp trên WordPress', en: 'Editing a company announcement in WordPress' } }
      ]
    },
    ngoisaoxanh: {
      cat: { vi: 'Thiết kế website', en: 'Web design' },
      title: { vi: 'Ngôi Sao Xanh', en: 'Ngôi Sao Xanh' },
      lead: {
        vi: 'Tham gia thiết kế giao diện website giới thiệu dịch vụ logistics cho Công ty TNHH Giao Nhận Quốc Tế Ngôi Sao Xanh.',
        en: 'Helped design the interface of a website presenting the logistics services of Ngôi Sao Xanh, an international freight forwarding company.'
      },
      role: { vi: 'Thiết kế giao diện website', en: 'Website UI design' },
      time: '04/2026 – 05/2026',
      platform: 'WordPress · Flatsome',
      kpis: [
        { text: 'Header & Menu', label: { vi: 'dựng bằng Flatsome', en: 'built with Flatsome' } },
        { num: 3, unit: { vi: 'trang', en: 'pages' }, label: { vi: 'About · Air Transport · Blog', en: 'About · Air Transport · Blog' } },
        { text: 'UX Builder', label: { vi: 'dựng trang nội dung', en: 'used to build content pages' } },
        { text: 'Logistics', label: { vi: 'website giới thiệu dịch vụ', en: 'services website' } }
      ],
      context: {
        vi: 'Doanh nghiệp giao nhận quốc tế cần xây dựng giao diện website giới thiệu dịch vụ logistics.',
        en: 'An international freight forwarding company needed a website interface to present its logistics services.'
      },
      did: [
        { vi: 'Tham gia thiết kế giao diện website trên WordPress.', en: 'Helped design the website interface on WordPress.' },
        { vi: 'Dựng header, menu và trang nội dung bằng Flatsome UX Builder.', en: 'Built the header, menu and content pages with Flatsome UX Builder.' },
        { vi: 'Quản lý các trang: About, Air Transport, Blog.', en: 'Managed the About, Air Transport and Blog pages.' }
      ],
      resultKey: 'cResult',
      result: {
        vi: 'Header, menu và các trang <b>About, Air Transport, Blog</b> được dựng trên WordPress bằng Flatsome UX Builder.',
        en: 'The header, menu and the <b>About, Air Transport and Blog</b> pages were built on WordPress with Flatsome UX Builder.'
      },
      gallery: [
        { src: 'assets/img/nsx-header.webp', w: 800, h: 400, cap: { vi: 'Dựng header bằng Header Builder của Flatsome', en: 'Building the header with Flatsome’s Header Builder' } },
        { src: 'assets/img/nsx-pages.webp', w: 800, h: 420, cap: { vi: 'Quản lý các trang website trên WordPress', en: 'Managing the website pages in WordPress' } }
      ]
    }
  };

  /* ================================================================
   * 2 · i18n
   * ================================================================ */
  const VI = {};
  let i18nEls = [];
  let i18nAttrEls = [];
  const ui = (k) => (UI[lang][k] != null ? UI[lang][k] : (UI.vi[k] != null ? UI.vi[k] : k));
  const txt = (o) => (o && typeof o === 'object' ? (o[lang] != null ? o[lang] : o.vi) : (o == null ? '' : String(o)));
  const tr = (k) => (lang === 'en' && EN[k] != null ? EN[k] : (VI[k] != null ? VI[k] : (EN[k] || k)));

  const nfCache = {};
  function fmt(v, dec = 0) {
    const loc = lang === 'en' ? 'en-US' : 'vi-VN';
    const key = loc + dec;
    if (!nfCache[key]) {
      try { nfCache[key] = new Intl.NumberFormat(loc, { minimumFractionDigits: dec, maximumFractionDigits: dec }); }
      catch (e) { nfCache[key] = { format: (n) => Number(n).toFixed(dec) }; }
    }
    return nfCache[key].format(v);
  }

  function applyMod() { $$('[data-mod]').forEach((el) => { el.textContent = isMac ? '⌘' : 'Ctrl'; }); }

  function syncLangUI() {
    const lb = $('#langBtn'); if (lb) lb.setAttribute('aria-label', ui('langTo'));
    const tb = $('#themeBtn'); if (tb) tb.setAttribute('aria-label', ui('theme'));
    if (burger) burger.setAttribute('aria-label', ui(menuOpen ? 'menuClose' : 'menuOpen'));
    applyMod();
  }

  function applyLang(next, initial) {
    lang = next === 'en' ? 'en' : 'vi';
    root.setAttribute('lang', lang);
    i18nEls.forEach(({ el, key, vi }) => {
      const html = lang === 'en' ? EN[key] : vi;
      if (html != null && el.innerHTML !== html) el.innerHTML = html;
    });
    i18nAttrEls.forEach(({ el, pairs }) => pairs.forEach(({ attr, key, vi }) => {
      const v = lang === 'en' ? EN[key] : vi;
      if (v != null) el.setAttribute(attr, v);
    }));
    syncLangUI();
    if (initial) return;
    $$('[data-count]').forEach((el) => {
      const dec = parseInt(el.dataset.decimals || '0', 10);
      el.textContent = fmt(el.dataset.done ? parseFloat(el.dataset.count) : 0, dec);
    });
    if (caseKey) renderCase(false);
    if (cmdkOpen) renderCmdk();
    if (lbOpen) renderLbCaption();
    requestAnimationFrame(moveIndicator);
  }

  function initI18n() {
    i18nEls = $$('[data-i18n]').map((el) => {
      const key = el.getAttribute('data-i18n');
      const vi = el.innerHTML;
      if (VI[key] == null) VI[key] = vi;
      return { el, key, vi };
    });
    i18nAttrEls = $$('[data-i18n-attr]').map((el) => ({
      el,
      pairs: el.getAttribute('data-i18n-attr').split(';').map((s) => s.trim()).filter(Boolean).map((s) => {
        const i = s.indexOf(':');
        const attr = s.slice(0, i).trim();
        const key = s.slice(i + 1).trim();
        const vi = el.getAttribute(attr) || '';
        if (VI[key] == null) VI[key] = vi;
        return { attr, key, vi };
      })
    }));
    if (lang === 'en') applyLang('en', true); else syncLangUI();
    const btn = $('#langBtn');
    if (btn) btn.addEventListener('click', toggleLang);
  }

  function toggleLang() {
    const next = lang === 'vi' ? 'en' : 'vi';
    store.set('th-lang', next);
    applyLang(next, false);
    toast(ui('langToast'));
  }

  /* ================================================================
   * 3 · Theme (View Transitions circular reveal)
   * ================================================================ */
  const THEME_COLOR = { light: '#F6F2EB', dark: '#0E161C' };
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    const m = $('#themeColor');
    if (m) m.setAttribute('content', THEME_COLOR[t] || THEME_COLOR.light);
  }
  function toggleTheme(origin) {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    store.set('th-theme', next);
    if (reduced || typeof d.startViewTransition !== 'function') { setTheme(next); return; }
    const x = origin ? origin.x : innerWidth / 2;
    const y = origin ? origin.y : innerHeight / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    try {
      const vt = d.startViewTransition(() => setTheme(next));
      vt.ready.then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(.76,0,.24,1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(() => {});
    } catch (e) { setTheme(next); }
  }
  function initTheme() {
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
    const btn = $('#themeBtn');
    if (btn) btn.addEventListener('click', () => {
      const r = btn.getBoundingClientRect();
      toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    });
    const sys = mq('(prefers-color-scheme: dark)');
    const onSys = (e) => { if (!store.get('th-theme')) setTheme(e.matches ? 'dark' : 'light'); };
    if (sys.addEventListener) sys.addEventListener('change', onSys);
    else if (sys.addListener) sys.addListener(onSys);
  }

  /* ================================================================
   * 4 · Motion primitives: reveal + count-up
   * ================================================================ */
  function reveal(el, o = {}) {
    if (el.classList.contains('is-in')) return;
    el.classList.add('is-in');
    if (reduced || typeof el.animate !== 'function') return;
    const x = o.x || 0;
    const y = o.y == null ? 36 : o.y;
    const s = o.scale || 1;
    try {
      el.animate(
        [{ opacity: 0, transform: `translate3d(${x}px, ${y}px, 0) scale(${s})` }, { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }],
        { duration: o.duration || 1000, delay: o.delay || 0, easing: EASE, fill: 'backwards' }
      );
    } catch (e) { /* ignore */ }
  }

  function countUp(el, delay = 0) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const end = parseFloat(el.dataset.count) || 0;
    const dec = parseInt(el.dataset.decimals || '0', 10);
    if (reduced) { el.textContent = fmt(end, dec); return; }
    const dur = 1700;
    let start = 0;
    const step = (now) => {
      if (!start) start = now;
      const t = clamp((now - start) / dur, 0, 1);
      const e = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      el.textContent = fmt(end * e, dec);
      if (t < 1) requestAnimationFrame(step);
    };
    setTimeout(() => requestAnimationFrame(step), delay);
  }

  function initReveal() {
    const els = $$('[data-reveal]');
    if (reduced || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => {
      const small = innerWidth < 961;
      let n = 0;
      entries.filter((en) => en.isIntersecting)
        .sort((a, b) => (a.boundingClientRect.top - b.boundingClientRect.top) || (a.boundingClientRect.left - b.boundingClientRect.left))
        .forEach((en) => {
          const el = en.target;
          io.unobserve(el);
          const dir = el.getAttribute('data-reveal');
          const side = dir === 'left' ? -1 : (dir === 'right' ? 1 : 0);
          reveal(el, { delay: Math.min(n++, 6) * 90, x: side * (small ? 22 : 56), y: side && !small ? 0 : 36 });
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el) => io.observe(el));
  }

  function initCounters() {
    const els = $$('[data-count]');
    if (!reduced) els.forEach((el) => { el.textContent = fmt(0, parseInt(el.dataset.decimals || '0', 10)); });
    const rest = els.filter((el) => !el.closest('.hero'));
    if (!('IntersectionObserver' in window)) { rest.forEach((el) => countUp(el)); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { io.unobserve(en.target); countUp(en.target, 200); }
    }), { threshold: 0.6 });
    rest.forEach((el) => io.observe(el));
  }

  /* ================================================================
   * 5 · Preloader + hero entrance
   * ================================================================ */
  function heroIn() {
    $$('[data-hero]').forEach((el) => {
      const i = parseInt(el.getAttribute('data-hero'), 10) || 0;
      const visual = el.classList.contains('hero__visual');
      reveal(el, { delay: 80 + i * 110, y: visual ? 0 : 30, scale: visual ? 0.92 : 1, duration: visual ? 1400 : 1100 });
    });
    $$('.hero [data-count]').forEach((el) => countUp(el, 900));
  }

  function initLoader() {
    const loader = $('#loader');
    const done = () => {
      root.classList.add('is-loaded');
      store.set('th-seen', '1', true);
      heroIn();
    };
    if (!loader || root.classList.contains('seen') || reduced) {
      if (loader) loader.remove();
      done();
      return;
    }
    const bar = $('#loaderBar');
    const cnt = $('#loaderCount');
    let loaded = d.readyState === 'complete';
    if (!loaded) window.addEventListener('load', () => { loaded = true; }, { once: true });
    const t0 = performance.now();
    const MIN = 1250;
    const MAX = 3800;
    let shown = 0;
    let finished = false;
    const tick = (now) => {
      const el = now - t0;
      const target = (loaded && el >= MIN) || el >= MAX ? 100 : Math.min(92, (el / MIN) * 92);
      shown = Math.min(target, shown + Math.max(0.4, (target - shown) * 0.14));
      if (cnt) cnt.textContent = String(Math.floor(shown));
      if (bar) bar.style.transform = `scaleX(${(shown / 100).toFixed(3)})`;
      if (shown >= 100) {
        if (finished) return;
        finished = true;
        setTimeout(() => {
          loader.classList.add('is-done');
          done();
          setTimeout(() => loader.remove(), 1200);
        }, 180);
        return;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ================================================================
   * 6 · Layers: scroll lock + inert background
   * ================================================================ */
  function lock(reason) { locks.add(reason); d.body.classList.add('is-locked'); }
  function unlock(reason) { locks.delete(reason); if (!locks.size) d.body.classList.remove('is-locked'); }
  function setInert(el, on) { if (!el) return; if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert'); }

  function updateInert() {
    const overlay = !!caseKey || lbOpen || cmdkOpen;
    [mainEl, footer, totop, skip].forEach((el) => setInert(el, overlay || menuOpen));
    setInert(nav, overlay);
    if (mmenu) { setInert(mmenu, !menuOpen || overlay); mmenu.setAttribute('aria-hidden', String(!menuOpen)); }
    if (caseEl) { setInert(caseEl, !caseKey || lbOpen || cmdkOpen); caseEl.setAttribute('aria-hidden', String(!caseKey)); }
    if (lbEl) { setInert(lbEl, !lbOpen); lbEl.setAttribute('aria-hidden', String(!lbOpen)); }
    if (cmdkEl) { setInert(cmdkEl, !cmdkOpen); cmdkEl.setAttribute('aria-hidden', String(!cmdkOpen)); }
  }

  function trap(container, e) {
    const f = $$('a[href], button:not([disabled]), input:not([disabled]), textarea, select, [tabindex]:not([tabindex="-1"])', container)
      .filter((el) => el.getClientRects().length > 0);
    if (!f.length) { e.preventDefault(); return; }
    const first = f[0];
    const last = f[f.length - 1];
    const a = d.activeElement;
    if (e.shiftKey && (a === first || a === container || !container.contains(a))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (a === last || !container.contains(a))) { e.preventDefault(); first.focus(); }
  }

  function focusSafely(el) {
    if (!el || typeof el.focus !== 'function' || !d.contains(el)) return;
    try { el.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }

  /* ================================================================
   * 7 · Navigation: smooth anchors, scroll spy, mobile menu
   * ================================================================ */
  function scrollToTarget(el) {
    const behavior = reduced ? 'auto' : 'smooth';
    if (!el) { window.scrollTo({ top: 0, behavior }); return; }
    el.scrollIntoView({ behavior, block: 'start' });
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    focusSafely(el);
  }

  function moveIndicator() {
    if (!indicator) return;
    const a = spyLinks.find((l) => l.classList.contains('is-active'));
    if (!a || !a.offsetWidth) { indicator.style.opacity = '0'; return; }
    indicator.style.width = a.offsetWidth + 'px';
    indicator.style.transform = `translateX(${a.offsetLeft}px)`;
    indicator.style.opacity = '1';
  }

  let activeId = null;
  function spyFrame() {
    if (!spySections.length) return;
    const line = innerHeight * 0.38;
    let cur = '';
    spySections.forEach((s) => { if (s.getBoundingClientRect().top <= line) cur = s.id; });
    if (innerHeight + window.scrollY >= root.scrollHeight - 4) cur = spySections[spySections.length - 1].id;
    if (cur === activeId) return;
    activeId = cur;
    spyLinks.forEach((a) => {
      const on = a.getAttribute('href') === '#' + cur;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    moveIndicator();
  }

  function navFrame(y) {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', y > 20);
    const dy = y - lastY;
    if (Math.abs(dy) > 6) {
      nav.classList.toggle('is-hidden', dy > 0 && y > 640 && !menuOpen && !nav.contains(d.activeElement));
      lastY = y;
    }
    if (y < 160) nav.classList.remove('is-hidden');
  }

  function setMenu(open) {
    if (!mmenu || !burger) return;
    menuOpen = open;
    mmenu.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', ui(open ? 'menuClose' : 'menuOpen'));
    if (open) { lock('menu'); if (nav) nav.classList.remove('is-hidden'); } else unlock('menu');
    updateInert();
  }

  function initNav() {
    if (burger) burger.addEventListener('click', () => setMenu(!menuOpen));
    if (nav) nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'));
    if (totop) totop.addEventListener('click', () => scrollToTarget(null));
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(() => { moveIndicator(); cacheStickTops(); }).catch(() => {});
  }

  /* ================================================================
   * 8 · Scroll-driven scenes
   * ================================================================ */
  function progressFrame(y) {
    const max = root.scrollHeight - innerHeight;
    const p = max > 0 ? clamp(y / max, 0, 1) : 0;
    if (progress) progress.style.transform = `scaleX(${p.toFixed(4)})`;
    if (ringFg) ringFg.style.strokeDashoffset = (150.8 * (1 - p)).toFixed(2);
    if (totop) totop.classList.toggle('is-show', y > innerHeight * 0.9);
  }

  function processFrame() {
    if (!proc || !procLine || procLine.offsetParent === null) return;
    const r = proc.getBoundingClientRect();
    const p = clamp((innerHeight * 0.8 - r.top) / Math.max(1, r.height * 0.72), 0, 1);
    proc.style.setProperty('--pp', p.toFixed(4));
    const lr = procLine.getBoundingClientRect();
    procSteps.forEach((s) => {
      const n = $('.step__num', s);
      if (!n) return;
      const nr = n.getBoundingClientRect();
      const f = (nr.left + nr.width / 2 - lr.left) / Math.max(1, lr.width);
      s.classList.toggle('is-active', p > 0 && p >= f - 0.002);
    });
  }

  function tlFrame() {
    if (!tl) return;
    const r = tl.getBoundingClientRect();
    const mark = innerHeight * 0.62;
    const top = r.top + 8;
    const h = Math.max(1, r.height - 16);
    tl.style.setProperty('--tp', clamp((mark - top) / h, 0, 1).toFixed(4));
    tlItems.forEach((it) => {
      const dot = $('.tl__dot', it);
      if (!dot) return;
      const dr = dot.getBoundingClientRect();
      it.classList.toggle('is-reached', dr.top + dr.height / 2 <= mark);
    });
  }

  function cacheStickTops() {
    stickTops = cards.map((c) => parseFloat(getComputedStyle(c).top) || 0);
  }

  function stackFrame() {
    if (!cards.length) return;
    if (!stackMQ.matches || reduced) {
      cards.forEach((c) => c.style.removeProperty('--p'));
      return;
    }
    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];
      const next = cards[i + 1];
      if (!next) { c.style.setProperty('--p', '0'); continue; }
      const h = Math.max(1, c.offsetHeight);
      const nTop = next.getBoundingClientRect().top;
      const p = clamp(1 - (nTop - (stickTops[i + 1] || 0)) / h, 0, 1);
      c.style.setProperty('--p', p.toFixed(3));
    }
  }

  let ticking = false;
  function frame() {
    ticking = false;
    const y = window.scrollY || 0;
    safe('nav-frame', () => navFrame(y));
    safe('progress-frame', () => progressFrame(y));
    safe('spy-frame', spyFrame);
    safe('process-frame', processFrame);
    safe('tl-frame', tlFrame);
    safe('stack-frame', stackFrame);
  }
  function requestFrame() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }

  function initScroll() {
    cacheStickTops();
    window.addEventListener('scroll', requestFrame, { passive: true });
    let rT = 0;
    window.addEventListener('resize', () => {
      clearTimeout(rT);
      rT = setTimeout(() => {
        cacheStickTops();
        moveIndicator();
        if (menuOpen && innerWidth > 1100) setMenu(false);
        requestFrame();
      }, 120);
    });
    frame();
  }

  /* ================================================================
   * 9 · Pointer niceties: cursor, magnetic, spotlight, parallax
   * ================================================================ */
  const cursorEl = $('.cursor');
  function resetCursor() { if (cursorEl) cursorEl.classList.remove('is-label', 'is-hover'); }

  function initCursor() {
    if (!finePointer || reduced || !cursorEl) return;
    const ring = $('.cursor__ring', cursorEl);
    const dot = $('.cursor__dot', cursorEl);
    const label = $('.cursor__label', cursorEl);
    if (!ring || !dot || !label) return;
    root.classList.add('has-cursor');
    cursorEl.classList.add('is-hidden');
    let mx = -100, my = -100, rx = -100, ry = -100, raf = 0, shown = false;
    const loop = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      raf = (Math.abs(mx - rx) > 0.15 || Math.abs(my - ry) > 0.15) ? requestAnimationFrame(loop) : 0;
    };
    d.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      if (!shown) { shown = true; rx = mx; ry = my; cursorEl.classList.remove('is-hidden'); }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    d.addEventListener('mouseout', (e) => { if (!e.relatedTarget) { shown = false; cursorEl.classList.add('is-hidden'); } });
    d.addEventListener('mouseover', (e) => {
      const t = e.target instanceof Element ? e.target : null;
      if (!t) return;
      const lab = t.closest('[data-cursor]');
      if (lab && CURSOR[lab.getAttribute('data-cursor')]) {
        label.textContent = CURSOR[lab.getAttribute('data-cursor')][lang];
        cursorEl.classList.add('is-label');
        cursorEl.classList.remove('is-hover');
        return;
      }
      cursorEl.classList.remove('is-label');
      cursorEl.classList.toggle('is-hover', !!t.closest('a, button, [role="button"], label, .chips li'));
    });
  }

  function initMagnetic() {
    if (!finePointer || reduced) return;
    $$('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
        el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      });
      el.addEventListener('pointerleave', () => { el.style.translate = ''; });
    });
  }

  function initSpotlight() {
    $$('[data-spotlight]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
        el.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
      });
    });
  }

  function initParallax() {
    if (!finePointer || reduced) return;
    const hero = $('.hero');
    if (!hero) return;
    const layers = $$('[data-depth]', hero);
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const step = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      layers.forEach((el) => {
        const k = parseFloat(el.getAttribute('data-depth')) || 0;
        el.style.translate = `${(cx * k).toFixed(2)}px ${(cy * k).toFixed(2)}px`;
      });
      raf = (Math.abs(tx - cx) > 0.0008 || Math.abs(ty - cy) > 0.0008) ? requestAnimationFrame(step) : 0;
    };
    hero.addEventListener('pointermove', (e) => {
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(step);
    });
    hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(step); });
  }

  /* ================================================================
   * 10 · Case study overlay (deep links: #case-<key>)
   * ================================================================ */
  function kpiHTML(k) {
    if (k.num != null) {
      const dec = k.dec || 0;
      const unit = k.unit ? `<small>${esc(txt(k.unit))}</small>` : '';
      return `<div class="ckpi"><b><span data-count="${k.num}" data-decimals="${dec}">${fmt(k.num, dec)}</span>${unit}</b><span class="ckpi__label">${esc(txt(k.label))}</span></div>`;
    }
    return `<div class="ckpi"><b class="is-text">${esc(txt(k.text))}</b><span class="ckpi__label">${esc(txt(k.label))}</span></div>`;
  }

  function renderCase(animate) {
    const c = CASES[caseKey];
    if (!c || !caseContent) return;
    const i = ORDER.indexOf(caseKey);
    const n = ORDER.length;
    const next = ORDER[(i + 1) % n];
    if (caseCrumb) caseCrumb.innerHTML = `Case study <b>${pad2(i + 1)} / ${pad2(n)}</b>`;
    const check = '<svg class="i"><use href="#i-check"/></svg>';
    const gallery = c.gallery.map((g, gi) => {
      const cap = txt(g.cap);
      return `<button type="button" style="--ar:${(g.w / g.h).toFixed(3)}" data-gi="${gi}" data-cursor="zoom" aria-label="${esc(ui('cZoom') + ': ' + cap)}">`
        + `<img src="${g.src}" width="${g.w}" height="${g.h}" alt="${esc(cap)}" loading="lazy" decoding="async"><span class="cap">${esc(cap)}</span></button>`;
    }).join('');
    caseContent.innerHTML = `
      <div class="case__inner">
        <div class="case__tags"><span class="pill pill--teal">Case study ${pad2(i + 1)}</span><span class="pill">${esc(txt(c.cat))}</span></div>
        <h2 class="case__title" id="caseTitle">${esc(txt(c.title))}</h2>
        <p class="case__lead">${esc(txt(c.lead))}</p>
        <div class="case__meta">
          <div><small>${ui('cRole')}</small><b>${esc(txt(c.role))}</b></div>
          <div><small>${ui('cTime')}</small><b>${esc(c.time)}</b></div>
          <div><small>${ui('cPlatform')}</small><b>${esc(txt(c.platform))}</b></div>
        </div>
        <div class="case__kpis">${c.kpis.map(kpiHTML).join('')}</div>
        <div class="case__body">
          <div>
            <div class="case__block"><h3>${ui('cContext')}</h3><p>${esc(txt(c.context))}</p></div>
            <div class="case__result"><h3>${ui(c.resultKey || 'cResult')}</h3><p>${txt(c.result)}</p></div>
          </div>
          <div class="case__block"><h3>${ui('cDid')}</h3><ul class="case__list">${c.did.map((x) => `<li>${check}<span>${txt(x)}</span></li>`).join('')}</ul></div>
        </div>
        <div class="case__gal">
          <h3>${ui('cGallery')} <small>${c.gallery.length}</small></h3>
          <div class="case__gallery">${gallery}</div>
        </div>
        <button class="case__next" type="button" data-case-go="${next}">
          <span><small>${ui('cNext')}</small><strong>${esc(txt(CASES[next].title))}</strong></span>
          <span class="circle"><svg class="i"><use href="#i-arrow"/></svg></span>
        </button>
      </div>`;
    const counters = $$('[data-count]', caseContent);
    if (animate && !reduced) {
      counters.forEach((el) => { el.textContent = fmt(0, parseInt(el.dataset.decimals || '0', 10)); countUp(el, 480); });
      $$('.case__inner > *', caseContent).forEach((el, k) => {
        try {
          el.animate([{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }],
            { duration: 850, delay: 140 + k * 70, easing: EASE, fill: 'backwards' });
        } catch (e) { /* ignore */ }
      });
    } else {
      counters.forEach((el) => { el.dataset.done = '1'; });
    }
  }

  function openCase(key, opts = {}) {
    if (!CASES[key] || !caseEl || !casePanel) return;
    const push = opts.push !== false;
    const wasOpen = !!caseKey;
    if (lbOpen) closeLb(true);
    if (cmdkOpen) closeCmdk(true);
    if (menuOpen) setMenu(false);
    caseKey = key;
    renderCase(true);
    casePanel.scrollTop = 0;
    if (!wasOpen) {
      caseReturn = opts.opener || d.activeElement;
      caseEl.classList.add('is-open');
      lock('case');
      updateInert();
      requestAnimationFrame(() => focusSafely(casePanel));
      resetCursor();
    }
    if (push) {
      const st = history.state || {};
      try {
        if (wasOpen) history.replaceState({ case: key, pushed: !!st.pushed }, '', '#case-' + key);
        else history.pushState({ case: key, pushed: true }, '', '#case-' + key);
      } catch (e) { /* file:// or sandbox */ }
    }
  }

  function closeCase(opts = {}) {
    if (!caseKey) return;
    if (!opts.fromPop) {
      const st = history.state;
      if (st && st.pushed && st.case) { history.back(); return; }
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
    }
    caseKey = null;
    caseEl.classList.remove('is-open');
    unlock('case');
    updateInert();
    resetCursor();
    focusSafely(caseReturn);
    caseReturn = null;
  }

  function stepCase(dir) {
    if (!caseKey) return;
    const i = ORDER.indexOf(caseKey);
    openCase(ORDER[(i + dir + ORDER.length) % ORDER.length]);
  }

  function initCase() {
    if (!caseEl) return;
    const prev = $('#casePrev');
    const next = $('#caseNext');
    if (prev) prev.addEventListener('click', () => stepCase(-1));
    if (next) next.addEventListener('click', () => stepCase(1));
    if (caseContent) caseContent.addEventListener('click', (e) => {
      const t = e.target instanceof Element ? e.target : null;
      if (!t) return;
      const g = t.closest('[data-gi]');
      if (g && caseKey) {
        const c = CASES[caseKey];
        openLb(c.gallery.map((x) => ({ src: x.src, cap: x.cap })), parseInt(g.getAttribute('data-gi'), 10) || 0, g);
        return;
      }
      const go = t.closest('[data-case-go]');
      if (go) openCase(go.getAttribute('data-case-go'));
    });
    window.addEventListener('popstate', () => {
      const m = /^#case-([\w-]+)$/.exec(location.hash);
      if (m && CASES[m[1]]) openCase(m[1], { push: false });
      else if (caseKey) closeCase({ fromPop: true });
    });
    const m = /^#case-([\w-]+)$/.exec(location.hash);
    if (m && CASES[m[1]]) {
      try { history.replaceState({ case: m[1], pushed: false }, '', location.href); } catch (e) { /* ignore */ }
      openCase(m[1], { push: false });
    }
  }

  /* ================================================================
   * 11 · Lightbox
   * ================================================================ */
  function renderLbCaption() {
    const it = lbItems[lbIdx];
    if (!it) return;
    const cap = txt(it.cap);
    lbImg.alt = cap;
    lbCap.textContent = cap;
    lbCount.textContent = lbItems.length > 1 ? `${lbIdx + 1} / ${lbItems.length}` : '';
  }

  function renderLb(dir) {
    const it = lbItems[lbIdx];
    if (!it) return;
    lbStage.classList.remove('is-zoom');
    lbImg.style.transformOrigin = '';
    lbImg.src = it.src;
    renderLbCaption();
    if (!reduced && typeof lbImg.animate === 'function') {
      const from = dir ? { opacity: 0, transform: `translateX(${dir * 48}px)` } : { opacity: 0, transform: 'scale(.94)' };
      try { lbImg.animate([from, { opacity: 1, transform: 'none' }], { duration: dir ? 450 : 520, easing: EASE }); } catch (e) { /* ignore */ }
    }
    if (lbItems.length > 1) {
      [lbIdx + 1, lbIdx - 1].forEach((j) => { const im = new Image(); im.src = lbItems[(j + lbItems.length) % lbItems.length].src; });
    }
  }

  function openLb(items, idx, opener) {
    if (!lbEl || !items.length) return;
    if (cmdkOpen) closeCmdk(true);
    lbItems = items;
    lbIdx = clamp(idx, 0, items.length - 1);
    lbReturn = opener || d.activeElement;
    lbOpen = true;
    lbEl.classList.toggle('is-single', items.length < 2);
    renderLb(0);
    lbEl.classList.add('is-open');
    lock('lb');
    updateInert();
    resetCursor();
    requestAnimationFrame(() => focusSafely($('.lb__close', lbEl)));
  }

  function closeLb(silent) {
    if (!lbOpen) return;
    lbOpen = false;
    lbEl.classList.remove('is-open');
    lbStage.classList.remove('is-zoom');
    unlock('lb');
    updateInert();
    if (!silent) focusSafely(lbReturn);
    lbReturn = null;
  }

  function stepLb(dir) {
    if (lbItems.length < 2) return;
    lbIdx = (lbIdx + dir + lbItems.length) % lbItems.length;
    renderLb(dir);
  }

  function initLightbox() {
    if (!lbEl) return;
    const prev = $('#lbPrev');
    const next = $('#lbNext');
    if (prev) prev.addEventListener('click', () => stepLb(-1));
    if (next) next.addEventListener('click', () => stepLb(1));
    const setOrigin = (e) => {
      const r = lbStage.getBoundingClientRect();
      const x = clamp(((e.clientX - r.left) / r.width) * 100, 0, 100);
      const y = clamp(((e.clientY - r.top) / r.height) * 100, 0, 100);
      lbImg.style.transformOrigin = `${x.toFixed(1)}% ${y.toFixed(1)}%`;
    };
    lbStage.addEventListener('click', (e) => {
      if (!lbStage.classList.contains('is-zoom')) setOrigin(e);
      lbStage.classList.toggle('is-zoom');
    });
    lbStage.addEventListener('mousemove', (e) => { if (lbStage.classList.contains('is-zoom')) setOrigin(e); });
    lbEl.addEventListener('click', (e) => {
      if (e.target === lbEl || (e.target instanceof Element && e.target.classList.contains('lb__fig'))) closeLb();
    });
    let sx = 0, sy = 0;
    lbEl.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    lbEl.addEventListener('touchend', (e) => {
      if (lbStage.classList.contains('is-zoom')) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) stepLb(dx < 0 ? 1 : -1);
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) closeLb();
    }, { passive: true });
  }

  /* ================================================================
   * 12 · Command palette (Ctrl/⌘ + K, or "/")
   * ================================================================ */
  function downloadCv() {
    const a = d.createElement('a');
    a.href = CV_URL;
    a.setAttribute('download', '');
    d.body.appendChild(a);
    a.click();
    a.remove();
  }

  function cmdDefs() {
    const items = [];
    [['about', 'nav.about', '01'], ['process', 'nav.process', '02'], ['skills', 'nav.skills', '03'],
      ['work', 'nav.work', '04'], ['journey', 'nav.journey', '05'], ['contact', 'nav.contact', '06']]
      .forEach(([id, key, no]) => items.push({
        g: 'go', icon: 'hash', label: plain(tr(key)), hint: no,
        kw: `${plain(VI[key] || '')} ${plain(EN[key] || '')} ${id}`,
        run: () => scrollToTarget(d.getElementById(id))
      }));
    items.push({ g: 'go', icon: 'arrow-up', label: ui('kTop'), hint: 'Home', kw: 'top home dau trang len', run: () => scrollToTarget(null) });
    ORDER.forEach((k) => {
      const c = CASES[k];
      items.push({
        g: 'proj', icon: 'briefcase', label: txt(c.title), hint: c.time,
        kw: `${c.title.vi} ${c.title.en} ${typeof c.cat === 'object' ? c.cat.vi + ' ' + c.cat.en : c.cat} ${c.platform && c.platform.vi ? c.platform.vi : c.platform} case study du an project`,
        run: () => openCase(k)
      });
    });
    const dark = root.getAttribute('data-theme') === 'dark';
    items.push(
      { g: 'act', icon: 'download', label: ui('kCv'), hint: 'PDF', kw: 'cv resume tai download ho so', run: downloadCv },
      { g: 'act', icon: 'file', label: ui('kPdf'), hint: 'PDF', kw: 'portfolio pdf xem open', run: () => window.open(PDF_URL, '_blank', 'noopener') },
      { g: 'act', icon: 'contrast', label: ui(dark ? 'kLight' : 'kDark'), hint: '', kw: 'theme dark light giao dien sang toi mode', run: () => toggleTheme() },
      { g: 'act', icon: 'globe', label: ui('kLang'), hint: lang === 'vi' ? 'EN' : 'VI', kw: 'language ngon ngu english tieng viet', run: toggleLang },
      { g: 'act', icon: 'mail', label: ui('kMail'), hint: EMAIL, kw: 'email mail gui lien he contact', run: () => { window.location.href = 'mailto:' + EMAIL; } },
      { g: 'act', icon: 'copy', label: ui('kCopyMail'), hint: '', kw: 'copy email sao chep', run: () => copyAndToast(EMAIL) },
      { g: 'act', icon: 'phone', label: ui('kCopyPhone'), hint: '070 7398 857', kw: 'phone zalo dien thoai so sao chep copy', run: () => copyAndToast(PHONE) },
      { g: 'act', icon: 'user-plus', label: ui('kVcard'), hint: '.vcf', kw: 'vcard contact danh ba luu save', run: downloadVcard },
      { g: 'act', icon: 'share', label: ui('kShare'), hint: '', kw: 'share chia se link lien ket', run: sharePage }
    );
    return items;
  }

  function renderCmdk() {
    if (!cmdkList || !cmdkInput) return;
    const raw = cmdkInput.value.trim();
    const words = norm(raw).split(/\s+/).filter(Boolean);
    const all = cmdDefs();
    cmdkItems = words.length ? all.filter((it) => {
      const hay = norm(`${it.label} ${it.kw} ${it.hint || ''}`);
      return words.every((w) => hay.includes(w));
    }) : all;
    if (cmdkActive >= cmdkItems.length) cmdkActive = 0;
    if (!cmdkItems.length) {
      cmdkList.innerHTML = `<p class="cmdk__empty">${esc(ui('kEmpty').replace('{q}', raw))}</p>`;
      cmdkInput.removeAttribute('aria-activedescendant');
      return;
    }
    let html = '';
    let lastG = '';
    cmdkItems.forEach((it, i) => {
      if (it.g !== lastG) { html += `<p class="cmdk__group" role="presentation">${esc(ui('kg_' + it.g))}</p>`; lastG = it.g; }
      const on = i === cmdkActive;
      html += `<button type="button" class="cmdk__item${on ? ' is-active' : ''}" role="option" id="cmdk-${i}" aria-selected="${on}" data-i="${i}" tabindex="-1">`
        + `<svg class="i"><use href="#i-${it.icon}"/></svg><span>${esc(it.label)}</span>${it.hint ? `<small>${esc(it.hint)}</small>` : ''}</button>`;
    });
    cmdkList.innerHTML = html;
    cmdkInput.setAttribute('aria-activedescendant', 'cmdk-' + cmdkActive);
  }

  function setActive(i, fromMouse) {
    if (!cmdkItems.length) return;
    cmdkActive = (i + cmdkItems.length) % cmdkItems.length;
    $$('.cmdk__item', cmdkList).forEach((b) => {
      const on = parseInt(b.getAttribute('data-i'), 10) === cmdkActive;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
      if (on && !fromMouse) b.scrollIntoView({ block: 'nearest' });
    });
    cmdkInput.setAttribute('aria-activedescendant', 'cmdk-' + cmdkActive);
  }

  function openCmdk() {
    if (cmdkOpen || !cmdkEl) return;
    if (lbOpen) closeLb(true);
    cmdkOpen = true;
    cmdkReturn = d.activeElement;
    cmdkInput.value = '';
    cmdkActive = 0;
    renderCmdk();
    cmdkEl.classList.add('is-open');
    lock('cmdk');
    updateInert();
    requestAnimationFrame(() => focusSafely(cmdkInput));
  }

  function closeCmdk(noFocus) {
    if (!cmdkOpen) return;
    cmdkOpen = false;
    cmdkEl.classList.remove('is-open');
    unlock('cmdk');
    updateInert();
    if (!noFocus) focusSafely(cmdkReturn);
  }

  function runCmd(i) {
    const it = cmdkItems[i];
    if (!it) return;
    closeCmdk(it.g !== 'act');
    if (menuOpen) setMenu(false);
    if (it.g === 'go' && caseKey) closeCase();
    setTimeout(() => safe('cmd-run', it.run), 40);
  }

  function initCmdk() {
    if (!cmdkEl || !cmdkInput || !cmdkList) return;
    const btn = $('#cmdBtn');
    if (btn) btn.addEventListener('click', openCmdk);
    cmdkInput.addEventListener('input', () => { cmdkActive = 0; renderCmdk(); });
    cmdkInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(cmdkActive + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(cmdkActive - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); runCmd(cmdkActive); }
      else if (e.key === 'Tab') { e.preventDefault(); setActive(cmdkActive + (e.shiftKey ? -1 : 1)); }
    });
    cmdkList.addEventListener('mousemove', (e) => {
      const b = e.target instanceof Element ? e.target.closest('.cmdk__item') : null;
      if (!b) return;
      const i = parseInt(b.getAttribute('data-i'), 10);
      if (i !== cmdkActive) setActive(i, true);
    });
    cmdkList.addEventListener('click', (e) => {
      const b = e.target instanceof Element ? e.target.closest('.cmdk__item') : null;
      if (b) runCmd(parseInt(b.getAttribute('data-i'), 10));
    });
  }

  /* ================================================================
   * 13 · Contact: copy, vCard, share, form, clock, toast
   * ================================================================ */
  function toast(msg) {
    const el = $('#toast');
    const m = $('#toastMsg');
    if (!el || !m) return;
    m.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
  }

  async function copyText(v) {
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(v); return true; }
    } catch (e) { /* fall back below */ }
    try {
      const ta = d.createElement('textarea');
      ta.value = v;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
      d.body.appendChild(ta);
      ta.select();
      const ok = d.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }

  function copyAndToast(v) { copyText(v).then((ok) => toast(ok ? ui('copied').replace('{v}', v) : ui('copyFail'))); }

  function downloadVcard() {
    const v = [
      'BEGIN:VCARD', 'VERSION:3.0',
      'N:Từ;Trọng Huy;;;', 'FN:Từ Trọng Huy', 'TITLE:Marketing Executive',
      'TEL;TYPE=CELL:+84707398857', 'EMAIL;TYPE=INTERNET:' + EMAIL,
      'ADR;TYPE=HOME:;;Tam Bình;TP. Hồ Chí Minh;;;Việt Nam',
      'URL:https://tutronghuy.github.io/', 'END:VCARD'
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([v], { type: 'text/vcard;charset=utf-8' }));
    const a = d.createElement('a');
    a.href = url;
    a.download = 'Tu-Trong-Huy.vcf';
    d.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    toast(ui('vcard'));
  }

  function sharePage() {
    const url = location.href.split('#')[0];
    if (navigator.share) { navigator.share({ title: d.title, text: ui('shareText'), url }).catch(() => {}); return; }
    copyText(url).then((ok) => toast(ok ? ui('linkCopied') : ui('copyFail')));
  }

  function initForm() {
    const form = $('#cform');
    if (!form) return;
    const fName = $('#fName');
    const fEmail = $('#fEmail');
    const fMsg = $('#fMsg');
    const fCount = $('#fCount');
    const again = $('#cformAgain');
    const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
    const rules = [
      [fName, () => fName.value.trim().length >= 2],
      [fEmail, () => emailOk(fEmail.value)],
      [fMsg, () => fMsg.value.trim().length >= 10]
    ];
    const check = (field, test) => {
      const ok = test();
      const wrap = field.closest('.field');
      if (wrap) wrap.classList.toggle('is-error', !ok);
      field.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    const updateCount = () => { if (fCount) fCount.textContent = `${fMsg.value.length} / 1000`; };
    fMsg.addEventListener('input', updateCount);
    rules.forEach(([field, test]) => field.addEventListener('input', () => {
      const wrap = field.closest('.field');
      if (wrap && wrap.classList.contains('is-error')) check(field, test);
    }));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const results = rules.map(([field, test]) => check(field, test));
      if (results.includes(false)) {
        const bad = $('.field.is-error input, .field.is-error textarea', form);
        if (bad) bad.focus();
        if (!reduced && form.animate) {
          form.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(0)' }], { duration: 420, easing: 'ease-out' });
        }
        return;
      }
      const topic = $('input[name="topic"]:checked', form);
      const topicLabel = topic && topic.nextElementSibling ? topic.nextElementSibling.textContent.trim() : '';
      const name = fName.value.trim();
      const subject = `[Portfolio] ${topicLabel ? topicLabel + ' – ' : ''}${name}`;
      const body = `${fMsg.value.trim()}\n\n—\n${name}\n${fEmail.value.trim()}`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      form.classList.add('is-sent');
      setTimeout(() => focusSafely(again), 450);
    });
    if (again) again.addEventListener('click', () => {
      form.reset();
      updateCount();
      rules.forEach(([field]) => { const w = field.closest('.field'); if (w) w.classList.remove('is-error'); field.removeAttribute('aria-invalid'); });
      form.classList.remove('is-sent');
      focusSafely(fName);
    });
  }

  function initClock() {
    const els = $$('[data-clock]');
    if (!els.length) return;
    let f = null;
    try {
      f = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Ho_Chi_Minh' });
    } catch (e) { f = null; }
    const tick = () => {
      let s;
      if (f) s = f.format(new Date());
      else { const n = new Date(Date.now() + 7 * 3600e3); s = [n.getUTCHours(), n.getUTCMinutes(), n.getUTCSeconds()].map(pad2).join(':'); }
      els.forEach((el) => { el.textContent = s; });
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ================================================================
   * 14 · Global events
   * ================================================================ */
  function onDocClick(e) {
    const t = e.target instanceof Element ? e.target : null;
    if (!t) return;
    const a = t.closest('a[href^="#"]');
    if (a) {
      const href = a.getAttribute('href');
      if (href.length > 1) {
        const target = href === '#top' ? null : d.getElementById(href.slice(1));
        if (href === '#top' || target) {
          e.preventDefault();
          if (menuOpen) setMenu(false);
          scrollToTarget(target);
        }
      }
      return;
    }
    const caseT = t.closest('[data-case]');
    if (caseT && !caseT.closest('#case')) {
      e.preventDefault();
      const card = caseT.closest('.pcard');
      const opener = caseT.classList.contains('pcard__media') && card ? $('.pcard__cta .btn', card) : caseT;
      openCase(caseT.getAttribute('data-case'), { opener });
      return;
    }
    if (t.closest('[data-case-close]')) { closeCase(); return; }
    const lbT = t.closest('[data-lb]');
    if (lbT) {
      const group = $$(`[data-lb="${lbT.getAttribute('data-lb')}"]`);
      openLb(group.map((b) => ({ src: b.getAttribute('data-src'), cap: b.getAttribute('data-cap') || '' })), group.indexOf(lbT), lbT);
      return;
    }
    if (t.closest('[data-lb-close]')) { closeLb(); return; }
    if (t.closest('[data-cmdk-close]')) { closeCmdk(); return; }
    const cp = t.closest('[data-copy]');
    if (cp) { copyAndToast(cp.getAttribute('data-copy')); return; }
    if (t.closest('[data-vcard]')) downloadVcard();
  }

  function onKey(e) {
    const k = e.key;
    if ((e.ctrlKey || e.metaKey) && !e.altKey && (k === 'k' || k === 'K')) {
      e.preventDefault();
      if (cmdkOpen) closeCmdk(); else openCmdk();
      return;
    }
    if (k === 'Escape') {
      if (lbOpen) { e.preventDefault(); closeLb(); return; }
      if (cmdkOpen) { e.preventDefault(); closeCmdk(); return; }
      if (caseKey) { e.preventDefault(); closeCase(); return; }
      if (menuOpen) { e.preventDefault(); setMenu(false); focusSafely(burger); }
      return;
    }
    if (cmdkOpen) return;
    if (lbOpen) {
      if (k === 'ArrowLeft') { e.preventDefault(); stepLb(-1); }
      else if (k === 'ArrowRight') { e.preventDefault(); stepLb(1); }
      else if (k === 'Tab') trap(lbEl, e);
      return;
    }
    if (caseKey) {
      if (k === 'Tab') { trap(casePanel, e); return; }
      if (!isTyping(e.target) && !e.altKey && !e.ctrlKey && !e.metaKey) {
        if (k === 'ArrowLeft') stepCase(-1);
        else if (k === 'ArrowRight') stepCase(1);
      }
      return;
    }
    if (k === '/' && !isTyping(e.target) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      openCmdk();
    }
  }

  /* ================================================================
   * 15 · Boot
   * ================================================================ */
  safe('i18n', initI18n);
  safe('theme', initTheme);
  safe('counters', initCounters);
  safe('reveal', initReveal);
  safe('loader', initLoader);
  safe('nav', initNav);
  safe('scroll', initScroll);
  safe('cursor', initCursor);
  safe('magnetic', initMagnetic);
  safe('spotlight', initSpotlight);
  safe('parallax', initParallax);
  safe('lightbox', initLightbox);
  safe('cmdk', initCmdk);
  safe('form', initForm);
  safe('clock', initClock);
  safe('year', () => { const y = $('#year'); if (y) y.textContent = String(new Date().getFullYear()); });
  d.addEventListener('click', onDocClick);
  d.addEventListener('keydown', onKey);
  safe('case', initCase);

  // Never leave content invisible if something above failed.
  if (failed.length) {
    $$('[data-reveal], [data-hero]').forEach((el) => el.classList.add('is-in'));
    root.classList.add('is-loaded');
    const loader = $('#loader');
    if (loader) loader.remove();
  }
})();
