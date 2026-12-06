// Site copy and the app list. Legal wording never lives here; it comes from the
// documents themselves.
export const DOC_ORDER = ['privacy', 'terms', 'deletion', 'accessibility', 'csae', 'help', 'impressum'];

export const APPS = [
  {
    id: 'exactake', name: 'Exactake', store: null,
    summary: {
      en: 'Calorie and nutrient tracker for iOS and Android that shows where every number comes from.',
      de: 'Kalorien- und Nährstoff-Tracker für iOS und Android, der zeigt, woher jede Zahl kommt.',
    },
  },
  {
    id: 'neonroutine', name: 'NeonRoutine', store: 'https://apps.apple.com/app/neonroutine/id6760037822',
    summary: {
      en: 'Cyberpunk habit tracker: finished tasks earn XP, build streaks and charge the System Core.',
      de: 'Cyberpunk-Habit-Tracker: Erledigte Aufgaben bringen XP, bauen Serien auf und laden den System Core.',
    },
  },
  {
    id: 'kalvenda', name: 'Kalvenda', store: 'https://apps.apple.com/app/kalvenda/id6760579319',
    summary: {
      en: 'Group planner for events, member roles, invites and alerts.',
      de: 'Gruppenplaner für Termine, Rollen, Einladungen und Hinweise.',
    },
  },
];

const ui = (o) => o;
export const UI = {
  en: ui({ skip: 'Skip to content', nav: 'Main navigation', apps: 'Apps and documents', contact: 'Contact', theme: 'Switch between dark and light', footer: 'Footer', imprint: 'Legal notice', sitePrivacy: 'Website privacy', language: 'Language', status: 'Last updated', length: 'Length', sections: 'sections', contents: 'Contents', moreDocs: 'More documents', sectionLink: 'Link to section' }),
  de: ui({ skip: 'Zum Inhalt springen', nav: 'Hauptnavigation', apps: 'Apps und Dokumente', contact: 'Kontakt', theme: 'Zwischen Dunkel und Hell wechseln', footer: 'Fußzeile', imprint: 'Impressum', sitePrivacy: 'Website-Datenschutz', language: 'Sprache', status: 'Stand', length: 'Umfang', sections: 'Abschnitte', contents: 'Inhalt', moreDocs: 'Weitere Dokumente', sectionLink: 'Link zum Abschnitt' }),
  es: ui({ skip: 'Saltar al contenido', nav: 'Navegación principal', apps: 'Apps y documentos', contact: 'Contacto', theme: 'Cambiar entre oscuro y claro', footer: 'Pie de página', imprint: 'Aviso legal', sitePrivacy: 'Privacidad del sitio web', language: 'Idioma', status: 'Última actualización', length: 'Extensión', sections: 'secciones', contents: 'Contenido', moreDocs: 'Más documentos', sectionLink: 'Enlace a la sección' }),
  fr: ui({ skip: 'Aller au contenu', nav: 'Navigation principale', apps: 'Apps et documents', contact: 'Contact', theme: 'Basculer entre sombre et clair', footer: 'Pied de page', imprint: 'Mentions légales', sitePrivacy: 'Confidentialité du site', language: 'Langue', status: 'Dernière mise à jour', length: 'Longueur', sections: 'sections', contents: 'Sommaire', moreDocs: 'Autres documents', sectionLink: 'Lien vers la section' }),
  ja: ui({ skip: '本文へ移動', nav: 'メインナビゲーション', apps: 'アプリと文書', contact: 'お問い合わせ', theme: 'ダークとライトを切り替え', footer: 'フッター', imprint: '運営者情報', sitePrivacy: 'ウェブサイトのプライバシー', language: '言語', status: '最終更新', length: '分量', sections: 'セクション', contents: '目次', moreDocs: 'その他の文書', sectionLink: 'セクションへのリンク' }),
};

const docsEn = { privacy: 'Privacy', terms: 'Terms', deletion: 'Deletion', accessibility: 'Accessibility', csae: 'Child safety', help: 'Help', impressum: 'Legal notice' };
const docsDe = { privacy: 'Datenschutz', terms: 'Bedingungen', deletion: 'Löschung', accessibility: 'Barrierefreiheit', csae: 'Kinderschutz', help: 'Hilfe', impressum: 'Impressum' };

