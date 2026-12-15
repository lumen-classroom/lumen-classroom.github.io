(function () {
  'use strict';

  var reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduceMotion = reduceQuery.matches;
  var mobileHeroQuery = window.matchMedia('(max-width: 820px), (hover: none) and (pointer: coarse)');
  var isMobileHero = mobileHeroQuery.matches;
  /* Same gate as the CSS @supports (animation-timeline: view()) block. */
  var scrollDrivenHero = !!(window.CSS && window.CSS.supports && window.CSS.supports('animation-timeline', 'view()'));
  var params = new URLSearchParams(window.location.search);
  var isCapture = params.get('capture') === '1';
  if (isCapture) document.documentElement.classList.add('capture-mode');

  var isDownloadPage = document.body.classList.contains('page-download');
  var is404Page = document.body.classList.contains('page-404');

  console.log(
    '%c你在看源码？Lumen 也在听。%c\nReading the source? Lumen is listening too.%c\nhttps://github.com/lumen-class/lumen-releases',
    'color:#1D1D1F;font-size:16px;font-weight:600;line-height:1.6;',
    'color:#1D1D1F;font-size:13px;line-height:1.6;',
    'color:#1D1D1F;font-size:13px;'
  );

  var dict = {
    zh: {
      'meta.titleHome': 'Lumen：听懂每一堂外语课',
      'meta.descHome': 'Lumen 是免费的本机离线课堂助手：上外语课时实时出英文原文字幕和中文翻译，下课后自动生成报告，还能问 Glow。支持 Apple Silicon Mac 和 Windows。录音只在本机处理。',
      'meta.ogTitleHome': 'Lumen：听懂每一堂外语课。',
      'meta.ogDescHome': '实时英文字幕、中文翻译、课后报告和 Glow，全部在你的电脑上完成。支持 Apple Silicon Mac 和 Windows。',
      'meta.titleDownload': '下载 Lumen：Mac 与 Windows',
      'meta.descDownload': '免费下载 Lumen。Mac 版支持 Apple Silicon，Windows 版支持 Windows 10 或 11。下载后直接开始上课。',
      'meta.ogTitleDownload': '下载 Lumen',
      'meta.ogDescDownload': '免费。下载后直接开始上课。Mac 版支持 Apple Silicon，Windows 版支持 Windows 10 或 11。',
      'meta.title404': '这一页老师没讲。 | Lumen',
      'meta.desc404': '这一页不在课程里。回到 Lumen 首页，继续听下一堂课。',
      'meta.ogTitle404': '这一页老师没讲。 | Lumen',
      'meta.ogDesc404': '这一页不在课程里。回到 Lumen 首页。',

      'a11y.skip': '跳到主要内容',
      'a11y.home': 'Lumen 首页',
      'a11y.nav': '主导航',
      'a11y.navMobile': '移动导航',
      'a11y.lang': '切换语言',
      'a11y.langToEn': '中 / EN，切换到英文',
      'a11y.langToZh': '中 / EN，切换到中文',
      'a11y.menuOpen': '打开菜单',
      'a11y.menuClose': '关闭菜单',
      'a11y.hero': 'Lumen',
      'a11y.window': 'Lumen 课堂界面演示',
      'a11y.liveDemo': '实时字幕演示',
      'a11y.formula': '口述公式转换为 f(x+h) 减 f(x) 再除以 h',
      'a11y.offlineDemo': '离线运行演示',
      'a11y.reportDemo': '课后报告示例',

      'nav.features': '功能',
      'nav.privacy': '隐私',
      'nav.faq': '常见问题',
      'nav.download': '下载',

      'hero.tagline': '听懂每一堂外语课。',

      'app.local': '本机',
      'app.home': '主页',
      'app.all': '全部课程',
      'app.tutor': 'Glow',
      'app.recent': '最近课堂',
      'app.courseShort': '微积分',
      'app.today': '今天',
      'app.settings': '设置',
      'app.feedback': '反馈',
      'app.course': '微积分',
      'app.live': '正在上课',
      'app.pause': '暂停',
      'app.end': '结束课堂',
      'app.status': '正在接收声音',
      'app.localEngine': '本机识别',
      'app.captions': '课堂字幕',
      'app.emptyTitle': '正在听老师说话',
      'app.empty': '字幕会在开口后出现。',
      'app.bottom': '录音只留在本机',
      'app.ask': '问 Glow',

      'live.title': '老师说一句，屏幕出一句。',
      'live.sub': '英文原文逐词出现，中文翻译紧跟在下面。',
      'live.label': '课堂字幕',
      'live.foot': '字幕在本机生成，录音只留在电脑里',

      'stem.title': '术语和公式，一个不错。',
      'stem.sub': '口述的数学和专业术语，按原意准确翻译。',

      'privacy.title': '录音不出电脑。',
      'privacy.sub': '录音、字幕和报告都在本机处理和保存，不联网也能上课。',
      'privacy.screenFoot': '正在接收声音 · 本机识别',

      'report.srTitle': '课后报告',
      'report.cardTitle': '第 12 讲 · 拉普拉斯变换',
      'report.cardMeta': '今天 10:05，52 分钟',
      'report.state': '已整理',
      'report.points': '要点',
      'report.p1': '拉普拉斯变换把微分方程变成代数方程。',
      'report.p2': '零初始状态下，传递函数 Y(s)/X(s) 直接由方程系数读出。',
      'report.p3': '极点位置决定系统是否稳定。',
      'report.glossary': '术语表',
      'report.g1': '传递函数',
      'report.g2': '特征值',
      'report.g3': '瞬态响应',
      'report.review': '待复习',
      'report.r1': '部分分式展开的系数计算。',
      'report.r2': '初值定理与终值定理的适用条件。',

      'note1.title': '课后报告',
      'note1.body': '下课自动整理要点、术语和待复习内容。',
      'note2.title': 'Glow',
      'note2.body': 'Glow：针对这堂课的字幕、报告或讲义回答你的问题。',
      'note3.title': '免费',
      'note3.body': 'Mac 和 Windows 都能用。',

      'faq.title': '常见问题',
      'faq.q1': '免费吗？',
      'faq.a1': '目前是免费测试版，下载后即可使用全部核心功能。',
      'faq.q2': '要联网吗？',
      'faq.a2': '不需要。识别、翻译和报告都在你的电脑上完成。',
      'faq.q3': '哪些电脑能用？',
      'faq.a3': 'Mac 需要 Apple Silicon 芯片；Windows 需要 Windows 10 或 11，普通或旧笔记本只靠 CPU 就能用，不需要独立显卡。',
      'faq.q4': '录音会上传吗？',
      'faq.a4': '不会。录音、字幕和翻译都在你自己的电脑上完成，录音不会离开电脑。',

      'closing.title': '现在就听懂下一堂课。',
      'closing.cta': '免费下载',

      'egg.cancelH': '约去 h',
      'egg.dismissedEn': 'Class dismissed.',
      'egg.dismissedZh': '下课。',
      'notFound.title': '这一页老师没讲。',
      'notFound.inaudible': '[inaudible]',
      'notFound.cta': '回到首页',

      'footer.note': '* 目前支持英文课，其他语言将在后续推出。',

      'download.title': '下载 Lumen',
      'download.sub': '免费。下载后直接开始上课。',
      'download.mac': '下载 Mac 版',
      'download.macReq': '需要 Apple Silicon（M1 及以上）',
      'download.win': '下载 Windows 版',
      'download.winReq': 'Windows 10 或 11'
    },

    en: {
      'meta.titleHome': 'Lumen: Understand every lecture',
      'meta.descHome': 'Lumen is a free, on-device classroom companion. Live English captions and Chinese translation during class, a report when it ends, and Glow for anything you missed. For Apple Silicon Mac and Windows.',
      'meta.ogTitleHome': 'Lumen: Understand every lecture in a foreign language.',
      'meta.ogDescHome': 'Live English captions, Chinese translation, post-class reports and Glow, all on your own computer. For Apple Silicon Mac and Windows.',
      'meta.titleDownload': 'Download Lumen: Mac and Windows',
      'meta.descDownload': 'Download Lumen free. Mac requires Apple Silicon; Windows 10 or 11. Start your next class right away.',
      'meta.ogTitleDownload': 'Download Lumen',
      'meta.ogDescDownload': 'Free. Download and start your next class. Mac requires Apple Silicon; Windows 10 or 11.',
      'meta.title404': "This page wasn't covered in class. | Lumen",
      'meta.desc404': 'This page is not part of the lecture. Back to the Lumen home page.',
      'meta.ogTitle404': "This page wasn't covered in class. | Lumen",
      'meta.ogDesc404': 'This page is not part of the lecture. Back to the Lumen home page.',

      'a11y.skip': 'Skip to main content',
      'a11y.home': 'Lumen home',
      'a11y.nav': 'Main navigation',
      'a11y.navMobile': 'Mobile navigation',
      'a11y.lang': 'Switch language',
      'a11y.langToEn': '中 / EN, switch to English',
      'a11y.langToZh': '中 / EN, switch to Chinese',
      'a11y.menuOpen': 'Open menu',
      'a11y.menuClose': 'Close menu',
      'a11y.hero': 'Lumen',
      'a11y.window': 'Lumen classroom demo',
      'a11y.liveDemo': 'Live caption demo',
      'a11y.formula': 'Spoken formula converted to f of x plus h minus f of x, divided by h',
      'a11y.offlineDemo': 'Offline demo',
      'a11y.reportDemo': 'Post-class report example',

      'nav.features': 'Features',
      'nav.privacy': 'Privacy',
      'nav.faq': 'FAQ',
      'nav.download': 'Download',

      'hero.tagline': 'Understand every lecture in a foreign language.',

      'app.local': 'On device',
      'app.home': 'Home',
      'app.all': 'All classes',
      'app.tutor': 'Glow',
      'app.recent': 'Recent classes',
      'app.courseShort': 'Calculus',
      'app.today': 'Today',
      'app.settings': 'Settings',
      'app.feedback': 'Feedback',
      'app.course': 'Calculus',
      'app.live': 'In class',
      'app.pause': 'Pause',
      'app.end': 'End class',
      'app.status': 'Listening',
      'app.localEngine': 'On-device',
      'app.captions': 'Captions',
      'app.emptyTitle': 'Listening for the teacher',
      'app.empty': 'Captions will appear here.',
      'app.bottom': 'Audio stays on this device',
      'app.ask': 'Ask Glow',

      'live.title': 'One sentence from the teacher, one line on screen.',
      'live.sub': 'English appears word by word, with the Chinese right beneath.',
      'live.label': 'Live captions',
      'live.foot': 'Captions are generated on this Mac. Audio stays here.',

      'stem.title': 'Terms and formulas, exactly right.',
      'stem.sub': 'Spoken math and technical terms, translated as they were meant.',

      'privacy.title': 'Your voice never leaves the laptop.',
      'privacy.sub': 'Audio, captions and reports are processed and saved on this device. Class works with no internet.',
      'privacy.screenFoot': 'Listening · on-device',

      'report.srTitle': 'Post-class report',
      'report.cardTitle': 'Lecture 12 · Laplace Transforms',
      'report.cardMeta': 'Today 10:05, 52 minutes',
      'report.state': 'Ready',
      'report.points': 'Key points',
      'report.p1': 'The Laplace transform turns a differential equation into an algebraic one.',
      'report.p2': 'At zero initial state, the transfer function Y(s)/X(s) reads straight from the coefficients.',
      'report.p3': 'Pole locations decide whether the system is stable.',
      'report.glossary': 'Glossary',
      'report.g1': '传递函数',
      'report.g2': '特征值',
      'report.g3': '瞬态响应',
      'report.review': 'To review',
      'report.r1': 'Coefficients in the partial-fraction expansion.',
      'report.r2': 'When the initial- and final-value theorems apply.',

      'note1.title': 'Post-class report',
      'note1.body': 'Key points, terms and what to review, ready when class ends.',
      'note2.title': 'Glow',
      'note2.body': "Glow answers your questions about this lesson's captions, report, or slides.",
      'note3.title': 'Free',
      'note3.body': 'Works on Mac and Windows.',

      'faq.title': 'Questions, answered.',
      'faq.q1': 'Is it free?',
      'faq.a1': 'Lumen is in free beta. All core features are available after download.',
      'faq.q2': 'Does it need internet?',
      'faq.a2': 'No. Recognition, translation and reports all run on your computer.',
      'faq.q3': 'Which computers work?',
      'faq.a3': 'Mac needs Apple Silicon. Windows 10 or 11; everyday or older laptops run on CPU only, with no dedicated GPU.',
      'faq.q4': 'Is my audio uploaded?',
      'faq.a4': 'No. Recording, captions and translation happen on your computer. Audio never leaves it.',

      'closing.title': 'Follow the next lecture.',
      'closing.cta': 'Download free',

      'egg.cancelH': 'Cancel h',
      'egg.dismissedEn': 'Class dismissed.',
      'egg.dismissedZh': '下课。',
      'notFound.title': "This page wasn't covered in class.",
      'notFound.inaudible': '[inaudible]',
      'notFound.cta': 'Back to home',

      'footer.note': '* English lectures supported now. More languages coming soon.',

      'download.title': 'Download Lumen',
      'download.sub': 'Free. Download and start your next class.',
      'download.mac': 'Download for Mac',
      'download.macReq': 'Requires Apple Silicon (M1 or later)',
      'download.win': 'Download for Windows',
      'download.winReq': 'Windows 10 or 11'
    }
  };

  var currentLang = 'zh';
  var runToken = 0;

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function sleep(ms) {
    return new Promise(function (resolve) {
      window.setTimeout(resolve, ms);
    });
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function smoothstep(edge0, edge1, value) {
    var x = clamp((value - edge0) / (edge1 - edge0), 0, 1);
    return x * x * (3 - 2 * x);
  }

  var langToggle = document.getElementById('langToggle');
  var menuBtn = document.getElementById('menuBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  var siteHeader = document.getElementById('siteHeader');

  function preferredLang() {
    var requested = params.get('lang');
    if (requested === 'en' || requested === 'zh') return requested;
    try {
      var stored = window.localStorage.getItem('lumen-lang');
      if (stored === 'en' || stored === 'zh') return stored;
    } catch (error) {
      return 'zh';
    }
    return 'zh';
  }

  function paintLanguage(lang) {
    var d = dict[lang];
    if (!d) return;
    currentLang = lang;
    layoutDirty = true;
    requestUpdate();

    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    var pageSuffix = isDownloadPage ? 'Download' : (is404Page ? '404' : 'Home');
    document.title = d['meta.title' + pageSuffix];

    var metaDescription = document.querySelector('meta[name="description"]');
    var ogTitle = document.querySelector('meta[property="og:title"]');
    var ogDescription = document.querySelector('meta[property="og:description"]');
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    var twitterTitle = document.querySelector('meta[name="twitter:title"]');
    var twitterDescription = document.querySelector('meta[name="twitter:description"]');

    if (metaDescription) metaDescription.setAttribute('content', d['meta.desc' + pageSuffix]);
    if (ogTitle) ogTitle.setAttribute('content', d['meta.ogTitle' + pageSuffix]);
    if (ogDescription) ogDescription.setAttribute('content', d['meta.ogDesc' + pageSuffix]);
    if (twitterTitle) twitterTitle.setAttribute('content', d['meta.ogTitle' + pageSuffix]);
    if (twitterDescription) twitterDescription.setAttribute('content', d['meta.ogDesc' + pageSuffix]);
    if (ogLocale) ogLocale.setAttribute('content', lang === 'zh' ? 'zh_CN' : 'en_US');

    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key && d[key] !== undefined) el.textContent = d[key];
    });

    $$('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (key && d[key] !== undefined) el.setAttribute('aria-label', d[key]);
    });

    if (langToggle) {
      langToggle.setAttribute('aria-label', lang === 'zh' ? d['a11y.langToEn'] : d['a11y.langToZh']);
    }

    if (menuBtn) {
      var isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-label', d[isOpen ? 'a11y.menuClose' : 'a11y.menuOpen']);
    }
  }

  function setLanguage(lang, animate) {
    if (lang === currentLang && !animate) {
      paintLanguage(lang);
      return;
    }

    if (!isCapture) {
      try {
        window.localStorage.setItem('lumen-lang', lang);
      } catch (error) {
        /* storage unavailable */
      }
    }

    if (!animate || reduceMotion || isCapture) {
      paintLanguage(lang);
      return;
    }

    if (document.startViewTransition) {
      document.startViewTransition(function () {
        paintLanguage(lang);
      });
      return;
    }

    document.documentElement.classList.add('is-lang-fading');
    window.setTimeout(function () {
      paintLanguage(lang);
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          document.documentElement.classList.remove('is-lang-fading');
        });
      });
    }, 130);
  }

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      setLanguage(currentLang === 'zh' ? 'en' : 'zh', true);
    });
  }

  /* Mobile menu */
  function setMenu(open) {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileMenu.classList.toggle('is-open', open);
    var d = dict[currentLang];
    menuBtn.setAttribute('aria-label', d[open ? 'a11y.menuClose' : 'a11y.menuOpen']);
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });

    $$('a', mobileMenu).forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });

    document.addEventListener('click', function (event) {
      if (menuBtn.getAttribute('aria-expanded') !== 'true') return;
      if (menuBtn.contains(event.target) || mobileMenu.contains(event.target)) return;
      setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setMenu(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* Header state is applied inside the single rAF scroll loop (see bottom). */
  var headerScrolled = null;

  function applyHeader(scrolled) {
    if (!siteHeader) return;
    if (headerScrolled === scrolled) return;
    headerScrolled = scrolled;
    siteHeader.classList.toggle('is-scrolled', scrolled);
  }

  /* Reveal */
  var revealEls = $$('[data-reveal]');

  function revealEl(el) {
    if (el.classList.contains('is-in')) return;
    el.classList.add('is-in');
    /* Drop will-change once the one-shot transition has finished. */
    window.setTimeout(function () {
      el.classList.add('is-done');
    }, 720);
  }

  function revealAll() {
    revealEls.forEach(function (el) {
      el.classList.add('is-in');
      el.classList.add('is-done');
    });
  }

  if (reduceMotion || isCapture || !('IntersectionObserver' in window)) {
    revealAll();
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        revealObserver.unobserve(entry.target);
        revealEl(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* Caption demo helpers */
  function wordsInto(el, text) {
    el.textContent = '';
    var parts = String(text).split(' ');
    var spans = [];
    parts.forEach(function (word, index) {
      var span = document.createElement('span');
      span.className = 'w';
      span.textContent = word;
      el.appendChild(span);
      spans.push(span);
      if (index < parts.length - 1) el.appendChild(document.createTextNode(' '));
    });
    return spans;
  }

  async function typeSpans(spans, token, speed) {
    for (var i = 0; i < spans.length; i += 1) {
      if (token !== runToken) return false;
      spans[i].classList.add('is-in');
      await sleep(speed + (i % 3) * 10);
    }
    return true;
  }

  function parseLines(el) {
    if (!el) return [];
    try {
      var parsed = JSON.parse(el.getAttribute('data-lines') || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  /* Hero */
  var heroScroll = document.getElementById('heroScroll');
  var heroSticky = $('.hero-sticky');
  var heroWindow = document.getElementById('heroWindow');
  var heroEmpty = document.getElementById('heroEmpty');
  var heroClock = document.getElementById('appClock');
  var heroWave = document.getElementById('appWave');
  var heroCapCount = document.getElementById('heroCapCount');
  var lateRow = $('#heroCaptions .app-caption--late');
  var isLateNight = params.get('late') === '1' ||
    (function () {
      var hour = new Date().getHours();
      return hour >= 23 || hour < 5;
    })();

  if (lateRow) lateRow.hidden = !isLateNight;
  if (isLateNight && heroWindow) heroWindow.classList.add('has-late');
  var heroRows = $$('#heroCaptions .app-caption:not([hidden])');
  var heroCapShown = 0;
  var heroCapRendered = -1;

  function renderHeroCapCount(count, instant) {
    if (!heroCapCount) return;
    if (heroCapRendered === count) return;
    heroCapRendered = count;
    if (count <= 0) {
      heroCapCount.classList.remove('is-on');
      return;
    }
    heroCapCount.textContent = ' · ' + count;
    if (instant || reduceMotion) {
      heroCapCount.classList.add('is-on');
      return;
    }
    heroCapCount.classList.remove('is-on');
    void heroCapCount.offsetWidth;
    heroCapCount.classList.add('is-on');
  }

  var heroPlayed = false;
  var heroBars = heroWave ? $$('i', heroWave) : [];
  var heroBarValues = heroBars.map(function () {
    return 0.12;
  });
  var heroBarLast = [];
  var waveform = null;
  var lessonSeconds = 42 * 60 + 18;
  var clockActive = false;
  var clockLast = 0;
  var clockTimer = 0;
  var clockRendered = '';
  var heroVisible = false;
  var heroTimeline = null;
  var heroTimelineStart = 0;
  var heroTimelinePaused = 0;
  var heroTimelineRunning = false;
  var heroTimelineDone = false;
  var heroFrame = 0;
  var heroMoving = false;
  var heroTransformLast = '';
  var heroEntered = false;
  var heroEntranceTimer = 0;
  var lastWaveAt = -1e9;
  var waveOut = [];
  var layoutDirty = true;

  function formatClock(seconds) {
    var total = Math.max(0, Math.floor(seconds));
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function formatStamp(seconds) {
    var total = Math.max(0, Math.floor(seconds));
    var m = Math.floor(total / 60);
    var s = total % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function renderClock(force) {
    if (!heroClock) return;
    var text = formatClock(lessonSeconds);
    if (!force && text === clockRendered) return;
    clockRendered = text;
    heroClock.textContent = text;
  }

  function clockCanRun() {
    return heroVisible && !document.hidden && !isCapture;
  }

  /* 1 Hz wall clock; the DOM is only written when the visible text changes. */
  function tickClock() {
    if (!clockCanRun()) {
      stopClock();
      return;
    }
    var now = performance.now();
    if (!clockActive) {
      clockActive = true;
      clockLast = now;
      return;
    }
    var delta = (now - clockLast) / 1000;
    if (delta <= 0) return;
    clockLast = now;
    lessonSeconds += delta;
    renderClock(false);
  }

  function startClock() {
    if (!heroWindow || !heroClock || clockTimer) return;
    clockActive = true;
    clockLast = performance.now();
    clockTimer = window.setInterval(tickClock, 1000);
  }

  function stopClock() {
    if (clockTimer) {
      window.clearInterval(clockTimer);
      clockTimer = 0;
    }
    clockActive = false;
  }

  function setBarValues(values) {
    for (var i = 0; i < heroBars.length; i += 1) {
      var value = clamp(values[i] === undefined ? 0.12 : values[i], 0, 1);
      var next = 'scaleY(' + (0.08 + 0.92 * value).toFixed(3) + ')';
      if (heroBarLast[i] === next) continue;
      heroBarLast[i] = next;
      heroBars[i].style.transform = next;
    }
  }

  var lowFallback = heroBars.map(function (unused, index) {
    return 0.05 + index * 0.004;
  });
  var quietCache = {};

  function quietFrame(sentenceIndex) {
    if (!waveform || !waveform.sentences[sentenceIndex]) return lowFallback;
    if (quietCache[sentenceIndex]) return quietCache[sentenceIndex];
    var frames = waveform.sentences[sentenceIndex].frames;
    if (!frames || !frames.length) return lowFallback;
    var best = frames[0];
    var bestAverage = Infinity;
    for (var i = 0; i < frames.length; i += 1) {
      var frame = frames[i];
      var sum = 0;
      for (var j = 0; j < frame.length; j += 1) sum += frame[j];
      var average = sum / frame.length;
      if (average < bestAverage) {
        bestAverage = average;
        best = frame;
      }
    }
    var scaled = best.map(function (value) {
      return Math.min(0.1, Math.max(0.03, value * 0.6));
    });
    quietCache[sentenceIndex] = scaled;
    return scaled;
  }

  function blendLow(a, b, mix, out) {
    for (var i = 0; i < heroBars.length; i += 1) {
      var av = a[i] === undefined ? 0.04 : a[i];
      var bv = b[i] === undefined ? av : b[i];
      out[i] = av + (bv - av) * mix;
    }
    return out;
  }

  function idleWave(t, out) {
    var target = out || [];
    if (!heroTimeline) {
      var quiet = quietFrame(0);
      for (var q = 0; q < heroBars.length; q += 1) target[q] = quiet[q] === undefined ? 0.04 : quiet[q];
      return target;
    }
    var prev = null;
    var next = null;
    for (var i = 0; i < heroTimeline.length; i += 1) {
      var item = heroTimeline[i];
      if (t >= item.start + item.duration) prev = item;
      else if (t < item.start) {
        next = item;
        break;
      }
    }
    if (prev && next) {
      var gapStart = prev.start + prev.duration;
      var gapEnd = next.start;
      var mix = clamp((t - gapStart) / Math.max(0.001, gapEnd - gapStart), 0, 1);
      return blendLow(quietFrame(prev.sentence), quietFrame(next.sentence), mix, target);
    }
    var still = prev ? quietFrame(prev.sentence) : (next ? quietFrame(next.sentence) : quietFrame(0));
    for (var j = 0; j < heroBars.length; j += 1) target[j] = still[j] === undefined ? 0.04 : still[j];
    return target;
  }

  function currentSentence(t) {
    if (!heroTimeline) return null;
    for (var i = 0; i < heroTimeline.length; i += 1) {
      var item = heroTimeline[i];
      if (t >= item.start && t < item.start + item.duration) return item;
    }
    return null;
  }

  function waveTarget(t, out) {
    var item = currentSentence(t);
    if (!item || !waveform || !waveform.sentences[item.sentence]) return idleWave(t, out);
    var data = waveform.sentences[item.sentence];
    var local = t - item.start;
    var pos = local * (data.fps || 33.333);
    var index = Math.floor(pos);
    var frac = pos - index;
    var a = data.frames[index] || data.frames[data.frames.length - 1];
    var b = data.frames[index + 1] || a;
    for (var i = 0; i < heroBars.length; i += 1) {
      out[i] = a[i] * (1 - frac) + b[i] * frac;
    }
    return out;
  }

  function smoothWave(t) {
    var target = waveTarget(t, waveOut);
    for (var i = 0; i < heroBars.length; i += 1) {
      heroBarValues[i] += (target[i] - heroBarValues[i]) * 0.45;
    }
    setBarValues(heroBarValues);
  }

  function setLowWave() {
    var low = idleWave(0);
    for (var i = 0; i < heroBars.length; i += 1) {
      heroBarValues[i] = low[i];
    }
    setBarValues(heroBarValues);
  }

  function buildHeroTimeline() {
    var cursor = 0.45;
    var items = [];
    heroRows.forEach(function (row) {
      var sentenceIndex = parseInt(row.getAttribute('data-sentence') || '0', 10);
      var data = waveform && waveform.sentences[sentenceIndex];
      var duration = data ? data.duration : 3.5;
      var words = String(row.getAttribute('data-en') || '').split(/\s+/).filter(Boolean);
      var weights = words.map(function (word) {
        return Math.max(2, word.length + 1.4);
      });
      var totalWeight = weights.reduce(function (sum, value) {
        return sum + value;
      }, 0) || 1;
      var acc = 0;
      var schedule = weights.map(function (value) {
        acc += value;
        return 0.1 + (acc / totalWeight) * duration * 0.84;
      });
      var lastWord = schedule.length ? schedule[schedule.length - 1] : 0;
      items.push({
        start: cursor,
        duration: duration,
        sentence: sentenceIndex,
        row: row,
        en: $('.app-en', row),
        zh: $('.app-zh', row),
        timeEl: $('.app-time', row),
        schedule: schedule,
        spans: [],
        shown: [],
        rowShown: false,
        zhShown: false,
        timeSet: false,
        zhAt: cursor + Math.max(duration * 0.95, lastWord + 0.3)
      });
      cursor += duration + 0.95;
    });
    items.end = Math.max(1, cursor - 0.95 + 0.5);
    return items;
  }

  function setRowTime(item) {
    if (item.timeEl) item.timeEl.textContent = formatStamp(lessonSeconds);
  }

  function updateHeroTimeline(t) {
    if (!heroTimeline) return;
    heroTimeline.forEach(function (item) {
      var row = item.row;
      if (!item.rowShown && t >= item.start) {
        item.rowShown = true;
        heroCapShown += 1;
        renderHeroCapCount(heroCapShown);
        if (heroEmpty) heroEmpty.classList.remove('is-on');
        row.classList.add('is-in');
        if (!item.timeSet) {
          setRowTime(item);
          item.timeSet = true;
        }
        if (item.en) {
          item.spans = wordsInto(item.en, row.getAttribute('data-en') || '');
          item.shown = item.spans.map(function () {
            return false;
          });
        }
      }
      if (!item.rowShown) return;
      for (var i = 0; i < item.spans.length; i += 1) {
        if (!item.shown[i] && t >= item.start + item.schedule[i]) {
          item.shown[i] = true;
          item.spans[i].classList.add('is-in');
        }
      }
      if (!item.zhShown && t >= item.zhAt) {
        item.zhShown = true;
        if (item.zh) {
          item.zh.textContent = row.getAttribute('data-zh') || '';
          item.zh.classList.remove('is-pending');
          item.zh.classList.add('is-in');
        }
      }
    });
  }

  function heroTick(now) {
    if (!heroTimelineRunning) return;
    if (!clockCanRun()) {
      pauseHeroTimeline();
      stopClock();
      return;
    }
    var t = (now - heroTimelineStart) / 1000;
    updateHeroTimeline(t);
    /* Phones: waveform bars refresh at 30fps instead of every frame. */
    if (!isMobileHero || now - lastWaveAt >= 32) {
      lastWaveAt = now;
      smoothWave(t);
    }
    if (t >= heroTimeline.end) {
      heroTimelineRunning = false;
      heroTimelineDone = true;
      heroFrame = 0;
      idleWave(0, heroBarValues);
      setBarValues(heroBarValues);
      return;
    }
    heroFrame = window.requestAnimationFrame(heroTick);
  }

  function startHeroTimeline() {
    if (heroPlayed || reduceMotion || isCapture) return;
    if (!heroVisible || document.hidden) return;
    heroPlayed = true;
    heroCapShown = 0;
    renderHeroCapCount(0, true);
    if (!heroTimeline) heroTimeline = buildHeroTimeline();
    if (heroEmpty) heroEmpty.classList.remove('is-on');
    heroTimelineStart = performance.now();
    heroTimelineRunning = true;
    heroTimelineDone = false;
    heroFrame = window.requestAnimationFrame(heroTick);
  }

  function pauseHeroTimeline() {
    if (!heroTimelineRunning) return;
    heroTimelinePaused = (performance.now() - heroTimelineStart) / 1000;
    heroTimelineRunning = false;
    if (heroFrame) window.cancelAnimationFrame(heroFrame);
    heroFrame = 0;
  }

  function resumeHeroTimeline() {
    if (!heroPlayed || heroTimelineDone || heroTimelineRunning) return;
    if (!heroVisible || document.hidden || reduceMotion || isCapture) return;
    heroTimelineStart = performance.now() - heroTimelinePaused * 1000;
    heroTimelineRunning = true;
    heroFrame = window.requestAnimationFrame(heroTick);
  }

  function syncHeroActivity() {
    if (clockCanRun()) {
      startClock();
      resumeHeroTimeline();
    } else {
      stopClock();
      pauseHeroTimeline();
    }
  }

  function loadWaveform() {
    if (!heroWindow) return;
    window.fetch('assets/waveform.json', { cache: 'no-store' })
      .then(function (response) {
        return response.ok ? response.json() : null;
      })
      .then(function (data) {
        if (!data || !data.sentences) return;
        waveform = data;
        if (!heroPlayed) heroTimeline = null;
      })
      .catch(function () {
        /* waveform data unavailable; keep the idle state */
      });
  }

  function initHeroShot() {
    if (!heroWindow) return;
    window.fetch('assets/screens/manifest.json', { cache: 'no-store' })
      .then(function (response) {
        return response.ok ? response.json() : null;
      })
      .then(function (manifest) {
        if (!manifest || !manifest.hero) return;
        var img = document.getElementById('heroShot');
        if (!img) return;
        img.addEventListener('load', function () {
          img.hidden = false;
          heroWindow.classList.add('has-shot');
        }, { once: true });
        img.src = 'assets/screens/' + manifest.hero;
      })
      .catch(function () {
        /* no real screenshot supplied */
      });
  }

  function enterHeroWindow() {
    if (!heroWindow || !isMobileHero) return;
    /* With CSS scroll-driven animations the compositor owns the window pose;
       there is no one-shot entrance. */
    if (scrollDrivenHero) return;
    if (reduceMotion || isCapture) {
      heroEntered = true;
      heroWindow.classList.add('is-entered', 'is-entrance-done');
      return;
    }
    if (!heroEntered) {
      heroEntered = true;
      heroWindow.classList.add('is-entered');
      if (heroEntranceTimer) window.clearTimeout(heroEntranceTimer);
      heroEntranceTimer = window.setTimeout(function () {
        heroEntranceTimer = 0;
        heroWindow.classList.add('is-entrance-done');
      }, 820);
    }
    startHeroTimeline();
  }

  /* Phones never write the scroll-following transform from JS; desktop keeps it. */
  function applyHeroMode() {
    isMobileHero = mobileHeroQuery.matches;
    if (!heroWindow) return;
    if (isMobileHero) {
      heroMoving = false;
      heroWindow.classList.remove('is-animating');
      if (heroWindow.style.transform) heroWindow.style.transform = '';
      heroTransformLast = '';
      if (scrollDrivenHero) {
        heroEntered = false;
        if (heroEntranceTimer) {
          window.clearTimeout(heroEntranceTimer);
          heroEntranceTimer = 0;
        }
        heroWindow.classList.remove('is-entered', 'is-entrance-done');
      } else if (heroVisible) {
        enterHeroWindow();
      } else if (reduceMotion || isCapture) {
        heroEntered = true;
        heroWindow.classList.add('is-entered', 'is-entrance-done');
      }
    } else {
      heroEntered = false;
      if (heroEntranceTimer) {
        window.clearTimeout(heroEntranceTimer);
        heroEntranceTimer = 0;
      }
      heroWindow.classList.remove('is-entered', 'is-entrance-done');
    }
    layoutDirty = true;
    requestUpdate();
  }

  initHeroShot();
  loadWaveform();
  renderClock(true);
  setLowWave();

  if (heroWindow) {
    if ('IntersectionObserver' in window) {
      var heroObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          heroVisible = entry.isIntersecting;
          if (isMobileHero && !scrollDrivenHero && entry.isIntersecting) enterHeroWindow();
          syncHeroActivity();
        });
      }, { threshold: 0 });
      heroObserver.observe(heroWindow);
    } else {
      heroVisible = true;
      if (isMobileHero && !scrollDrivenHero) enterHeroWindow();
      syncHeroActivity();
    }
  }

  applyHeroMode();
  if (mobileHeroQuery.addEventListener) {
    mobileHeroQuery.addEventListener('change', applyHeroMode);
  } else if (mobileHeroQuery.addListener) {
    mobileHeroQuery.addListener(applyHeroMode);
  }

  document.addEventListener('visibilitychange', syncHeroActivity);

  function resetHero() {
    heroCapShown = 0;
    renderHeroCapCount(0, true);
    /* With the mobile scroll-driven scene the window is flex-centered in a
       sticky stage, so its height must already match the filled captions:
       keep the row text in place (rows are opacity:0 until they appear). */
    var keepCaptionSpace = isMobileHero && scrollDrivenHero;
    heroRows.forEach(function (row) {
      var en = $('.app-en', row);
      var zh = $('.app-zh', row);
      if (en && !keepCaptionSpace) en.textContent = '';
      if (zh) {
        if (!keepCaptionSpace) zh.textContent = '';
        zh.classList.remove('is-in');
        zh.classList.add('is-pending');
      }
      row.classList.remove('is-in');
    });
    if (heroEmpty) heroEmpty.classList.add('is-on');
  }

  function fillHero() {
    heroCapShown = heroRows.length;
    renderHeroCapCount(heroCapShown, true);
    heroRows.forEach(function (row) {
      var en = $('.app-en', row);
      var zh = $('.app-zh', row);
      if (en) en.textContent = row.getAttribute('data-en') || '';
      if (zh) {
        zh.textContent = row.getAttribute('data-zh') || '';
        zh.classList.remove('is-pending');
        zh.classList.add('is-in');
      }
      row.classList.add('is-in');
    });
    if (heroEmpty) heroEmpty.classList.remove('is-on');
  }

  if (reduceMotion || isCapture) {
    fillHero();
    setLowWave();
  } else {
    resetHero();
  }

  function updateHero(heroRect, viewportH) {
    if (!heroScroll || !heroSticky || !heroWindow) return;
    if (reduceMotion || isCapture) return;
    if (!heroRect || !metrics.heroTotal || metrics.heroTotal <= 0) return;

    /* Phones with CSS scroll-driven animations: the compositor animates the
       window from the scroll timeline; JS only watches progress to start the
       caption timeline at p >= 0.5 (same trigger point as desktop) and never
       writes to #heroWindow. Phones without it have no scroll scene. */
    if (isMobileHero) {
      if (!scrollDrivenHero) return;
      if (heroRect.bottom <= 0 || heroRect.top >= viewportH) return;
      var mobileP = clamp((metrics.navH - heroRect.top) / metrics.heroTotal, 0, 1);
      if (mobileP >= 0.5) startHeroTimeline();
      return;
    }

    /* Off screen: nothing to compute, and drop the compositor hint. */
    if (heroRect.bottom <= 0 || heroRect.top >= viewportH) {
      if (heroMoving) {
        heroMoving = false;
        heroWindow.classList.remove('is-animating');
      }
      return;
    }

    var navH = metrics.navH;
    var total = metrics.heroTotal;
    var p = clamp((navH - heroRect.top) / total, 0, 1);
    var eased = 1 - Math.pow(1 - clamp(p / 0.62, 0, 1), 3);

    var scale = 0.85 + 0.15 * eased;
    var rotate = 7 * (1 - eased);
    var lift = 20 * (1 - eased);

    var nextTransform = 'perspective(1600px) translateY(' + lift.toFixed(2) + 'px) rotateX(' + rotate.toFixed(3) + 'deg) scale(' + scale.toFixed(4) + ')';
    if (nextTransform !== heroTransformLast) {
      heroTransformLast = nextTransform;
      heroWindow.style.transform = nextTransform;
    }

    var moving = p > 0 && p < 1;
    if (moving !== heroMoving) {
      heroMoving = moving;
      heroWindow.classList.toggle('is-animating', moving);
    }

    if (p >= 0.5) startHeroTimeline();
  }

  /* Live captions panel */
  var liveRoot = document.getElementById('liveLine');
  var liveLines = parseLines(liveRoot);
  var liveLayers = liveRoot ? $$('.live-layer', liveRoot) : [];
  var livePlayed = false;

  function clearLiveLayer(layer) {
    if (!layer) return;
    var en = $('.live-en', layer);
    var zh = $('.live-zh', layer);
    if (en) en.textContent = '';
    if (zh) {
      zh.textContent = '';
      zh.classList.remove('is-in');
    }
  }

  function fillLiveLayer(layer, line) {
    if (!layer || !line) return;
    var en = $('.live-en', layer);
    var zh = $('.live-zh', layer);
    if (en) en.textContent = line.en;
    if (zh) {
      zh.textContent = line.zh;
      zh.classList.add('is-in');
    }
  }

  function resetLive() {
    liveLayers.forEach(clearLiveLayer);
    if (liveLayers[0]) liveLayers[0].classList.add('is-live');
    if (liveLayers[1]) liveLayers[1].classList.remove('is-live');
  }

  function fillLiveFinal() {
    if (!liveLayers.length) return;
    var finalLine = liveLines[liveLines.length - 1];
    if (!finalLine) return;
    clearLiveLayer(liveLayers[0]);
    clearLiveLayer(liveLayers[1]);
    fillLiveLayer(liveLayers[0], finalLine);
    liveLayers[0].classList.add('is-live');
    liveLayers[0].removeAttribute('aria-hidden');
    if (liveLayers[1]) {
      liveLayers[1].classList.remove('is-live');
      liveLayers[1].setAttribute('aria-hidden', 'true');
    }
  }

  async function playLive() {
    if (livePlayed || reduceMotion || isCapture || liveLayers.length < 2) return;
    livePlayed = true;
    var token = ++runToken;
    var a = liveLayers[0];
    var b = liveLayers[1];

    await sleep(520);
    if (token !== runToken) return;

    var enA = $('.live-en', a);
    var zhA = $('.live-zh', a);
    if (enA && zhA && liveLines[0]) {
      var spans = wordsInto(enA, liveLines[0].en);
      zhA.textContent = liveLines[0].zh;
      var completed = await typeSpans(spans, token, 82);
      if (!completed) return;
      await sleep(250);
      zhA.classList.add('is-in');
    }

    await sleep(2000);
    if (token !== runToken) return;

    if (liveLines[1]) {
      fillLiveLayer(b, liveLines[1]);
      b.classList.add('is-live');
      b.removeAttribute('aria-hidden');
      a.classList.remove('is-live');
      a.setAttribute('aria-hidden', 'true');
    }

    await sleep(2500);
    if (token !== runToken) return;

    if (liveLines[2]) {
      fillLiveLayer(a, liveLines[2]);
      a.classList.add('is-live');
      a.removeAttribute('aria-hidden');
      b.classList.remove('is-live');
      b.setAttribute('aria-hidden', 'true');
    }
  }

  if (liveRoot) {
    if (reduceMotion || isCapture) {
      fillLiveFinal();
    } else {
      resetLive();
      var liveObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          liveObserver.disconnect();
          playLive();
        });
      }, { threshold: 0.35 });
      liveObserver.observe(liveRoot.closest('.live-panel') || liveRoot);
    }
  }

  /* Laptop captions */
  var laptopRoot = document.getElementById('laptopCaption');
  var laptopLines = parseLines(laptopRoot);
  var laptopLayers = laptopRoot ? $$('.lap-layer', laptopRoot) : [];
  var laptopPlayed = false;

  function clearLapLayer(layer) {
    if (!layer) return;
    var en = $('.lap-en', layer);
    var zh = $('.lap-zh', layer);
    if (en) en.textContent = '';
    if (zh) zh.textContent = '';
  }

  function fillLapLayer(layer, line) {
    if (!layer || !line) return;
    var en = $('.lap-en', layer);
    var zh = $('.lap-zh', layer);
    if (en) en.textContent = line.en;
    if (zh) zh.textContent = line.zh;
  }

  function resetLaptop() {
    laptopLayers.forEach(clearLapLayer);
    laptopLayers.forEach(function (layer) {
      layer.classList.remove('is-live');
    });
  }

  function fillLaptopFinal() {
    if (!laptopLayers.length) return;
    var finalLine = laptopLines[laptopLines.length - 1];
    if (!finalLine) return;
    laptopLayers.forEach(clearLapLayer);
    fillLapLayer(laptopLayers[0], finalLine);
    laptopLayers[0].classList.add('is-live');
    laptopLayers[0].removeAttribute('aria-hidden');
    if (laptopLayers[1]) {
      laptopLayers[1].classList.remove('is-live');
      laptopLayers[1].setAttribute('aria-hidden', 'true');
    }
  }

  async function playLaptop() {
    if (laptopPlayed || reduceMotion || isCapture || laptopLayers.length < 2) return;
    laptopPlayed = true;
    var token = ++runToken;
    var a = laptopLayers[0];
    var b = laptopLayers[1];

    if (laptopLines[0]) {
      fillLapLayer(a, laptopLines[0]);
      a.classList.add('is-live');
    }

    await sleep(2900);
    if (token !== runToken) return;

    if (laptopLines[1]) {
      fillLapLayer(b, laptopLines[1]);
      b.classList.add('is-live');
      b.removeAttribute('aria-hidden');
      a.classList.remove('is-live');
      a.setAttribute('aria-hidden', 'true');
    }

    await sleep(2900);
    if (token !== runToken) return;

    if (laptopLines[2]) {
      fillLapLayer(a, laptopLines[2]);
      a.classList.add('is-live');
      a.removeAttribute('aria-hidden');
      b.classList.remove('is-live');
      b.setAttribute('aria-hidden', 'true');
    }
  }

  if (laptopRoot) {
    if (reduceMotion || isCapture) {
      fillLaptopFinal();
    } else {
      resetLaptop();
      var laptopObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          laptopObserver.disconnect();
          playLaptop();
        });
      }, { threshold: 0.4 });
      laptopObserver.observe(laptopRoot.closest('.laptop') || laptopRoot);
    }
  }

  if (reduceMotion) {
    fillHero();
    fillLiveFinal();
    fillLaptopFinal();
  }

  /* STEM scroll scene */
  var stem = document.getElementById('stem');
  var stemSticky = $('.stem-sticky');
  var stemFormula = document.getElementById('stemFormula');
  var stemSpoken = document.getElementById('stemSpoken');
  var fxSimple = document.getElementById('fxSimple');
  var fxFraction = document.getElementById('fxFraction');
  var fracLine = document.getElementById('fracLine');
  var numGroup = document.getElementById('numGroup');
  var numLeft = document.getElementById('numLeft');
  var numPlus = document.getElementById('numPlus');
  var hNum = document.getElementById('hNum');
  var numRight = document.getElementById('numRight');
  var hDen = document.getElementById('hDen');
  var hSimple = document.getElementById('hSimple');
  var strikeLayer = document.getElementById('strikeLayer');
  var strikeNum = document.getElementById('strikeNum');
  var strikeDen = document.getElementById('strikeDen');
  var manualStrikeNum = document.getElementById('manualStrikeNum');
  var manualStrikeDen = document.getElementById('manualStrikeDen');
  var hNumHint = document.getElementById('hNumHint');
  var hDenHint = document.getElementById('hDenHint');
  var hNumHit = document.getElementById('hNumHit');
  var hDenHit = document.getElementById('hDenHit');
  var stemTermsList = document.getElementById('stemTerms');
  var stemTerms = $$('#stemTerms li');
  var manualCancelled = false;

  function setSvgLine(line, x1, x2, y) {
    if (!line) return;
    line.setAttribute('x1', String(x1));
    line.setAttribute('x2', String(x2));
    line.setAttribute('y1', String(y));
    line.setAttribute('y2', String(y));
  }

  function setSvgRect(rect, box, padX, padY) {
    if (!rect || !box) return;
    rect.setAttribute('x', String(box.x - padX));
    rect.setAttribute('y', String(box.y - padY));
    rect.setAttribute('width', String(box.width + padX * 2));
    rect.setAttribute('height', String(box.height + padY * 2));
  }

  function setSvgSlash(line, box) {
    if (!line || !box) return;
    line.setAttribute('x1', String(box.x - 2));
    line.setAttribute('y1', String(box.y + box.height + 3));
    line.setAttribute('x2', String(box.x + box.width + 2));
    line.setAttribute('y2', String(box.y - 3));
  }

  function positionStrikes() {
    if (!hNum || !hDen) return;
    try {
      var numBox = hNum.getBBox();
      var denBox = hDen.getBBox();
      var numY = numBox.y + numBox.height * 0.58;
      var denY = denBox.y + denBox.height * 0.58;
      setSvgLine(strikeNum, numBox.x - 4, numBox.x + numBox.width + 4, numY);
      setSvgLine(strikeDen, denBox.x - 6, denBox.x + denBox.width + 6, denY);
      setSvgSlash(manualStrikeNum, numBox);
      setSvgSlash(manualStrikeDen, denBox);
      setSvgLine(hNumHint, numBox.x - 2, numBox.x + numBox.width + 2, numBox.y + numBox.height + 5);
      setSvgLine(hDenHint, denBox.x - 2, denBox.x + denBox.width + 2, denBox.y + denBox.height + 5);
      setSvgRect(hNumHit, numBox, 6, 6);
      setSvgRect(hDenHit, denBox, 6, 6);
    } catch (error) {
      /* getBBox unavailable */
    }
  }

  function layoutFormula() {
    if (!stemFormula || !numLeft || !numPlus || !hNum || !numRight || !numGroup) return;
    try {
      numLeft.setAttribute('x', '0');
      numPlus.setAttribute('x', '0');
      hNum.setAttribute('x', '0');
      numRight.setAttribute('x', '0');
      var leftWidth = numLeft.getComputedTextLength();
      var plusWidth = numPlus.getComputedTextLength();
      var hWidth = hNum.getComputedTextLength();
      var rightWidth = numRight.getComputedTextLength();
      var total = leftWidth + plusWidth + hWidth + rightWidth;
      var startX = 380 - total / 2;
      numLeft.setAttribute('x', String(startX));
      numPlus.setAttribute('x', String(startX + leftWidth));
      hNum.setAttribute('x', String(startX + leftWidth + plusWidth));
      numRight.setAttribute('x', String(startX + leftWidth + plusWidth + hWidth));
      var groupBox = numGroup.getBBox();
      var shift = 380 - (groupBox.x + groupBox.width / 2);
      if (Math.abs(shift) > 0.01) {
        numLeft.setAttribute('x', String(startX + shift));
        numPlus.setAttribute('x', String(startX + leftWidth + shift));
        hNum.setAttribute('x', String(startX + leftWidth + plusWidth + shift));
        numRight.setAttribute('x', String(startX + leftWidth + plusWidth + hWidth + shift));
      }
      var cancelAdvance = plusWidth + hWidth;
      stemFormula.style.setProperty('--cancel-advance', cancelAdvance.toFixed(2) + 'px');
      stemFormula.style.setProperty('--cancel-center', (cancelAdvance / 2).toFixed(2) + 'px');
    } catch (error) {
      /* getComputedTextLength unavailable */
    }
    positionStrikes();
  }

  var stemInteractive = false;
  var hitInteractive = null;
  var stemCache = {};
  var stemState = { revealed: false, terms: [false, false, false] };

  function setHitState(interactive) {
    if (hitInteractive === interactive) return;
    hitInteractive = interactive;
    [hNumHit, hDenHit].forEach(function (hit) {
      if (!hit) return;
      hit.setAttribute('tabindex', interactive ? '0' : '-1');
      hit.setAttribute('aria-disabled', interactive ? 'false' : 'true');
    });
  }

  function stemOpacity(el, key, value) {
    if (!el) return;
    var next = value.toFixed(3);
    if (stemCache[key] === next) return;
    stemCache[key] = next;
    el.style.opacity = next;
  }

  function stemScale(el, key, value) {
    if (!el) return;
    var next = value.toFixed(4);
    if (stemCache[key] === next) return;
    stemCache[key] = next;
    el.style.transform = 'scaleX(' + next + ')';
  }

  function cancelHManually() {
    if (!stemFormula || manualCancelled) return;
    if (!stemFormula.classList.contains('is-interactive')) return;
    manualCancelled = true;
    stemInteractive = false;
    stemFormula.classList.add('is-manual-cancel');
    stemFormula.classList.remove('is-interactive');
    setHitState(false);
    if (hNumHint) hNumHint.classList.remove('is-on');
    if (hDenHint) hDenHint.classList.remove('is-on');
  }

  function resetManualCancel() {
    if (!manualCancelled) return;
    manualCancelled = false;
    stemInteractive = false;
    if (stemFormula) stemFormula.classList.remove('is-manual-cancel', 'is-interactive');
    setHitState(false);
  }

  [hNumHit, hDenHit].forEach(function (hit, index) {
    if (!hit) return;
    var hint = index === 0 ? hNumHint : hDenHint;
    hit.addEventListener('mouseenter', function () {
      if (!stemFormula || !stemFormula.classList.contains('is-interactive')) return;
      if (hint) hint.classList.add('is-on');
    });
    hit.addEventListener('mouseleave', function () {
      if (hint) hint.classList.remove('is-on');
    });
    hit.addEventListener('focus', function () {
      if (hint) hint.classList.add('is-on');
    });
    hit.addEventListener('blur', function () {
      if (hint) hint.classList.remove('is-on');
    });
    hit.addEventListener('click', function (event) {
      event.preventDefault();
      cancelHManually();
    });
    hit.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        cancelHManually();
      }
    });
  });
  setHitState(false);

  function setStemFinal() {
    resetManualCancel();
    stemOpacity(stemSpoken, 'spoken', 0);
    stemOpacity(fxSimple, 'simple', 0);
    stemOpacity(fxFraction, 'fraction', 1);
    stemScale(fracLine, 'fracLine', 1);
    stemOpacity(hDen, 'hDen', 0.18);
    stemOpacity(strikeLayer, 'strikeLayer', 0.55);
    stemScale(strikeNum, 'strikeNum', 1);
    stemScale(strikeDen, 'strikeDen', 1);
    stemOpacity(hNum, 'hNum', 0.18);
    stemOpacity(hSimple, 'hSimple', 0.18);
    stemTerms.forEach(function (term) {
      term.classList.add('is-in');
    });
    if (stemTermsList) stemTermsList.classList.add('is-revealed');
    if (stemFormula) stemFormula.classList.remove('is-interactive');
    stemInteractive = false;
    stemState.revealed = true;
    stemState.terms = [true, true, true];
    setHitState(false);
  }

  function updateStem(stemRect, viewportH) {
    if (!stem || !stemSticky) return;
    if (reduceMotion || isCapture) return;
    if (!stemRect || !metrics.stemTotal || metrics.stemTotal <= 0) return;
    /* Far above or below the viewport: skip all style work. */
    if (stemRect.bottom < -240 || stemRect.top > viewportH + 240) return;

    var p = clamp((metrics.navH - stemRect.top) / metrics.stemTotal, 0, 1);

    if (manualCancelled && p < 0.28) resetManualCancel();

    var spokenOut = smoothstep(0.06, 0.16, p);
    var simpleIn = smoothstep(0.15, 0.26, p) * (1 - smoothstep(0.28, 0.36, p));
    var fractionIn = smoothstep(0.28, 0.37, p);
    var lineDraw = smoothstep(0.3, 0.38, p);
    var denIn = smoothstep(0.36, 0.43, p);
    var strikeIn = smoothstep(0.52, 0.58, p);
    var strikeDraw = smoothstep(0.54, 0.62, p);
    var cancel = smoothstep(0.62, 0.7, p);

    if (!manualCancelled) {
      stemOpacity(stemSpoken, 'spoken', 1 - spokenOut);
      stemOpacity(fxSimple, 'simple', simpleIn);
      stemOpacity(fxFraction, 'fraction', fractionIn);
      stemScale(fracLine, 'fracLine', lineDraw);
      stemOpacity(hDen, 'hDen', denIn * (1 - 0.82 * cancel));
      stemOpacity(strikeLayer, 'strikeLayer', strikeIn);
      stemScale(strikeNum, 'strikeNum', strikeDraw);
      stemScale(strikeDen, 'strikeDen', strikeDraw);
      stemOpacity(hNum, 'hNum', 1 - 0.82 * cancel);
      stemOpacity(hSimple, 'hSimple', 1 - 0.82 * cancel);
    }

    var interactive = !manualCancelled && p > 0.37 && p < 0.51;
    if (stemFormula && interactive !== stemInteractive) {
      stemInteractive = interactive;
      stemFormula.classList.toggle('is-interactive', interactive);
    }
    setHitState(interactive);

    var revealed = p > 0.7;
    if (stemTermsList && revealed !== stemState.revealed) {
      stemState.revealed = revealed;
      stemTermsList.classList.toggle('is-revealed', revealed);
    }
    var termFlags = [p > 0.72, p > 0.78, p > 0.84];
    for (var ti = 0; ti < 3; ti += 1) {
      if (stemTerms[ti] && termFlags[ti] !== stemState.terms[ti]) {
        stemState.terms[ti] = termFlags[ti];
        stemTerms[ti].classList.toggle('is-in', termFlags[ti]);
      }
    }
  }

  /* FAQ */
  $$('.faq-item').forEach(function (item) {
    var summary = $('summary', item);
    var panel = $('.faq-panel', item);
    if (!summary || !panel) return;

    summary.addEventListener('click', function (event) {
      event.preventDefault();
      if (reduceMotion) {
        item.open = !item.open;
        return;
      }
      if (panel.dataset.busy === '1') return;

      if (item.open) {
        var startHeight = panel.scrollHeight;
        panel.dataset.busy = '1';
        panel.style.maxHeight = startHeight + 'px';
        panel.style.overflow = 'hidden';
        panel.offsetHeight;
        panel.style.maxHeight = '0px';
        panel.addEventListener('transitionend', function onClose(ev) {
          if (ev.propertyName !== 'max-height') return;
          panel.removeEventListener('transitionend', onClose);
          item.open = false;
          panel.style.maxHeight = '';
          panel.style.overflow = '';
          panel.dataset.busy = '0';
          layoutDirty = true;
          requestUpdate();
        });
        return;
      }

      item.open = true;
      panel.dataset.busy = '1';
      panel.style.maxHeight = '0px';
      panel.style.overflow = 'hidden';
      window.requestAnimationFrame(function () {
        panel.style.maxHeight = panel.scrollHeight + 'px';
      });
      panel.addEventListener('transitionend', function onOpen(ev) {
        if (ev.propertyName !== 'max-height') return;
        panel.removeEventListener('transitionend', onOpen);
        panel.style.maxHeight = 'none';
        panel.style.overflow = '';
        panel.dataset.busy = '0';
        layoutDirty = true;
        requestUpdate();
      });
    });
  });

  /* Scroll loop: a single rAF-throttled handler, at most one update per frame.
     Layout reads happen first; every DOM write happens afterwards. */
  var ticking = false;
  var metrics = { navH: 52, heroTotal: 0, stemTotal: 0 };

  function measureMetrics() {
    metrics.navH = siteHeader ? siteHeader.offsetHeight : 52;
    if (heroScroll && heroSticky) {
      metrics.heroTotal = heroScroll.offsetHeight - heroSticky.offsetHeight;
    }
    if (stem && stemSticky) {
      metrics.stemTotal = stem.offsetHeight - stemSticky.offsetHeight;
    }
    layoutDirty = false;
  }

  function updateAll() {
    var viewportH = window.innerHeight;
    var scrollY = window.scrollY;

    /* READ phase */
    if (layoutDirty) measureMetrics();
    var heroRect = heroScroll ? heroScroll.getBoundingClientRect() : null;
    var stemRect = stem ? stem.getBoundingClientRect() : null;

    /* WRITE phase */
    applyHeader(scrollY > 4);
    updateHero(heroRect, viewportH);
    updateStem(stemRect, viewportH);
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      updateAll();
    });
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', function () {
    layoutDirty = true;
    layoutFormula();
    requestUpdate();
  });
  window.addEventListener('load', function () {
    layoutDirty = true;
    requestUpdate();
  });

  function relayout() {
    layoutDirty = true;
    layoutFormula();
    requestUpdate();
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(relayout);
  } else {
    window.setTimeout(relayout, 250);
  }

  layoutFormula();
  if (reduceMotion || isCapture) setStemFinal();
  updateAll();

  /* Class dismissed: once, when the footer is fully on screen. */
  var dismissedLine = document.getElementById('dismissedLine');
  var siteFooter = document.getElementById('siteFooter');
  var dismissedShown = false;
  if (dismissedLine && siteFooter && 'IntersectionObserver' in window) {
    var dismissedObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (dismissedShown) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.99) {
          dismissedShown = true;
          dismissedLine.classList.add('is-in');
          dismissedObserver.disconnect();
        }
      });
    }, { threshold: [0.99, 1] });
    dismissedObserver.observe(siteFooter);
  }

  reduceQuery.addEventListener('change', function (event) {
    reduceMotion = event.matches;
    if (reduceMotion) {
      pauseHeroTimeline();
      heroTimelineDone = true;
      paintLanguage(currentLang);
      revealAll();
      fillHero();
      setLowWave();
      fillLiveFinal();
      fillLaptopFinal();
      setStemFinal();
      if (isMobileHero && !scrollDrivenHero && heroWindow) {
        heroEntered = true;
        if (heroEntranceTimer) {
          window.clearTimeout(heroEntranceTimer);
          heroEntranceTimer = 0;
        }
        heroWindow.classList.add('is-entered', 'is-entrance-done');
      }
      if (heroWindow) {
        heroWindow.style.transform = '';
        heroWindow.classList.remove('is-animating');
      }
      heroTransformLast = '';
      heroMoving = false;
      layoutDirty = true;
      updateAll();
    }
  });

  setLanguage(preferredLang(), false);
})();
