/*
 * Optional enhancements. Without JavaScript, videos show a poster with
 * native controls and BibTeX entries are plain text.
 */

const live = document.querySelector<HTMLElement>('[data-live]');
const announce = (message: string) => {
  if (live) live.textContent = message;
};

/* ---------- Research video: muted loop, only while visible ---------- */

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

type VideoState = { video: HTMLVideoElement; button: HTMLButtonElement; visible: boolean; wanted: boolean };
const videos: VideoState[] = [];

const sync = (s: VideoState) => {
  if (s.visible && s.wanted) {
    s.video.play().catch(() => {
      s.wanted = false;
      render(s);
    });
  } else if (!s.video.paused) {
    s.video.pause();
  }
};

const render = (s: VideoState) => {
  s.button.dataset.state = s.wanted ? 'playing' : 'paused';
};

for (const figure of document.querySelectorAll<HTMLElement>('[data-media-video]')) {
  const video = figure.querySelector('video');
  const button = figure.querySelector<HTMLButtonElement>('[data-video-toggle]');
  if (!video || !button) continue;

  video.controls = false;
  const state: VideoState = { video, button, visible: false, wanted: !(reducedMotion.matches || saveData) };
  videos.push(state);
  render(state);

  button.addEventListener('click', () => {
    state.wanted = !state.wanted;
    render(state);
    if (state.wanted && !state.visible) state.visible = true;
    sync(state);
  });
}

if (videos.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const s = videos.find((v) => v.video === entry.target);
        if (!s) continue;
        s.visible = entry.isIntersecting;
        sync(s);
      }
    },
    { threshold: 0.35 },
  );
  for (const s of videos) observer.observe(s.video);

  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    for (const s of videos) {
      s.wanted = false;
      render(s);
      sync(s);
    }
  });
}

/* ---------- Copy BibTeX ---------- */

for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  button.addEventListener('click', async () => {
    const code = button.parentElement?.querySelector('code');
    if (!code) return;
    const text = [...code.querySelectorAll('.ln')].map((l) => l.textContent).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = 'Copied';
      announce('BibTeX copied to clipboard');
    } catch {
      button.textContent = 'Select and copy';
    }
    window.setTimeout(() => (button.textContent = 'Copy'), 2000);
  });
}
