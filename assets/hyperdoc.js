(() => {
  const byId = name => document.getElementById('hd-' + name);
  const films = {
    tour: ['01 / GUIDED TOUR', 'Inside my hyperdoc', 'Follow my application from the job posting to the code behind my pitch.'],
    resume: ['02 / VIDEO RÉSUMÉ', 'Youssef Rahioui', 'From testing APIs at Sofac to building tools for code review.'],
    pitch: ['03 / PROJECT PITCH', 'GoReview AI', 'How can a review team spot complex code before it becomes harder to change?']
  };
  const player = byId('player');
  const cover = byId('cover');
  const buttons = document.querySelectorAll('[data-film]');
  function showVideo(ready) {
    cover.hidden = ready;
    player.hidden = !ready;
  }
  player.onloadedmetadata = () => showVideo(true);
  player.onerror = () => showVideo(false);
  function select(button) {
    player.pause();
    showVideo(false);
    const key = button.dataset.film;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    ['kind','title','caption'].forEach((id,i) => byId(id).textContent = films[key][i]);
    player.setAttribute('aria-label', button.textContent.trim());
    player.src = key + '.mp4';
  }
  buttons.forEach(b => b.onclick = () => select(b));
  select(buttons[0]);
  const meter = byId('meter');
  for (let i = 0; i < 11; i++) meter.append(document.createElement('i'));
  byId('toggle').onclick = () => {
    const over = meter.classList.toggle('over');
    byId('score').textContent = over ? '10 decisions + 1 = 11' : '9 decisions + 1 = 10';
    byId('result').textContent = over ? 'Review suggested. Could the discount rule move into its own function?' : 'Within the limit. No complexity warning.';
    byId('toggle').textContent = over ? 'Reset example ↺' : 'Add a decision +';
  };
})();
