const languageButtons = document.querySelectorAll('[data-set-language]');
const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');
const root = document.documentElement;

function setLanguage(language) {
  root.lang = language;
  root.dataset.language = language;
  for (const button of languageButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.setLanguage === language));
  }
  try {
    localStorage.setItem('iamcraft-language', language);
  } catch {
    // The page still works when storage is disabled.
  }
}

let preference = '';
try {
  preference = localStorage.getItem('iamcraft-language') ?? '';
} catch {
  // Fall back to the browser language.
}
setLanguage(['en', 'ko'].includes(preference) ? preference : navigator.language.startsWith('ko') ? 'ko' : 'en');
for (const button of languageButtons) {
  button.addEventListener('click', () => setLanguage(button.dataset.setLanguage));
}

function selectFilter(filter) {
  for (const button of filters) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  for (const card of cards) {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
  }
}
document.querySelector('.filters').hidden = false;
for (const button of filters) {
  button.addEventListener('click', () => selectFilter(button.dataset.filter));
}

function showLinkedCard() {
  const card = document.getElementById(location.hash.slice(1));
  if (card?.matches('[data-category]') && card.hidden) {
    selectFilter('all');
    card.scrollIntoView();
  }
}
window.addEventListener('hashchange', showLinkedCard);
for (const tile of document.querySelectorAll('.image-tile')) {
  tile.addEventListener('click', () => {
    const card = document.getElementById(tile.hash.slice(1));
    if (card?.hidden) selectFilter('all');
  });
}
document.getElementById('year').textContent = new Date().getFullYear();
