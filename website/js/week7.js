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


document.addEventListener('DOMContentLoaded', () => {
    const cisa = document.getElementById('cisa');
    if (!cisa) return;

    cisa.innerHTML = `
        <h1>CISA</h1>

            <article>
                <h2>Drupal Core Installer Access Bypass</h2>
                <p>
                    <a href="https://www.cve.org/CVERecord?id=CVE-2026-136716">[CVE-2026-136716]</a><br>
                    <a href="https://www.drupal.org/sa-core-2026-019">Some more info about this vulnerability</a><br>
                    Published: 25.11.2026<br>
                    Exploited since: 19.11.2026<br>
                    Added to CISA KEV: 27.11.2026<br>
                    Fix available since: 25.11.2026<br>

                </p>

                <h3>What kind of vulnerability is it?</h3>
                <p>

                    This is an access bypass vulnerability in Drupal core installer,
                    caused by an improper check for unusual or incomplete installation states.
                    On a Linux web server running Drupal,
                    an unauthenticated attacker could reach or resume the installation flow on a site left in an
                    incomplete install state and take over the Drupal site.

                </p>

                <h3>Publication and active exploitation</h3>
                <p>

                    The vulnerability was disclosed by Drupal on 25.11.2026,
                    with exploitation noticed on live websites on 19.11.2026.
                    CISA added it to the KEV catalog on 27.11.2026.

                </p>

                <h3>When the fix became available:</h3>
                <p>

                    Fixes became available on November 25, 2026, in Drupal core versions 10.6.23, 11.3.23, and 11.4.14

                </p>

            </article>
            <br>
            <article>
                <h2>Linux Kernel Vulnerability</h2>
                
                <p>
                    <a href="https://www.cve.org/CVERecord?id=CVE-2025-39682">[CVE-2025-39682]</a><br>
                    CVSS: 9.8 <br> 
                    Published: 5.9.2025 <br> 
                    Added to CISA KEV: 18.9.2026<br>
                    Fix available: Kernel security updates 
                </p>
                
                <h3>What kind of vulnerability is it?</h3>
                <p>

                    This is a critical vulnerability in the Linux kernel's TLS receive path caused by an improper
                    check for unusual or exceptional conditions when handling TLS receive data. 
                    On a Linux server using kernel-level TLS, 
                    specially crafted TLS traffic can disrupt kernel handling and lead to denial of service or broader system-level impact.
                
                </p>

                <h3>Publication and active exploitation</h3>
                <p>
                
                    The vulnerability was published in 5.9.2025. 
                    CISA added it to the KEV catalog on 18.9.2026, 
                    due to active exploitation.
                
                </p>

                <h3>When the fix became available</h3>
                <p>
                
                    Fixes became available through Linux kernel updates and distribution kernel packages, with updated
                    security advisories issued alongside the September 2026 KEV listing.
                
                </p>

            </article>
    `;
});

document.addEventListener('DOMContentLoaded', () => {
    const node = document.getElementById('node');
    if (!node) return;

    node.innerHTML = `
        <h1>Node & Nginx</h1>
        <article>
                <h2>Node.js vulnerability</h2>

                <p>
                    <a href="https://www.cvedetails.com/cve/CVE-2026-111497/">
                        [CVE-2026-111497]
                    </a>
                    <br>
                    CVSS Max: 9.8 | Avg 9.1<br>
                    Published: 22.10.2026<br>
                    This vulnerability is known exploited.

                </p>

                <p>

                    This vulnerability is related to out of bounds memory writing or more commonly, buffer overflow.
                    It's related to brotli decoder which is used by node.js. Issue is; there is an unchecked return
                    value,
                    which allows for various interactions with vulnerable systems.

                </p>

                <p>

                    This allows attacker to cause DoS attacks,
                    it also allows attacker to read memory contents or corrupt it
                    and potentially remotely execute code with brottli compresssed stream.

                </p>
            </article>
            <br>
            <article>
                <h2>Nginx vulnerability</h2>

                <p>

                    <a href="https://www.cvedetails.com/cve/CVE-2026-123007/">
                        [CVE-2026-123007]
                    </a>
                    <br>
                    CVSS Max: 9.2 | Avg 8.4<br>
                    Published: 18.11.2026

                </p>

                <p>

                    This vulnerability affects Nginx configurations using HTTP/2
                    and involves an HTTP/2 flow-control issue that can result in a heap buffer overflow.
                    It typically causes a worker crash,
                    and memory corruption can make exploitation easier, especially
                    if ASLR (Address Space Layout Randomization) is disabled.

                </p>

                <p>

                    This allows an attacker to crash an Nginx worker process, corrupt its memory,
                    or potentially execute code remotely within the worker process context.
                    It affects the Nginx data plane.

                </p>

            </article>
    `;
});