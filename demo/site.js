// Only the interactive showcase needs JavaScript.
const root = document.documentElement;
const sheet = document.querySelector('#slop');
const theme = document.querySelector('.theme');
const toggle = document.querySelector('#toggle');
const examples = document.querySelector('#examples');
const fields = examples.elements;
const source = document.querySelector('#source');
const magic = document.querySelector('#magic');

const dark = matchMedia('(prefers-color-scheme: dark)');
theme.setAttribute('aria-pressed', dark.matches);
theme.addEventListener('click', () => {
  const useDark = theme.getAttribute('aria-pressed') !== 'true';
  root.dataset.slopTheme = useDark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', useDark);
});
dark.addEventListener('change', () => {
  if (!root.dataset.slopTheme) theme.setAttribute('aria-pressed', dark.matches);
});

toggle.addEventListener('click', () => {
  sheet.disabled = !sheet.disabled;
  root.toggleAttribute('data-plain', sheet.disabled);
  toggle.setAttribute('aria-checked', !sheet.disabled);
});

const snippet = document.querySelector('#snippet').textContent;
const markup = examples.outerHTML.replace(/^ {6}/gm, '');
document.querySelector('#markup').textContent = snippet + '\n\n' + markup;
document.querySelector('#view').addEventListener('click', () => source.showModal());

const notice = document.querySelector('#notice');
let noticeTimer;
for (const button of document.querySelectorAll('[data-copy]')) {
  const icon = button.querySelector('use');
  let iconTimer;
  button.addEventListener('click', async () => {
    const target = document.getElementById(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(target.textContent);
      icon.setAttribute('href', '#check');
      clearTimeout(iconTimer);
      iconTimer = setTimeout(() => icon.setAttribute('href', '#copy'), 2200);
      notice.textContent = target.id === 'snippet' ? 'Link tag copied. Save slop-dropin.css next to your HTML.' : 'HTML copied!';
    } catch {
      // The browser may block clipboard access for local or insecure pages.
      target.scrollIntoView({ block: 'center' });
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      notice.textContent = 'Text selected. Press Ctrl+C or ⌘C to copy.';
    }
    (button.closest('dialog') || document.body).append(notice);
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.textContent = '', 3000);
  });
}

function updateLevel() {
  fields.percent.value = fields.level.value + '%';
  examples.querySelector('progress').value = fields.level.value;
}
fields.level.addEventListener('input', updateLevel);
examples.addEventListener('reset', () => requestAnimationFrame(updateLevel));

const pitches = [
  'Here’s a button.',
  'Unlock your potential with a smarter, faster button.',
  'Supercharge your workflow with a next-generation, AI-native button that redefines what it means to click.',
  'In today’s rapidly evolving digital landscape, let’s delve into the transformative power of seamless, hyper-personalized, button-driven experiences.'
];
examples.addEventListener('submit', event => {
  event.preventDefault();
  const name = fields.author.value.trim();
  const stars = fields.sparkles.checked ? ' ✨' : '';
  const pitch = pitches[Math.floor(fields.level.valueAsNumber / 26)];
  magic.querySelector('p').textContent = (name ? 'Hey ' + name + '! ' : '') + pitch + stars;
  magic.querySelector('small').textContent = fields.model.value + ' · ' + fields.percent.value + ' slop';
  magic.showModal();
});
