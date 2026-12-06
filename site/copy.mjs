// Site copy and the app list. Legal wording never lives here; it comes from the
// documents themselves. App texts are taken from the store listings.
export const LANGS = { de: 'Deutsch', en: 'English', es: 'Español', fr: 'Français', ja: '日本語' };
// Languages the site pages (home, app pages, contact) exist in. The first is served at `/`.
export const SITE_LANGS = ['en', 'de'];
export const DOC_ORDER = ['privacy', 'terms', 'deletion', 'accessibility', 'csae', 'help', 'impressum'];

export const APPS = [
  {
    id: 'exactake', name: 'Exactake', shots: 5,
    stores: { ios: null, android: null },
    tagline: { de: 'Exakt wissen, was du isst, und deine Woche auf deine Nährstoffziele hin planen.', en: 'Know exactly what you eat, and plan your week around your nutrient targets.' },
    about: { de: 'Exactake ist ein Kalorienzähler und Ernährungstagebuch, das nicht bei Kalorien und Makros aufhört.', en: 'Exactake is a calorie counter and food diary that does not stop at calories and macros.' },
  },
  {
    id: 'kalvenda', name: 'Kalvenda', shots: 5,
    stores: { ios: 'https://apps.apple.com/app/kalvenda/id6760579319', android: 'https://play.google.com/store/apps/details?id=com.timonpolley.kalvenda' },
    tagline: { de: 'Halte Gruppenabstimmung sichtbar.', en: 'Keep group coordination visible.' },
    about: { de: 'Kalvenda hilft Gruppen, Termine, Mitgliederrollen, Gruppeneinladungen und Hinweise mit klarer Planung, sichtbaren Zuständigkeiten und praktischer Abstimmung zu organisieren.', en: 'Kalvenda helps groups organize events, member roles, group invites, and alerts with clear planning, visible responsibilities, and practical coordination.' },
  },
  {
    id: 'neonroutine', name: 'NeonRoutine', shots: 5,
    stores: { ios: 'https://apps.apple.com/app/neonroutine/id6760037822', android: null },
    tagline: { de: 'Routinen mit Cyberpunk-Stil', en: 'Habits with a cyberpunk edge' },
    about: { de: 'Baue Routinen auf, verfolge Serien und sammle XP in einer Cyberpunk-Welt.', en: 'Build routines, track streaks and earn XP in an original cyberpunk world.' },
  },
  {
    id: 'wunschkiste', name: 'Wunschkiste', shots: 5,
    stores: { ios: 'https://apps.apple.com/de/app/wunschkiste-w%C3%BCnsche-teilen/id6821362822', android: null },
    tagline: { de: 'Geschenke gemeinsam planen', en: 'Plan thoughtful gifts together' },
    about: { de: 'Eine Kiste voller Geschenkideen. Teile deine Wünsche per Link und lass Familie und Freunde sehen, was noch frei ist. Deine Gäste brauchen keine App.', en: 'A box full of gift ideas. Share your wishes with a link and let family and friends see what’s still available. Your guests don’t need the app.' },
  },
];

export const STORES = { ios: 'App Store', android: 'Google Play' };

const docsEn = { privacy: 'Privacy', terms: 'Terms', deletion: 'Deletion', accessibility: 'Accessibility', csae: 'Child safety', help: 'Help', impressum: 'Legal notice' };
export const UI = {
  en: { skip: 'Skip to content', apps: 'Apps', contact: 'Contact', imprint: 'Legal notice', sitePrivacy: 'Privacy', language: 'Language', contents: 'Contents', footer: 'Footer', theme: 'Dark or light', soon: 'soon', documents: 'Documents', articles: 'Nutrient articles', previous: 'Previous', next: 'Next', close: 'Close', screenshot: 'Screenshot', copy: 'Copy', copied: 'Copied', docs: docsEn },
  de: { skip: 'Zum Inhalt', apps: 'Apps', contact: 'Kontakt', imprint: 'Impressum', sitePrivacy: 'Datenschutz', language: 'Sprache', contents: 'Inhalt', footer: 'Fußzeile', theme: 'Dunkel oder hell', soon: 'bald', documents: 'Dokumente', articles: 'Nährstoffartikel', previous: 'Zurück', next: 'Weiter', close: 'Schließen', screenshot: 'Screenshot', copy: 'Kopieren', copied: 'Kopiert', docs: { privacy: 'Datenschutz', terms: 'Bedingungen', deletion: 'Löschung', accessibility: 'Barrierefreiheit', csae: 'Kinderschutz', help: 'Hilfe', impressum: 'Impressum' } },
  es: { skip: 'Ir al contenido', apps: 'Apps', contact: 'Contacto', imprint: 'Aviso legal', sitePrivacy: 'Privacidad', language: 'Idioma', contents: 'Contenido', footer: 'Pie de página', theme: 'Oscuro o claro', docs: { privacy: 'Privacidad', terms: 'Términos', deletion: 'Eliminación', accessibility: 'Accesibilidad', csae: 'Protección infantil', help: 'Ayuda', impressum: 'Aviso legal' } },
  fr: { skip: 'Aller au contenu', apps: 'Apps', contact: 'Contact', imprint: 'Mentions légales', sitePrivacy: 'Confidentialité', language: 'Langue', contents: 'Sommaire', footer: 'Pied de page', theme: 'Sombre ou clair', docs: { privacy: 'Confidentialité', terms: 'Conditions', deletion: 'Suppression', accessibility: 'Accessibilité', csae: 'Protection des enfants', help: 'Aide', impressum: 'Mentions légales' } },
  ja: { skip: '本文へ', apps: 'アプリ', contact: 'お問い合わせ', imprint: '運営者情報', sitePrivacy: 'プライバシー', language: '言語', contents: '目次', footer: 'フッター', theme: 'ダーク／ライト', docs: { privacy: 'プライバシー', terms: '利用規約', deletion: '削除', accessibility: 'アクセシビリティ', csae: '子どもの安全', help: 'ヘルプ', impressum: '運営者情報' } },
};

export const SUPPORT = {
  en: [
    { title: 'App support', hint: 'App, platform, version, problem', subject: 'App support', body: 'App: \nPlatform: \nApp version: \nProblem: ' },
    { id: 'privacy-requests', title: 'Privacy request', hint: 'App and request', subject: 'Privacy request', body: 'App: \nRequest: ' },
    { id: 'safety-reports', title: 'Safety report', hint: 'App and where it appears', subject: 'Safety report', body: 'App: \nWhere: \nWhat: ' },
    { id: 'accessibility-feedback', title: 'Accessibility', hint: 'App, screen, assistive technology', subject: 'Accessibility', body: 'App: \nScreen: \nAssistive technology: \nWhat happened: ' },
  ],
  de: [
    { title: 'Hilfe zur App', hint: 'App, Plattform, Version, Problem', subject: 'App-Hilfe', body: 'App: \nPlattform: \nApp-Version: \nProblem: ' },
    { id: 'privacy-requests', title: 'Datenschutzanfrage', hint: 'App und Anliegen', subject: 'Datenschutzanfrage', body: 'App: \nAnliegen: ' },
    { id: 'safety-reports', title: 'Sicherheitsmeldung', hint: 'App und Fundstelle', subject: 'Sicherheitsmeldung', body: 'App: \nWo: \nWas: ' },
    { id: 'accessibility-feedback', title: 'Barrierefreiheit', hint: 'App, Bildschirm, Hilfsmittel', subject: 'Barrierefreiheit', body: 'App: \nBildschirm: \nHilfsmittel: \nWas ist passiert: ' },
  ],
};
