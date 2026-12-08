async function fetchImageFiles(dir) {
  const normalizedDir = dir.endsWith('/') ? dir : `${dir}/`;
  const res = await fetch(normalizedDir);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const entries = await res.json();
  const files = entries
    .filter(
      (item) =>
        item.type === 'file' &&
        /\.(png|jpe?g|webp|gif)$/i.test(item.name)
    )
    .sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { numeric: true })
    );

  return { normalizedDir, files };
}

async function loadRawGallery(dir, targetId) {
  const container = document.getElementById(targetId);
  if (!container) return;

  try {
    const { normalizedDir, files } = await fetchImageFiles(dir);
    container.replaceChildren();

    if (files.length === 0) {
      container.textContent = 'No images found.';
      return;
    }

    files.forEach((item) => {
      const img = document.createElement('img');
      img.src = normalizedDir + item.name;
      img.alt = item.name;
      img.loading = 'lazy';
      img.style.maxWidth = '100%';
      img.style.display = 'block';
      img.style.margin = '12px 0';
      container.appendChild(img);
    });
  } catch (err) {
    console.error('raw gallery load failure:', err);
  }
}

async function loadCarousel(dir, targetId) {
  const root = document.getElementById(targetId);
  if (!root) return;

  const track = root.querySelector('.carousel-track');
  const prevBtn = root.querySelector('.carousel-btn.prev');
  const nextBtn = root.querySelector('.carousel-btn.next');
  const counter = root.querySelector('.carousel-counter');
  if (!track) return;

  try {
    const { normalizedDir, files } = await fetchImageFiles(dir);
    track.replaceChildren();

    if (files.length === 0) {
      if (counter) counter.textContent = 'No images found.';
      return;
    }

    let index = 0;

    files.forEach((item) => {
      const img = document.createElement('img');
      img.src = normalizedDir + item.name;
      img.alt = item.name;
      img.loading = 'eager';
      track.appendChild(img);
    });

    function updateSlide() {
      track.style.transform = `translateX(-${index * 100}%)`;
      if (counter) {
        counter.textContent = `${index + 1} / ${files.length} — ${files[index].name}`;
      }
    }

    prevBtn?.addEventListener('click', () => {
      index = (index - 1 + files.length) % files.length;
      updateSlide();
    });

    nextBtn?.addEventListener('click', () => {
      index = (index + 1) % files.length;
      updateSlide();
    });

    root.tabIndex = 0;
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        index = (index - 1 + files.length) % files.length;
        updateSlide();
      } else if (e.key === 'ArrowRight') {
        index = (index + 1) % files.length;
        updateSlide();
      }
    });

    updateSlide();
  } catch (err) {
    console.error('carousel load failure:', err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadRawGallery('/images/nftables/', 'nft-raw');
  loadRawGallery('/images/apparmor/', 'apparmor-raw');

  loadCarousel('/images/nftables/', 'nftables-carousel');
  loadCarousel('/images/apparmor/', 'apparmor-carousel');
});