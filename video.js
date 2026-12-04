const video = document.querySelector('#code2city-video');
const status = document.querySelector('#video-status');
const fallback = document.querySelector('#video-fallback');
const partCount = 10;
const originalSize = 22816565;

async function loadVideo() {
  status.textContent = 'Loading video…';
  status.hidden = false;

  try {
    const parts = await Promise.all(Array.from({ length: partCount }, async (_, index) => {
      const part = String(index + 1).padStart(2, '0');
      const response = await fetch(`assets/media/Code2City/${part}.part`);
      if (!response.ok) throw new Error(`Video segment ${part}: ${response.status}`);
      return response.arrayBuffer();
    }));
    const file = new Blob(parts, { type: 'video/mp4' });
    if (file.size !== originalSize) throw new Error('Unexpected video size');
    video.src = URL.createObjectURL(file);
    status.hidden = true;
  } catch {
    status.textContent = 'The video could not be loaded.';
    fallback.hidden = false;
  }
}

const observer = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  observer.disconnect();
  loadVideo();
}, { rootMargin: '400px' });

observer.observe(video);
