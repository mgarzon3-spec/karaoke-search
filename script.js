const form = document.querySelector('form');
const input = form.querySelector('input');
const clearButton = form.querySelector('[type="button"]');

function updateField() {
  clearButton.hidden = !input.value;
  input.setCustomValidity(input.value.trim() ? '' : 'Escribe una canción o un artista.');
}

input.addEventListener('input', updateField);
clearButton.addEventListener('click', () => {
  input.focus();
  input.value = '';
  updateField();
});
updateField();

form.addEventListener('submit', event => {
  event.preventDefault();
  const term = input.value.trim();
  if (!term) return;

  const url = new URL('https://www.youtube.com/results');
  url.searchParams.set('search_query', term + ' karaoke');
  window.open(url.href, '_blank', 'noopener,noreferrer');
});

// Curvas decorativas que se cruzan en la parte inferior.
const waves = document.querySelector('.waves g');
for (let i = 0; i < 36; i++) {
  const line = document.createElementNS(waves.namespaceURI, 'path');
  line.setAttribute('d', `M0 ${45 + i * 4}
    C300 ${-65 + i * 6} 430 ${270 - i * 4} 720 ${160 + i}
    S1160 ${-50 + i * 7} 1440 ${70 + i * 3}`);
  line.setAttribute('opacity', 0.48 - i * 0.012);
  waves.append(line);
}
