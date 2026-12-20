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
      'meta.descHome': 'Lumen 是免费的本机离线课堂助手：实时英文字幕与中文翻译；Glow 直接读课堂双语字幕，不用复制粘贴，在本机一键总结重点、生成术语表、出 3 道小测、讲透标星难点并回跳原字幕。课后报告测试中，即将开放。支持 Apple Silicon Mac 和 Windows（Windows 界面目前仅支持简体中文）；iOS（iPhone）版即将开放。录音只在本机处理。',
      'meta.ogTitleHome': 'Lumen：听懂每一堂外语课。',
      'meta.ogDescHome': '实时英文字幕、中文翻译和 Glow 课后学习，全部在你的电脑上完成：直接读课堂双语字幕，不用复制粘贴，一键总结重点、出 3 道小测、讲透标星难点并回跳原字幕。课后报告测试中，即将开放。支持 Apple Silicon Mac 和 Windows（Windows 界面目前仅支持简体中文）；iOS（iPhone）版即将开放。',
      'meta.titleDownload': '下载 Lumen：Mac 与 Windows',
      'meta.descDownload': '免费下载 Lumen。Mac 版支持 Apple Silicon；Windows 版支持 Windows 10 或 11，界面目前仅支持简体中文。iOS（iPhone）版即将开放。下载后直接开始上课。',
      'meta.ogTitleDownload': '下载 Lumen',
      'meta.ogDescDownload': '免费。下载后直接开始上课。Mac 版支持 Apple Silicon；Windows 版支持 Windows 10 或 11，界面目前仅支持简体中文。iOS（iPhone）版即将开放。',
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
      'a11y.reportDemo': '课后报告',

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
      'privacy.sub': '录音、字幕和翻译都在本机处理和保存，不联网也能上课。',
      'privacy.screenFoot': '正在接收声音 · 本机识别',

      'glow.eyebrow': 'Glow 课后学习',
      'glow.title': '它长在课堂字幕里，点一下就能复盘整堂课。',
      'glow.sub': 'Glow 不是普通的聊天工具。它直接读这堂课的双语字幕，不用复制粘贴，全部在本机运行；点一下就能复盘整堂课。',
      'glow.c1.title': '一键学习快捷操作',
      'glow.c1.body': '总结重点、提炼专业术语表、大白话讲难点，点一下就好。',
      'glow.c2.title': '课后 3 道互动小测',
      'glow.c2.body': '基于本节课字幕自动出 3 道题，点选即看对错与解析。',
      'glow.c3.title': '上课标星 → 课后一键讲透',
      'glow.c3.body': '上课时对没听懂的句子点一下星标，课后一键只讲你标出的难点。',
      'glow.c4.title': '时间点回跳原字幕',
      'glow.c4.body': '回答与小测自带 [mm:ss] 时间标签，点一下直接对照老师当时的英文原文与中文翻译。',
      'glow.platforms': '以上四项学习能力在 Mac 与 Windows 两端均已支持。',
      'glow.ios': 'iOS（iPhone）版即将开放。',

      'report.srTitle': '课后报告',
      'report.eyebrow': '课后报告',
      'report.cardTitle': '测试中，即将开放',
      'report.cardMeta': '开放后会在课程详情里提供。',
      'report.state': '即将开放',

      'note1.title': '课后报告',
      'note1.body': '测试中，即将开放。',
      'note2.title': 'Glow',
      'note2.body': 'Glow：直接读这堂课的双语字幕，不用复制粘贴，本机运行。',
      'note3.title': '免费',
      'note3.body': 'Mac 和 Windows 都能用；iOS（iPhone）版即将开放。',

      'faq.title': '常见问题',
      'faq.q1': '免费吗？',
      'faq.a1': '目前是免费测试版，下载后即可使用实时字幕、翻译和 Glow 课后学习；Glow 直接读课堂双语字幕，不用复制粘贴，在本机运行。课后报告测试中，即将开放。',
      'faq.q2': '要联网吗？',
      'faq.a2': '不需要。识别、翻译和 Glow 都在你的电脑上完成。',
      'faq.q3': '哪些电脑能用？',
      'faq.a3': 'Mac 需要 Apple Silicon 芯片；Windows 需要 Windows 10 或 11，普通或旧笔记本只靠 CPU 就能用，不需要独立显卡。Windows 版界面目前仅支持简体中文。iOS（iPhone）版即将开放。',
      'faq.q4': '录音会上传吗？',
      'faq.a4': '不会。录音、字幕和翻译都在你自己的电脑上完成，录音不会离开电脑。',
      'faq.q5': 'Glow 和普通聊天工具不同在哪？',
      'faq.a5': 'Glow 直接读这堂课的双语字幕，不用复制粘贴，在本机运行；点一下就能复盘整堂课：总结重点、生成术语表、出 3 道小测、讲透标星难点，还能回跳原字幕。Mac 与 Windows 均已支持。',

      'closing.title': '现在就听懂下一堂课。',
      'closing.cta': '免费下载',

      'egg.cancelH': '约去 h',
      'egg.dismissedEn': 'Class dismissed.',
      'egg.dismissedZh': '下课。',
      'notFound.title': '这一页老师没讲。',
      'notFound.inaudible': '[inaudible]',
      'notFound.cta': '回到首页',

      'footer.legal': '法律信息',
      'footer.privacy': '隐私政策',
      'footer.terms': '使用条款',
      'footer.note': '* 目前支持英文课，其他语言将在后续推出。',

      'download.title': '下载 Lumen',
      'download.sub': '免费。下载后直接开始上课。',
      'download.mac': '下载 Mac 版',
      'download.macReq': '需要 Apple Silicon（M1 及以上）',
      'download.win': '下载 Windows 版',
      'download.winReq': 'Windows 10 或 11',
      'download.winLang': 'Windows 版界面目前仅支持简体中文',
      'download.ios': 'iOS（iPhone）版即将开放。'
    },

    en: {
      'meta.titleHome': 'Lumen: Understand every lecture',
      'meta.descHome': "Lumen is a free, on-device classroom companion with live English captions and Chinese translation. Glow reads this lesson's bilingual captions directly, with no copy and paste, and runs on your computer: one-tap study actions, a 3-question quiz, starred explanations and timestamp jumps back to the original captions. The post-class report is in testing, coming soon. For Apple Silicon Mac and Windows (Windows UI is currently Simplified Chinese only); iOS (iPhone) is coming soon.",
      'meta.ogTitleHome': 'Lumen: Understand every lecture in a foreign language.',
      'meta.ogDescHome': "Live English captions, Chinese translation and Glow, all on your own computer. Glow reads this lesson's bilingual captions directly, with no copy and paste: study actions, a 3-question quiz, starred explanations and timestamp jumps back to the original captions. The post-class report is in testing, coming soon. For Apple Silicon Mac and Windows (Windows UI is currently Simplified Chinese only); iOS (iPhone) is coming soon.",
      'meta.titleDownload': 'Download Lumen: Mac and Windows',
      'meta.descDownload': 'Download Lumen free. Mac requires Apple Silicon; Windows 10 or 11 (Windows UI is currently Simplified Chinese only). iOS (iPhone) is coming soon. Start your next class right away.',
      'meta.ogTitleDownload': 'Download Lumen',
      'meta.ogDescDownload': 'Free. Download and start your next class. Mac requires Apple Silicon; Windows 10 or 11 (Windows UI is currently Simplified Chinese only). iOS (iPhone) is coming soon.',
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
      'a11y.reportDemo': 'Post-class report',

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
      'privacy.sub': 'Audio, captions and translation are processed and saved on this device. Class works with no internet.',
      'privacy.screenFoot': 'Listening · on-device',

      'glow.eyebrow': 'Glow · After-class learning',
      'glow.title': 'It lives in your class captions. One tap reviews the whole lesson.',
      'glow.sub': "Glow is not another chat tool. It reads this lesson's bilingual captions directly, with no copy and paste, and runs on your computer. One tap reviews the whole class.",
      'glow.c1.title': 'One-tap study actions',
      'glow.c1.body': 'Summarize key points, pull out a glossary of technical terms, or explain hard ideas in plain words.',
      'glow.c2.title': '3-question interactive quiz',
      'glow.c2.body': '3 questions generated from this lesson\'s captions. Pick an answer to see instantly if it is right and why.',
      'glow.c3.title': 'Star in class → explain after class',
      'glow.c3.body': 'Star any sentence you did not follow during class. After class, tap once to explain only the parts you starred.',
      'glow.c4.title': 'Jump back to the original caption',
      'glow.c4.body': "Answers and quiz questions include [mm:ss] time tags. Tap one to compare the teacher's English and the Chinese translation right there.",
      'glow.platforms': 'All four study features are available on both Mac and Windows.',
      'glow.ios': 'iOS (iPhone) is coming soon.',

      'report.srTitle': 'Post-class report',
      'report.eyebrow': 'Post-class report',
      'report.cardTitle': 'In testing, coming soon',
      'report.cardMeta': 'It will be available in class details when it opens.',
      'report.state': 'Coming soon',

      'note1.title': 'Post-class report',
      'note1.body': 'In testing, coming soon.',
      'note2.title': 'Glow',
      'note2.body': "Glow reads this lesson's bilingual captions directly, with no copy and paste, and runs on your computer.",
      'note3.title': 'Free',
      'note3.body': 'Works on Mac and Windows; iOS (iPhone) is coming soon.',

      'faq.title': 'Questions, answered.',
      'faq.q1': 'Is it free?',
      'faq.a1': "Lumen is in free beta. Live captions, translation and Glow after-class learning are available after download; Glow reads this lesson's bilingual captions directly, with no copy and paste, and runs on your computer. The post-class report is in testing, coming soon.",
      'faq.q2': 'Does it need internet?',
      'faq.a2': 'No. Recognition, translation and Glow all run on your computer.',
      'faq.q3': 'Which computers work?',
      'faq.a3': 'Mac needs Apple Silicon. Windows 10 or 11; everyday or older laptops run on CPU only, with no dedicated GPU. Windows UI is currently Simplified Chinese only. iOS (iPhone) is coming soon.',
      'faq.q4': 'Is my audio uploaded?',
      'faq.a4': 'No. Recording, captions and translation happen on your computer. Audio never leaves it.',
      'faq.q5': 'How is Glow different from a regular chat tool?',
      'faq.a5': "Glow reads this lesson's bilingual captions directly, with no copy and paste, and runs on your computer. One tap reviews the whole class: key-point summaries, a terminology glossary, a 3-question quiz, explanations of starred points and jumps back to the original captions. Available on both Mac and Windows.",

      'closing.title': 'Follow the next lecture.',
      'closing.cta': 'Download free',

      'egg.cancelH': 'Cancel h',
      'egg.dismissedEn': 'Class dismissed.',
      'egg.dismissedZh': '下课。',
      'notFound.title': "This page wasn't covered in class.",
      'notFound.inaudible': '[inaudible]',
      'notFound.cta': 'Back to home',

      'footer.legal': 'Legal',
      'footer.privacy': 'Privacy',
      'footer.terms': 'Terms',
      'footer.note': '* English lectures supported now. More languages coming soon.',

      'download.title': 'Download Lumen',
      'download.sub': 'Free. Download and start your next class.',
      'download.mac': 'Download for Mac',
      'download.macReq': 'Requires Apple Silicon (M1 or later)',
      'download.win': 'Download for Windows',
      'download.winReq': 'Windows 10 or 11',
      'download.winLang': 'Windows UI is currently Simplified Chinese only',
      'download.ios': 'iOS (iPhone) is coming soon.'
    },

    fr: {
      'meta.titleHome': 'Lumen : comprendre chaque cours',
      'meta.descHome': "Lumen est un compagnon de cours gratuit et local : sous-titres anglais en direct et traduction chinoise. Glow lit directement les sous-titres bilingues du cours, sans copier-coller, et fonctionne sur votre ordinateur : synthèse en un clic, 3 questions de quiz, explications des passages étoilés et retour aux sous-titres d'origine par horodatage. Le rapport de cours est en test, bientôt disponible. Pour Mac Apple Silicon et Windows (l'interface Windows est actuellement disponible uniquement en chinois simplifié) ; iOS (iPhone) arrive bientôt.",
      'meta.ogTitleHome': 'Lumen : comprendre chaque cours en langue étrangère.',
      'meta.ogDescHome': "Sous-titres anglais en direct, traduction chinoise et Glow, le tout sur votre ordinateur. Glow lit directement les sous-titres bilingues du cours, sans copier-coller : synthèse, quiz, explications des passages étoilés et retour aux sous-titres d'origine. Le rapport de cours est en test, bientôt disponible. Pour Mac Apple Silicon et Windows (interface Windows en chinois simplifié uniquement) ; iOS (iPhone) arrive bientôt.",
      'meta.titleDownload': 'Télécharger Lumen : Mac et Windows',
      'meta.descDownload': "Téléchargez Lumen gratuitement. Mac nécessite Apple Silicon ; Windows 10 ou 11 (l'interface Windows est actuellement disponible uniquement en chinois simplifié). iOS (iPhone) arrive bientôt.",
      'meta.ogTitleDownload': 'Télécharger Lumen',
      'meta.ogDescDownload': "Gratuit. Téléchargez et commencez votre prochain cours. Mac nécessite Apple Silicon ; Windows 10 ou 11 (interface Windows en chinois simplifié uniquement). iOS (iPhone) arrive bientôt.",
      'meta.title404': "Cette page n'était pas au programme. | Lumen",
      'meta.desc404': "Cette page ne fait pas partie du cours. Retournez à l'accueil de Lumen.",
      'meta.ogTitle404': "Cette page n'était pas au programme. | Lumen",
      'meta.ogDesc404': "Cette page ne fait pas partie du cours. Retournez à l'accueil de Lumen.",

      'a11y.skip': 'Aller au contenu principal',
      'a11y.home': 'Accueil Lumen',
      'a11y.nav': 'Navigation principale',
      'a11y.navMobile': 'Navigation mobile',
      'a11y.lang': 'Changer de langue',
      'a11y.langToEn': "中 / EN, passer à l'anglais",
      'a11y.langToZh': '中 / EN, passer au chinois',
      'a11y.menuOpen': 'Ouvrir le menu',
      'a11y.menuClose': 'Fermer le menu',
      'a11y.hero': 'Lumen',
      'a11y.window': "Démonstration de l'interface de cours Lumen",
      'a11y.liveDemo': 'Démonstration des sous-titres en direct',
      'a11y.formula': 'Formule dictée convertie en f de x plus h moins f de x, divisé par h',
      'a11y.offlineDemo': 'Démonstration hors ligne',
      'a11y.reportDemo': 'Rapport de cours',

      'nav.features': 'Fonctions',
      'nav.privacy': 'Confidentialité',
      'nav.faq': 'FAQ',
      'nav.download': 'Télécharger',

      'hero.tagline': 'Comprendre chaque cours en langue étrangère.',

      'app.local': 'Sur cet ordinateur',
      'app.home': 'Accueil',
      'app.all': 'Tous les cours',
      'app.tutor': 'Glow',
      'app.recent': 'Cours récents',
      'app.courseShort': 'Calcul',
      'app.today': "Aujourd'hui",
      'app.settings': 'Réglages',
      'app.feedback': 'Commentaires',
      'app.course': 'Calcul',
      'app.live': 'En cours',
      'app.pause': 'Pause',
      'app.end': 'Terminer le cours',
      'app.status': 'Écoute en cours',
      'app.localEngine': 'Reconnaissance locale',
      'app.captions': 'Sous-titres du cours',
      'app.emptyTitle': "À l'écoute du professeur",
      'app.empty': "Les sous-titres apparaîtront dès qu'il parle.",
      'app.bottom': "L'audio reste sur cet ordinateur",
      'app.ask': 'Demander à Glow',

      'live.title': "Une phrase du professeur, une ligne à l'écran.",
      'live.sub': "L'anglais apparaît mot à mot, suivi de la traduction chinoise.",
      'live.label': 'Sous-titres en direct',
      'live.foot': "Les sous-titres sont générés sur cet ordinateur. L'audio reste ici.",

      'stem.title': 'Termes et formules, justes du premier coup.',
      'stem.sub': 'Les termes mathématiques et techniques dictés, traduits dans leur sens exact.',

      'privacy.title': "Votre voix ne quitte pas l'ordinateur.",
      'privacy.sub': "L'audio, les sous-titres et la traduction sont traités et enregistrés sur cet appareil. Le cours fonctionne sans Internet.",
      'privacy.screenFoot': 'Écoute · reconnaissance locale',

      'glow.eyebrow': 'Glow · Apprentissage après le cours',
      'glow.title': 'Il vit dans les sous-titres du cours. Un clic pour revoir toute la séance.',
      'glow.sub': "Glow n'est pas un outil de discussion de plus. Il lit directement les sous-titres bilingues de ce cours, sans copier-coller, et fonctionne sur votre ordinateur. Un clic suffit pour revoir toute la séance.",
      'glow.c1.title': "Actions d'étude en un clic",
      'glow.c1.body': 'Résumer les points clés, extraire un glossaire des termes techniques ou expliquer les difficultés en mots simples.',
      'glow.c2.title': 'Quiz interactif de 3 questions',
      'glow.c2.body': 'Trois questions générées à partir des sous-titres du cours. Choisissez une réponse pour voir immédiatement si elle est juste et pourquoi.',
      'glow.c3.title': 'Étoile en cours, explication après le cours',
      'glow.c3.body': "Pendant le cours, touchez une étoile sur une phrase que vous n'avez pas comprise. Après le cours, demandez à Glow d'expliquer uniquement les points que vous avez marqués.",
      'glow.c4.title': "Retour aux sous-titres d'origine par horodatage",
      'glow.c4.body': "Les réponses et le quiz portent des repères [mm:ss]. Touchez-en un pour comparer directement l'anglais du professeur et sa traduction chinoise.",
      'glow.platforms': "Ces quatre fonctions d'étude sont disponibles sur Mac et sur Windows.",
      'glow.ios': 'La version iOS (iPhone) arrive bientôt.',

      'report.srTitle': 'Rapport de cours',
      'report.eyebrow': 'Rapport de cours',
      'report.cardTitle': 'En test, bientôt disponible',
      'report.cardMeta': 'Il sera proposé dans les détails du cours lors de son ouverture.',
      'report.state': 'Bientôt disponible',

      'note1.title': 'Rapport de cours',
      'note1.body': 'En test, bientôt disponible.',
      'note2.title': 'Glow',
      'note2.body': "Glow lit directement les sous-titres bilingues de ce cours, sans copier-coller, et fonctionne sur votre ordinateur.",
      'note3.title': 'Gratuit',
      'note3.body': 'Fonctionne sur Mac et Windows ; la version iOS (iPhone) arrive bientôt.',

      'faq.title': 'Questions fréquentes',
      'faq.q1': 'Est-ce gratuit ?',
      'faq.a1': "Lumen est en bêta gratuite. Après le téléchargement, les sous-titres en direct, la traduction et Glow sont disponibles ; Glow lit directement les sous-titres bilingues du cours, sans copier-coller, et fonctionne localement. Le rapport de cours est en test, bientôt disponible.",
      'faq.q2': 'Faut-il une connexion Internet ?',
      'faq.a2': 'Non. La reconnaissance, la traduction et Glow fonctionnent sur votre ordinateur.',
      'faq.q3': 'Quels ordinateurs sont compatibles ?',
      'faq.a3': "Mac nécessite une puce Apple Silicon. Windows 10 ou 11 ; les ordinateurs portables ordinaires ou anciens fonctionnent uniquement sur processeur, sans carte graphique dédiée. L'interface Windows est actuellement disponible uniquement en chinois simplifié. La version iOS (iPhone) arrive bientôt.",
      'faq.q4': 'Mon audio est-il téléversé ?',
      'faq.a4': "Non. L'enregistrement, les sous-titres et la traduction se font sur votre ordinateur. L'audio ne le quitte jamais.",
      'faq.q5': 'Quelle est la différence entre Glow et un outil de discussion ordinaire ?',
      'faq.a5': "Glow vit dans les sous-titres bilingues de ce cours, sans copier-coller, et fonctionne sur votre ordinateur. Un clic suffit pour revoir toute la séance : résumé des points clés, glossaire, 3 questions de quiz, explication des points étoilés et retour aux sous-titres d'origine. Disponible sur Mac et Windows.",

      'closing.title': 'Comprenez le prochain cours.',
      'closing.cta': 'Télécharger gratuitement',

      'egg.cancelH': 'Annuler h',
      'egg.dismissedEn': 'Class dismissed.',
      'egg.dismissedZh': '下课。',
      'notFound.title': "Cette page n'était pas au programme.",
      'notFound.inaudible': '[inaudible]',
      'notFound.cta': "Retour à l'accueil",

      'footer.legal': 'Informations juridiques',
      'footer.privacy': 'Politique de confidentialité',
      'footer.terms': "Conditions d'utilisation",
      'footer.note': "* Cours en anglais disponibles pour le moment. D'autres langues arriveront bientôt.",

      'download.title': 'Télécharger Lumen',
      'download.sub': 'Gratuit. Téléchargez et commencez votre prochain cours.',
      'download.mac': 'Télécharger pour Mac',
      'download.macReq': 'Nécessite une puce Apple Silicon (M1 ou plus récent)',
      'download.win': 'Télécharger pour Windows',
      'download.winReq': 'Windows 10 ou 11',
      'download.winLang': "L'interface Windows est actuellement disponible uniquement en chinois simplifié",
      'download.ios': 'La version iOS (iPhone) arrive bientôt.'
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
    if (requested === 'en' || requested === 'zh' || requested === 'fr') return requested;
    try {
      var stored = window.localStorage.getItem('lumen-lang');
      if (stored === 'en' || stored === 'zh' || stored === 'fr') return stored;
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

    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : (lang === 'fr' ? 'fr' : 'en');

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
    if (ogLocale) ogLocale.setAttribute('content', lang === 'zh' ? 'zh_CN' : (lang === 'fr' ? 'fr_FR' : 'en_US'));

    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!key || d[key] === undefined) return;
      if (el.hasAttribute('data-reveal-text')) splitRevealText(el, d[key]);
      else el.textContent = d[key];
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

  /* In-page anchors scroll smoothly from JS only; the document itself keeps
     native Safari trackpad inertia (no global CSS scroll-behavior: smooth). */
  document.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var link = event.target && event.target.closest ? event.target.closest('a[href^="#"]') : null;
    if (!link) return;
    var href = link.getAttribute('href');
    if (!href || href.length < 2) return;
    var target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    var top = target.getBoundingClientRect().top + window.scrollY - (metrics.navH + 8);
    if (top < 0) top = 0;
    if (reduceMotion) window.scrollTo(0, top);
    else window.scrollTo({ top: top, behavior: 'smooth' });
    if (window.history && window.history.pushState) window.history.pushState(null, '', href);
  });

  /* Apple StaggeredFadeIn + WillChange preheat:
     - A dedicated observer with rootMargin '50% 0px 150% 0px' puts .will-change
       on every [data-stagger-item] 1.5 viewports before it reaches the screen,
       and takes it off once the item has played and left 0.5 viewport above.
     - The trigger observer (rootMargin bottom -10%) plays 30px -> 0 over 700ms
       and opacity 0 -> 1 over 900ms via Element.animate (fill forwards),
       commits styles, cancels, then flips .is-in. Same-frame siblings stagger
       by 150ms (70ms inside the FAQ list). Falls back to CSS transitions. */
  var STAGGER_STEP = 0.15;
  var STAGGER_FAQ_STEP = 0.07;
  var STAGGER_DISTANCE = 30;
  var STAGGER_EASING = 'cubic-bezier(0.455, 0.03, 0.515, 0.955)';
  var STAGGER_TRANSFORM_MS = 700;
  var STAGGER_OPACITY_MS = 900;
  var staggerGroups = $$('[data-stagger-group]');
  var staggerItems = $$('[data-stagger-item]').map(function (item) {
    var group = item.closest ? item.closest('[data-stagger-group]') : null;
    var groupIndex = group ? staggerGroups.indexOf(group) : -1;
    return {
      item: item,
      groupIndex: groupIndex,
      step: group && group.classList.contains('faq-list') ? STAGGER_FAQ_STEP : STAGGER_STEP,
      top: 0,
      triggered: false,
      played: false,
      inWindow: false,
      animT: null,
      animO: null,
      settleTimer: 0
    };
  });
  var staggerObserver = null;
  var willChangeObserver = null;
  var staggerRemaining = staggerItems.length;
  var staggerCanAnimate = typeof Element !== 'undefined' && typeof Element.prototype.animate === 'function';

  function findStaggerRecord(el) {
    for (var i = 0; i < staggerItems.length; i += 1) {
      if (staggerItems[i].item === el) return staggerItems[i];
    }
    return null;
  }

  function dropWillChangeIfAway(record) {
    if (record && record.played && !record.inWindow) record.item.classList.remove('will-change');
  }

  function finishStagger(record) {
    if (!record || record.played) return;
    record.played = true;
    var item = record.item;
    item.classList.add('is-in', 'is-waapi');
    item.style.removeProperty('transform');
    item.style.removeProperty('opacity');
    dropWillChangeIfAway(record);
  }

  function runTransitionFallback(record, delayMs) {
    record.item.classList.add('is-in');
    if (record.settleTimer) window.clearTimeout(record.settleTimer);
    record.settleTimer = window.setTimeout(function () {
      record.settleTimer = 0;
      record.played = true;
      dropWillChangeIfAway(record);
    }, delayMs + STAGGER_OPACITY_MS + 80);
  }

  function triggerStagger(record, delay) {
    if (!record || record.triggered) return;
    record.triggered = true;
    if (staggerRemaining > 0) staggerRemaining -= 1;
    if (staggerObserver) staggerObserver.unobserve(record.item);
    var delayMs = Math.max(0, Math.round((delay || 0) * 1000));
    var wait = delayMs / 1000;
    if (wait > 0) record.item.style.setProperty('--stagger-delay', wait + 's');
    else record.item.style.removeProperty('--stagger-delay');

    if (!staggerCanAnimate) {
      runTransitionFallback(record, delayMs);
      return;
    }
    var animT;
    var animO;
    try {
      animT = record.item.animate(
        [{ transform: 'translate3d(0, ' + STAGGER_DISTANCE + 'px, 0)' }, { transform: 'translate3d(0, 0, 0)' }],
        { duration: STAGGER_TRANSFORM_MS, delay: delayMs, easing: STAGGER_EASING, fill: 'forwards' }
      );
      animO = record.item.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: STAGGER_OPACITY_MS, delay: delayMs, easing: STAGGER_EASING, fill: 'forwards' }
      );
    } catch (error) {
      if (animT) animT.cancel();
      if (animO) animO.cancel();
      runTransitionFallback(record, delayMs);
      return;
    }
    record.animT = animT;
    record.animO = animO;
    Promise.all([animT.finished, animO.finished]).then(function () {
      if (record.played) return;
      try {
        if (animT.commitStyles) animT.commitStyles();
        if (animO.commitStyles) animO.commitStyles();
        animT.cancel();
        animO.cancel();
      } catch (error) {
        /* snap to the CSS final state below */
      }
      record.animT = null;
      record.animO = null;
      finishStagger(record);
    }, function () {
      record.animT = null;
      record.animO = null;
      finishStagger(record);
    });
  }

  function showAllStagger() {
    if (willChangeObserver) {
      willChangeObserver.disconnect();
      willChangeObserver = null;
    }
    for (var i = 0; i < staggerItems.length; i += 1) {
      var record = staggerItems[i];
      if (record.settleTimer) {
        window.clearTimeout(record.settleTimer);
        record.settleTimer = 0;
      }
      if (record.animT) {
        try { record.animT.cancel(); } catch (error) { /* already finished */ }
        record.animT = null;
      }
      if (record.animO) {
        try { record.animO.cancel(); } catch (error) { /* already finished */ }
        record.animO = null;
      }
      record.triggered = true;
      record.played = true;
      record.inWindow = false;
      record.item.style.removeProperty('--stagger-delay');
      record.item.style.removeProperty('transform');
      record.item.style.removeProperty('opacity');
      record.item.classList.remove('will-change');
      record.item.classList.add('is-in');
    }
    staggerRemaining = 0;
    if (staggerObserver) {
      staggerObserver.disconnect();
      staggerObserver = null;
    }
  }

  if (reduceMotion || isCapture || !('IntersectionObserver' in window)) {
    showAllStagger();
  } else if (staggerItems.length) {
    /* Preheat window: 0.5 viewport above to 1.5 viewports below. */
    willChangeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var record = findStaggerRecord(entry.target);
        if (!record) return;
        if (entry.isIntersecting) {
          record.inWindow = true;
          if (!record.played) record.item.classList.add('will-change');
          return;
        }
        record.inWindow = false;
        if (record.played) {
          record.item.classList.remove('will-change');
        } else if (entry.boundingClientRect && entry.boundingClientRect.bottom < 0) {
          /* Fast jump carried it off the top before the trigger fired. */
          triggerStagger(record, 0);
        } else {
          record.item.classList.remove('will-change');
        }
      });
    }, { rootMargin: '50% 0px 150% 0px', threshold: 0 });

    staggerObserver = new IntersectionObserver(function (entries) {
      var batch = {};
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var record = findStaggerRecord(entry.target);
        if (!record || record.triggered) return;
        var slot = record.groupIndex;
        var count = batch[slot] || 0;
        batch[slot] = count + 1;
        triggerStagger(record, count * record.step);
      });
      if (staggerRemaining === 0 && staggerObserver) {
        staggerObserver.disconnect();
        staggerObserver = null;
      }
    }, { threshold: 0.01, rootMargin: '0px 0px -10% 0px' });

    for (var si = 0; si < staggerItems.length; si += 1) {
      willChangeObserver.observe(staggerItems[si].item);
      staggerObserver.observe(staggerItems[si].item);
    }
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
    /* Waveform bars refresh at ~30fps (roughly every 3rd frame) instead of
       writing 7 nodes on every rAF tick. */
    if (now - lastWaveAt >= 32) {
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

    /* 2D compositor-only pose: translate3d + scale, no perspective/rotateX. */
    var scale = 0.85 + 0.15 * eased;
    var lift = 20 * (1 - eased);

    var nextTransform = 'translate3d(0, ' + lift.toFixed(2) + 'px, 0) scale(' + scale.toFixed(4) + ')';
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
  var manualCancelled = false;
  var manualCancelTimer = 0;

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
    stemFormula.classList.add('is-manual-cancel', 'is-manual-animating');
    stemFormula.classList.remove('is-interactive');
    if (manualCancelTimer) window.clearTimeout(manualCancelTimer);
    manualCancelTimer = window.setTimeout(function () {
      manualCancelTimer = 0;
      if (stemFormula) stemFormula.classList.remove('is-manual-animating');
    }, 950);
    setHitState(false);
    if (hNumHint) hNumHint.classList.remove('is-on');
    if (hDenHint) hDenHint.classList.remove('is-on');
  }

  function resetManualCancel() {
    if (!manualCancelled) return;
    manualCancelled = false;
    stemInteractive = false;
    if (manualCancelTimer) {
      window.clearTimeout(manualCancelTimer);
      manualCancelTimer = 0;
    }
    if (stemFormula) stemFormula.classList.remove('is-manual-cancel', 'is-interactive', 'is-manual-animating');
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
    if (stemFormula) stemFormula.classList.remove('is-interactive');
    stemInteractive = false;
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

  }

  /* Manifesto: pinned statement. The body copy is grouped into a handful of
     sentence blocks (<= 6), each painted with a gradient-clipped text fill.
     Scrolling only writes ONE CSS variable (--reveal-p = 0..1) on the
     paragraph; per-block gradients derive their own progress in CSS. */
  var manifesto = document.getElementById('manifesto');
  var manifestoTrack = manifesto ? $('.manifesto-track', manifesto) : null;
  var manifestoSticky = manifesto ? $('.manifesto-sticky', manifesto) : null;
  var manifestoBody = manifesto ? $('.manifesto-body', manifesto) : null;
  var manifestoChunks = [];
  var manifestoP = 0;
  var REVEAL_MAX_CHUNKS = 6;

  function splitRevealText(el, text) {
    if (!el) return;
    var str = String(text == null ? '' : text).trim();
    var raw = str.match(/[^。！？；.!?;]+[。！？；.!?;]*\s*/g) || [str];
    var parts = [];
    for (var r = 0; r < raw.length; r += 1) {
      var piece = raw[r].replace(/^\s+|\s+$/g, '');
      if (piece) parts.push(piece);
    }
    if (!parts.length) parts = [str];
    if (parts.length > REVEAL_MAX_CHUNKS) {
      var joiner = currentLang === 'zh' ? '' : ' ';
      var head = parts.slice(0, REVEAL_MAX_CHUNKS - 1);
      head.push(parts.slice(REVEAL_MAX_CHUNKS - 1).join(joiner));
      parts = head;
    }
    el.textContent = '';
    var frag = document.createDocumentFragment();
    var chunks = [];
    for (var i = 0; i < parts.length; i += 1) {
      var chunk = document.createElement('span');
      chunk.className = 'reveal-chunk';
      chunk.style.setProperty('--chunk', String(i));
      chunk.textContent = parts[i];
      frag.appendChild(chunk);
      chunks.push(chunk);
    }
    el.appendChild(frag);
    el.style.setProperty('--chunks', String(parts.length));
    manifestoChunks = chunks;
    renderManifesto(manifestoP, true);
  }

  function renderManifesto(p, force) {
    if (!manifestoBody || !manifestoChunks.length) return;
    if (!force && p === manifestoP) return;
    manifestoP = p;
    if (reduceMotion || isCapture) return;
    manifestoBody.style.setProperty('--reveal-p', p.toFixed(4));
  }

  function updateManifesto(scrollY, viewportH) {
    if (!manifestoTrack || !manifestoSticky || reduceMotion || isCapture) return;
    if (!metrics.manifestoTravel || metrics.manifestoTravel <= 0) return;
    var top = metrics.manifestoTop - scrollY;
    var bottom = top + metrics.manifestoHeight;
    /* Only touch the paragraph while the manifesto is near the viewport. */
    if (top >= viewportH + 100 || bottom <= -100) return;
    var p = clamp((-top) / metrics.manifestoTravel, 0, 1);
    renderManifesto(p, false);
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
     All layout reads happen only after a layout change; every DOM write happens
     afterwards, so scrolling never interleaves getBoundingClientRect with writes. */
  var ticking = false;
  var metrics = {
    navH: 52,
    heroTop: 0,
    heroHeight: 0,
    heroTotal: 0,
    stemTop: 0,
    stemHeight: 0,
    stemTotal: 0,
    manifestoTop: 0,
    manifestoHeight: 0,
    manifestoTravel: 0
  };

  function measureMetrics() {
    metrics.navH = siteHeader ? siteHeader.offsetHeight : 52;
    if (heroScroll && heroSticky) {
      var heroBox = heroScroll.getBoundingClientRect();
      metrics.heroTop = heroBox.top + window.scrollY;
      metrics.heroHeight = heroBox.height;
      metrics.heroTotal = heroScroll.offsetHeight - heroSticky.offsetHeight;
    }
    if (stem && stemSticky) {
      var stemBox = stem.getBoundingClientRect();
      var stickyBox = stemSticky.getBoundingClientRect();
      metrics.stemTop = stemBox.top + window.scrollY;
      metrics.stemHeight = stemBox.height;
      metrics.stemTotal = stem.offsetHeight - stemSticky.offsetHeight;
    }
    if (manifestoTrack && manifestoSticky) {
      var manifestoBox = manifestoTrack.getBoundingClientRect();
      metrics.manifestoTop = manifestoBox.top + window.scrollY;
      metrics.manifestoHeight = manifestoBox.height;
      metrics.manifestoTravel = manifestoTrack.offsetHeight - manifestoSticky.offsetHeight;
    }
    if (staggerObserver) {
      for (var gi = 0; gi < staggerItems.length; gi += 1) {
        var staggerRecord = staggerItems[gi];
        if (staggerRecord.triggered) continue;
        staggerRecord.top = staggerRecord.item.getBoundingClientRect().top + window.scrollY;
      }
    }
    layoutDirty = false;
  }

  function updateAll() {
    /* READ phase: cached document offsets, no per-frame layout query. */
    if (layoutDirty) measureMetrics();
    var viewportH = window.innerHeight;
    var scrollY = window.scrollY;
    var heroRect = heroScroll
      ? { top: metrics.heroTop - scrollY, bottom: metrics.heroTop + metrics.heroHeight - scrollY }
      : null;
    var stemRect = stem
      ? { top: metrics.stemTop - scrollY, bottom: metrics.stemTop + metrics.stemHeight - scrollY }
      : null;

    /* WRITE phase */
    applyHeader(scrollY > 4);
    updateHero(heroRect, viewportH);
    updateStem(stemRect, viewportH);
    updateManifesto(scrollY, viewportH);
    if (staggerObserver && staggerRemaining === 0) {
      staggerObserver.disconnect();
      staggerObserver = null;
    }
    if (staggerObserver && staggerRemaining > 0 && !reduceMotion && !isCapture) {
      var triggerY = viewportH * 0.94;
      var batch = {};
      for (var gi = 0; gi < staggerItems.length; gi += 1) {
        var staggerRecord = staggerItems[gi];
        if (staggerRecord.triggered) continue;
        if (staggerRecord.top - scrollY >= triggerY) continue;
        /* Same-frame siblings keep the 0.12s / 0.07s stagger even when this
           cached fallback wins the race against the observer callback. */
        var slot = staggerRecord.groupIndex;
        var count = batch[slot] || 0;
        batch[slot] = count + 1;
        triggerStagger(staggerRecord, count * staggerRecord.step);
      }
      /* Once every item has played, the loop is skipped for the rest of the
         page lifetime (the observer is disconnected on the last trigger). */
      if (staggerRemaining === 0 && staggerObserver) {
        staggerObserver.disconnect();
        staggerObserver = null;
      }
    }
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
      showAllStagger();
      pauseHeroTimeline();
      heroTimelineDone = true;
      paintLanguage(currentLang);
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
    } else {
      manifestoP = -1;
      layoutDirty = true;
      requestUpdate();
    }
  });

  setLanguage(preferredLang(), false);
})();
