// Videos are plain YouTube links until someone presses play, so nothing loads from YouTube before that.
document.addEventListener('click', e => {
  const a = e.target.closest('a.video');
  if (!a || a.classList.contains('on') || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&playsinline=1&rel=0`;
  f.title = a.querySelector('.cap').textContent;
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  a.classList.add('on');
  a.querySelector('.pic').replaceChildren(f);
  f.focus();
});
