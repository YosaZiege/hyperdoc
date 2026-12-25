document.querySelectorAll('[data-tech-logo]').forEach(slot => {
  const icon = window.techImage?.(slot.dataset.techLogo);
  if (icon) slot.append(icon);
});

const recordings = document.querySelectorAll('main video');
recordings.forEach(video => {
  const update = () => {
    video.hidden = Boolean(video.error) || video.readyState < 1;
  };
  video.addEventListener('loadedmetadata', update);
  video.addEventListener('error', update);
  video.addEventListener('play', () => {
    recordings.forEach(other => {
      if (other !== video) other.pause();
    });
  });
  update();
});
