async function loadGallery(dir, targetId) {
  const container = document.getElementById(targetId);
  if (!container) return;

  const normalizedDir = dir.endsWith('/') ? dir : `${dir}/`;

  try {
    const res = await fetch(normalizedDir);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const entries = await res.json();

    entries
      .filter(
        (item) =>
          item.type === 'file' &&
          /\.(png|jpe?g|webp|gif)$/i.test(item.name)
      )
      .sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { numeric: true })
      )
      .forEach((item) => {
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
    console.error('gallery load failure:', err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadGallery('../images/nftables/', 'nft-gallery');
  loadGallery('../images/apparmor/', 'apparmor-gallery');
});