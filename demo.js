// The highlight on this page can be settled like one in the app.
const demo = document.getElementById('demo');
const words = demo.querySelector('.words');
const said = demo.querySelector('[role=status]');
const again = demo.querySelector('.again');
const start = { words: words.textContent, said: said.textContent };

function show(settled, text) {
  demo.classList.toggle('settled', settled);
  words.textContent = text;
  said.textContent = settled ? 'Settled. In the app, ⌘Z brings the highlight back.' : start.said;
  again.hidden = !settled;
}

demo.querySelectorAll('.panel button').forEach((button) => {
  button.addEventListener('click', () => {
    show(true, button.dataset.words);
    again.focus();
  });
});
again.addEventListener('click', () => {
  show(false, start.words);
  demo.querySelector('.panel button').focus();
});