export const HOME = {
  en: {
    pageTitle: 'Apps and documents', title: 'The fine print, in large type.',
    lead: 'Privacy policies, terms and legal notices for the apps by Timon Polley. Pick an app, a document and a language.',
    matrixTitle: 'Documents by app', app: 'App', docs: docsEn, none: 'Not needed', store: 'App Store', soon: 'Not yet in the stores',
    note: 'Every language code opens that document directly. A dash means the app has no such document.',
    contactTitle: 'Something missing or unclear?', contactText: 'Support, data requests, accessibility feedback and safety reports all go to one address.', contactCta: 'Contact',
  },
  de: {
    pageTitle: 'Apps und Dokumente', title: 'Das Kleingedruckte, groß geschrieben.',
    lead: 'Datenschutzerklärungen, Bedingungen und Impressum für die Apps von Timon Polley. Wähle App, Dokument und Sprache.',
    matrixTitle: 'Dokumente nach App', app: 'App', docs: docsDe, none: 'Nicht nötig', store: 'App Store', soon: 'Noch nicht in den Stores',
    note: 'Jedes Sprachkürzel öffnet das Dokument direkt. Ein Strich heißt: Für diese App gibt es das Dokument nicht.',
    contactTitle: 'Fehlt etwas oder ist etwas unklar?', contactText: 'Hilfe, Datenanfragen, Rückmeldungen zur Barrierefreiheit und Sicherheitsmeldungen gehen an eine Adresse.', contactCta: 'Kontakt',
  },
};

export const SUPPORT = {
  en: {
    pageTitle: 'Contact', title: 'One address for everything.',
    lead: 'Help with an app, a data request, an accessibility barrier or a safety concern. Each button opens an email with the right details prepared.',
    reasonsLabel: 'Reasons to write',
    reasons: [
      { title: 'App support', text: 'Name the app, platform and version, and describe the steps that lead to the problem.', cta: 'Write support email', subject: 'App support - APP NAME', body: 'App: \nPlatform: \nApp version: \nShort description: ' },
      { id: 'privacy-requests', title: 'Privacy or data request', text: 'Name the app and what you ask for. We only ask for proof of identity when it is needed.', cta: 'Write privacy email', subject: 'Privacy or data request - APP NAME', body: 'App: \nRequest type: ' },
      { id: 'safety-reports', title: 'Child safety or abuse report', text: 'For Kalvenda: describe briefly where the content or behaviour appears.', cta: 'Write safety email', subject: 'Safety report - APP NAME', body: 'App: \nWhere the issue appears: \nShort description: ' },
      { id: 'accessibility-feedback', title: 'Accessibility feedback', text: 'Name the screen, your assistive technology, what you expected and what stopped you.', cta: 'Write feedback email', subject: 'Accessibility feedback - APP NAME', body: 'App: \nScreen: \nAssistive technology: \nWhat happened: ' },
    ],
  },
  de: {
    pageTitle: 'Kontakt', title: 'Eine Adresse für alles.',
    lead: 'Hilfe zu einer App, eine Datenanfrage, eine Barriere oder ein Sicherheitshinweis. Jeder Knopf öffnet eine E-Mail mit den passenden Angaben.',
    reasonsLabel: 'Anlässe',
    reasons: [
      { title: 'Hilfe zur App', text: 'Nenne App, Plattform und Version und beschreibe die Schritte bis zum Problem.', cta: 'Hilfe-Mail schreiben', subject: 'App-Hilfe - APP-NAME', body: 'App: \nPlattform: \nApp-Version: \nKurzbeschreibung: ' },
      { id: 'privacy-requests', title: 'Datenschutz- oder Datenanfrage', text: 'Nenne die App und dein Anliegen. Einen Identitätsnachweis erbitten wir nur, wenn er nötig ist.', cta: 'Datenschutz-Mail schreiben', subject: 'Datenschutzanfrage - APP-NAME', body: 'App: \nAnliegen: ' },
      { id: 'safety-reports', title: 'Kinderschutz oder Missbrauch melden', text: 'Für Kalvenda: Beschreibe kurz, wo der Inhalt oder das Verhalten auftritt.', cta: 'Meldung schreiben', subject: 'Sicherheitsmeldung - APP-NAME', body: 'App: \nWo es auftritt: \nKurzbeschreibung: ' },
      { id: 'accessibility-feedback', title: 'Rückmeldung zur Barrierefreiheit', text: 'Nenne den Bildschirm, dein Hilfsmittel, was du erwartet hast und was dich aufgehalten hat.', cta: 'Rückmeldung schreiben', subject: 'Barrierefreiheit - APP-NAME', body: 'App: \nBildschirm: \nHilfsmittel: \nWas ist passiert: ' },
    ],
  },
};
