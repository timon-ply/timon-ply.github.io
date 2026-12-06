// Site copy and the app list. Legal wording never lives here; it comes from the
// documents themselves.
export const DOC_ORDER = ['privacy', 'terms', 'deletion', 'accessibility', 'csae', 'help', 'impressum'];

export const APPS = [
  { id: 'exactake', name: 'Exactake', store: null, summary: { en: 'Calorie and nutrient tracker', de: 'Kalorien- und Nährstoff-Tracker' } },
  { id: 'neonroutine', name: 'NeonRoutine', store: 'https://apps.apple.com/app/neonroutine/id6760037822', summary: { en: 'Habit tracker', de: 'Habit-Tracker' } },
  { id: 'kalvenda', name: 'Kalvenda', store: 'https://apps.apple.com/app/kalvenda/id6760579319', summary: { en: 'Group planner', de: 'Gruppenplaner' } },
];

export const UI = {
  en: { skip: 'Skip to content', contact: 'Contact', imprint: 'Legal notice', sitePrivacy: 'Privacy', language: 'Language', contents: 'Contents', footer: 'Footer', theme: 'Dark or light' },
  de: { skip: 'Zum Inhalt', contact: 'Kontakt', imprint: 'Impressum', sitePrivacy: 'Datenschutz', language: 'Sprache', contents: 'Inhalt', footer: 'Fußzeile', theme: 'Dunkel oder hell' },
  es: { skip: 'Ir al contenido', contact: 'Contacto', imprint: 'Aviso legal', sitePrivacy: 'Privacidad', language: 'Idioma', contents: 'Contenido', footer: 'Pie de página', theme: 'Oscuro o claro' },
  fr: { skip: 'Aller au contenu', contact: 'Contact', imprint: 'Mentions légales', sitePrivacy: 'Confidentialité', language: 'Langue', contents: 'Sommaire', footer: 'Pied de page', theme: 'Sombre ou clair' },
  ja: { skip: '本文へ', contact: 'お問い合わせ', imprint: '運営者情報', sitePrivacy: 'プライバシー', language: '言語', contents: '目次', footer: 'フッター', theme: 'ダーク／ライト' },
};

export const HOME = {
  en: { title: 'Apps', docs: { privacy: 'Privacy', terms: 'Terms', deletion: 'Deletion', accessibility: 'Accessibility', csae: 'Child safety', help: 'Help', impressum: 'Legal notice' } },
  de: { title: 'Apps', docs: { privacy: 'Datenschutz', terms: 'Bedingungen', deletion: 'Löschung', accessibility: 'Barrierefreiheit', csae: 'Kinderschutz', help: 'Hilfe', impressum: 'Impressum' } },
};

export const SUPPORT = {
  en: {
    title: 'Contact', copy: 'Copy', copied: 'Copied',
    reasons: [
      { title: 'App support', hint: 'App, platform, version, problem', subject: 'App support', body: 'App: \nPlatform: \nApp version: \nProblem: ' },
      { id: 'privacy-requests', title: 'Privacy request', hint: 'App and request', subject: 'Privacy request', body: 'App: \nRequest: ' },
      { id: 'safety-reports', title: 'Safety report', hint: 'App and where it appears', subject: 'Safety report', body: 'App: \nWhere: \nWhat: ' },
      { id: 'accessibility-feedback', title: 'Accessibility', hint: 'App, screen, assistive technology', subject: 'Accessibility', body: 'App: \nScreen: \nAssistive technology: \nWhat happened: ' },
    ],
  },
  de: {
    title: 'Kontakt', copy: 'Kopieren', copied: 'Kopiert',
    reasons: [
      { title: 'Hilfe zur App', hint: 'App, Plattform, Version, Problem', subject: 'App-Hilfe', body: 'App: \nPlattform: \nApp-Version: \nProblem: ' },
      { id: 'privacy-requests', title: 'Datenschutzanfrage', hint: 'App und Anliegen', subject: 'Datenschutzanfrage', body: 'App: \nAnliegen: ' },
      { id: 'safety-reports', title: 'Sicherheitsmeldung', hint: 'App und Fundstelle', subject: 'Sicherheitsmeldung', body: 'App: \nWo: \nWas: ' },
      { id: 'accessibility-feedback', title: 'Barrierefreiheit', hint: 'App, Bildschirm, Hilfsmittel', subject: 'Barrierefreiheit', body: 'App: \nBildschirm: \nHilfsmittel: \nWas ist passiert: ' },
    ],
  },
};
