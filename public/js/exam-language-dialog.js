import { examLinkLanguages, examLinkLanguage, examLinkPath } from "./home-shared.js";

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

const languageDialogCopy = {
  en: ['Language unavailable', 'This exam is not available in English. Select an available language to continue.', 'Available languages', 'Default', 'Continue', 'Cancel'],
  'zh-CN': ['当前语言不可用', '该考试暂不支持简体中文，请选择以下可用语言继续。', '可用语言', '默认', '继续', '取消'],
  'zh-TW': ['目前語言不可用', '此測驗暫不支援繁體中文，請選擇以下可用語言繼續。', '可用語言', '預設', '繼續', '取消'],
  fr: ['Langue non disponible', 'Cet examen n’est pas disponible en français. Sélectionnez une langue disponible pour continuer.', 'Langues disponibles', 'Par défaut', 'Continuer', 'Annuler'],
  es: ['Idioma no disponible', 'Este examen no está disponible en español. Selecciona un idioma disponible para continuar.', 'Idiomas disponibles', 'Predeterminado', 'Continuar', 'Cancelar']
};
const nativeLanguageNames = {en:'English', 'zh-CN':'简体中文', 'zh-TW':'繁體中文', fr:'Français', es:'Español'};
let languageDialog;
function showExamLanguageDialog(exam, trigger, lang) {
  const codes = examLinkLanguages(exam);
  const fallback = examLinkLanguage(exam, lang);
  if (!fallback) return;
  const [heading, message, legend, defaultLabel, proceed, cancel] = languageDialogCopy[lang] || languageDialogCopy.en;
  if (!languageDialog) {
    languageDialog = createElement('dialog', 'exam-language-dialog');
    document.body.append(languageDialog);
  }
  const dialog = languageDialog;
  dialog.replaceChildren();
  dialog.setAttribute('aria-labelledby', 'exam-language-heading');
  dialog.setAttribute('aria-describedby', 'exam-language-message');
  const form = createElement('form', 'exam-language-form');
  const close = createElement('button', 'exam-language-close', '×');
  close.type = 'button'; close.setAttribute('aria-label', cancel);
  close.onclick = () => dialog.close();
  const title = createElement('h2', '', heading); title.id = 'exam-language-heading';
  const description = createElement('p', '', message); description.id = 'exam-language-message';
  const name = createElement('p', 'exam-language-name', exam.title);
  const fields = createElement('fieldset'); fields.append(createElement('legend', '', legend));
  for (const code of codes) {
    const label = createElement('label', 'exam-language-option');
    const radio = createElement('input'); radio.type = 'radio'; radio.name = 'exam-language-choice'; radio.value = code; radio.checked = code === fallback;
    label.append(radio, createElement('span', '', nativeLanguageNames[code]));
    if (code === fallback) label.append(createElement('small', '', defaultLabel));
    fields.append(label);
  }
  const actions = createElement('div', 'exam-language-actions');
  const cancelButton = createElement('button', 'secondary', cancel); cancelButton.type = 'button'; cancelButton.onclick = () => dialog.close();
  const continueButton = createElement('button', 'primary', proceed); continueButton.type = 'submit';
  actions.append(cancelButton, continueButton);
  form.append(close, title, description, name, fields, actions); dialog.append(form);
  form.onsubmit = event => {
    event.preventDefault();
    const chosen = new FormData(form).get('exam-language-choice');
    if (codes.includes(chosen)) location.assign(examLinkPath(exam, chosen));
  };
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  dialog.onclose = () => trigger.focus({preventScroll:true});
  dialog.showModal();
  fields.querySelector('input:checked')?.focus({preventScroll:true});
}

export function installExamLanguageDialog(lang) {
document.addEventListener('click', event => {
  const link = event.target.closest('a.catalog-exam-link[data-exam-slug]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const exam = {slug: link.dataset.examSlug, title: link.dataset.examTitle, supported_languages: link.dataset.examLanguages, default_language: link.dataset.examDefault};
  if (!exam || !examLinkLanguages(exam).length || examLinkLanguages(exam).includes(lang)) return;
  if (typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
  event.preventDefault();
  showExamLanguageDialog(exam, link, lang);
});
}
