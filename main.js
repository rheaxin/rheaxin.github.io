(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Pull an 11-char video ID out of any YouTube URL form, or accept a bare ID.
  function youtubeId(url) {
    if (/^[\w-]{11}$/.test(url)) return url;
    const m = String(url).match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/);
    return m ? m[1] : null;
  }

  // Identity
  document.title = `${S.name} · Portfolio`;
  $("name").textContent = S.name;
  $("tagline").textContent = S.tagline;
  $("footer-name").textContent = S.name;
  $("year").textContent = new Date().getFullYear();

  const initials = S.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2);
  const img = new Image();
  img.alt = S.name;
  img.onload = () => $("avatar").replaceChildren(img);
  img.onerror = () => ($("avatar").textContent = initials);
  img.src = S.photo;

  const links = [];
  if (S.cv) links.push(`<a href="${esc(S.cv)}" target="_blank" rel="noopener noreferrer">CV</a>`);
  if (S.linkedin) links.push(`<a href="${esc(S.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`);
  if (S.email) links.push(`<a href="mailto:${esc(S.email)}">Email</a>`);
  $("sidebar-links").innerHTML = links.join(" · ");

  // About (allows simple HTML on purpose)
  $("about-body").innerHTML = S.about.map((p) => `<p>${p}</p>`).join("");

  // Podcasts: native audio player, nothing loads until play
  $("podcasts-intro").textContent = S.podcastsIntro || "";
  $("podcasts").innerHTML = (S.podcasts || [])
    .map(
      (p) => `<article class="episode">
          <div class="episode-head">
            <span class="meta">${esc([p.episode, p.length].filter(Boolean).join(" · "))}</span>
            <h4>${esc(p.title)}</h4>
          </div>
          <audio controls preload="none" src="${esc(p.file)}"></audio>
        </article>`
    )
    .join("");

  // Videos: show the thumbnail, load the YouTube player only on click
  $("videos").innerHTML = (S.videos || [])
    .map((v) => {
      const id = youtubeId(v.url);
      const meta = [v.source, v.date].filter(Boolean).map(esc).join(" · ");
      const player = id
        ? `<button class="yt" data-id="${id}" aria-label="Play: ${esc(v.title)}"
             style="background-image:url('https://i.ytimg.com/vi/${id}/hqdefault.jpg')">
             <span class="yt-play" aria-hidden="true"></span></button>`
        : `<div class="yt yt-missing">Add a YouTube link in content.js</div>`;
      return `<article class="video">
          ${player}
          <div class="video-text">
            <h4>${esc(v.title)}</h4>
            ${meta ? `<p class="meta">${meta}</p>` : ""}
            ${v.note ? `<p>${esc(v.note)}</p>` : ""}
          </div>
        </article>`;
    })
    .join("");

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".yt[data-id]");
    if (!btn) return;
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.id}?autoplay=1&rel=0`;
    f.title = btn.getAttribute("aria-label");
    f.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin"; // YouTube error 153 without a referrer
    f.className = "yt";
    btn.replaceWith(f);
  });

  // Resources, grouped
  const card = (r) => `<a class="resource" href="${esc(r.link)}" target="_blank" rel="noopener noreferrer">
      <div class="resource-thumb">
        <img src="${esc(r.image)}" alt="" loading="lazy" onerror="this.remove()" />
      </div>
      <div class="resource-text">
        ${r.tag ? `<span class="tag">${esc(r.tag)}</span>` : ""}
        <h4>${esc(r.title)}</h4>
        ${r.note ? `<p>${esc(r.note)}</p>` : ""}
      </div>
    </a>`;
  $("resource-groups").innerHTML = (S.resourceGroups || [])
    .map(
      (g) => `<div class="group">
          <h3>${esc(g.title)}</h3>
          ${g.note ? `<p class="group-note">${esc(g.note)}</p>` : ""}
          <div class="resource-grid">${g.items.map(card).join("")}</div>
        </div>`
    )
    .join("");

  // Interests
  $("interests").innerHTML = (S.interests || [])
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
    .join("");

  // Contact
  const contact = [`<p>Email: <a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>`];
  if (S.linkedin) contact.push(`<p>LinkedIn: <a href="${esc(S.linkedin)}" target="_blank" rel="noopener noreferrer">${esc(S.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</a></p>`);
  if (S.cv) contact.push(`<p><a href="${esc(S.cv)}" target="_blank" rel="noopener noreferrer">Download CV (PDF)</a></p>`);
  $("contact-body").innerHTML = contact.join("");

  // Highlight the nav item for the section in view
  const navLinks = [...document.querySelectorAll(".nav a")];
  const obs = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
      }),
    { rootMargin: "-30% 0px -60% 0px" }
  );
  document.querySelectorAll("main section").forEach((s) => obs.observe(s));
})();
