(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var page = body.getAttribute('data-legal-page') || 'privacy';
  var isFr = body.getAttribute('data-legal-lang') === 'fr';
  var params = new URLSearchParams(window.location.search);
  var langToggle = document.getElementById('langToggle');
  var menuBtn = document.getElementById('menuBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  var siteHeader = document.getElementById('siteHeader');
  var currentLang = isFr ? 'fr' : 'zh';

  var dict = {
    zh: {
      skip: '跳到主要内容',
      home: 'Lumen 首页',
      nav: '主导航',
      navMobile: '移动导航',
      lang: '切换语言',
      langToEn: '中 / EN，切换到英文',
      langToZh: '中 / EN，切换到中文',
      menuOpen: '打开菜单',
      menuClose: '关闭菜单',
      features: '功能',
      privacy: '隐私',
      faq: '常见问题',
      download: '下载',
      legal: '法律信息',
      footerPrivacy: '隐私政策',
      footerTerms: '使用条款',
      footerNote: '* 目前支持英文课，其他语言将在后续推出。',
      privacyTitle: 'Lumen 隐私政策',
      termsTitle: 'Lumen 使用条款'
    },
    en: {
      skip: 'Skip to main content',
      home: 'Lumen home',
      nav: 'Main navigation',
      navMobile: 'Mobile navigation',
      lang: 'Switch language',
      langToEn: '中 / EN, switch to English',
      langToZh: '中 / EN, switch to Chinese',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      features: 'Features',
      privacy: 'Privacy',
      faq: 'FAQ',
      download: 'Download',
      legal: 'Legal',
      footerPrivacy: 'Privacy',
      footerTerms: 'Terms',
      footerNote: '* English lectures supported now. More languages coming soon.',
      privacyTitle: 'Lumen Privacy Policy',
      termsTitle: 'Lumen Terms of Use'
    },
    fr: {
      skip: 'Aller au contenu principal',
      home: 'Accueil Lumen',
      nav: 'Navigation principale',
      navMobile: 'Navigation mobile',
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
      features: 'Fonctions',
      privacy: 'Confidentialité',
      faq: 'FAQ',
      download: 'Télécharger',
      legal: 'Informations juridiques',
      footerPrivacy: 'Politique de confidentialité',
      footerTerms: "Conditions d'utilisation",
      footerNote: "* Cours en anglais disponibles pour le moment. D'autres langues arriveront bientôt.",
      privacyTitle: 'Politique de confidentialité de Lumen',
      termsTitle: "Conditions d'utilisation de Lumen"
    }
  };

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

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  function paint(lang) {
    var d = dict[lang];
    if (!d) return;
    currentLang = lang;
    root.lang = lang === 'zh' ? 'zh-CN' : (lang === 'fr' ? 'fr' : 'en');
    root.setAttribute('data-page-lang', lang);

    each('[data-legal-i18n]', function (el) {
      var key = el.getAttribute('data-legal-i18n');
      if (key && d[key] !== undefined) el.textContent = d[key];
    });

    each('[data-legal-i18n-aria]', function (el) {
      var key = el.getAttribute('data-legal-i18n-aria');
      if (key && d[key] !== undefined) el.setAttribute('aria-label', d[key]);
    });

    var title = d[page + 'Title'];
    if (title) {
      document.title = title;
      each('meta[property="og:title"], meta[name="twitter:title"]', function (meta) {
        meta.setAttribute('content', title);
      });
    }

    if (langToggle) {
      langToggle.setAttribute('aria-label', lang === 'zh' ? d.langToEn : d.langToZh);
    }
    if (menuBtn) {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-label', d[open ? 'menuClose' : 'menuOpen']);
    }
  }

  function setLanguage(lang, persist) {
    if (persist && !isFr) {
      try {
        window.localStorage.setItem('lumen-lang', lang);
      } catch (error) {
        /* storage unavailable */
      }
    }
    var apply = function () {
      paint(lang);
    };
    if (document.startViewTransition) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  }

  if (langToggle && !isFr) {
    langToggle.addEventListener('click', function () {
      setLanguage(currentLang === 'zh' ? 'en' : 'zh', true);
    });
  }

  function setMenu(open) {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileMenu.classList.toggle('is-open', open);
    var d = dict[currentLang];
    if (d) menuBtn.setAttribute('aria-label', d[open ? 'menuClose' : 'menuOpen']);
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });

    each('#mobileMenu a', function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setMenu(false);
    });
  }

  function onScroll() {
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 8);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  paint(isFr ? 'fr' : preferredLang());
})();
