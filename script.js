(function () {
  const data = window.WEIJIAN_DATA;
  if (!data) return;

  const yearEl = document.getElementById('year-now');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  document.getElementById('person-en').textContent = data.nameEn;
  document.getElementById('person-cn').textContent = data.nameCn;
  document.getElementById('person-tagline').textContent = data.tagline;
  document.getElementById('person-tagline-en').textContent = data.taglineEn;
  document.getElementById('person-bio').innerHTML = data.bio.map((p) => `<p>${p}</p>`).join('');

  const focusEl = document.getElementById('focus-list');
  if (focusEl) {
    focusEl.innerHTML = data.focus
      .map(
        (item) => `
      <div class="ledger-item">
        <dt>${item.label}</dt>
        <dd>${item.value}</dd>
      </div>`
      )
      .join('');
  }

  const projectsEl = document.getElementById('projects-list');
  const modal = document.getElementById('reader-modal');
  const rMeta = document.getElementById('reader-meta');
  const rTitle = document.getElementById('reader-title');
  const rBody = document.getElementById('reader-body');

  function openItem(item) {
    if (!modal || !item) return;
    rMeta.textContent = `${item.year} · ${item.tag}`;
    rTitle.textContent = item.title;
    rBody.innerHTML = item.content.map((p) => `<p>${p}</p>`).join('');
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeItem() {
    if (!modal) return;
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  if (projectsEl) {
    projectsEl.innerHTML = data.projects
      .map(
        (item) => `
      <button type="button" class="note-row" data-item-id="${item.id}">
        <div class="note-meta">
          <span class="note-date">${item.year}</span>
          <span class="note-tag">${item.tag}</span>
        </div>
        <div>
          <h3 class="note-title">${item.title}</h3>
          <p class="note-excerpt">${item.excerpt}</p>
        </div>
        <span class="note-arrow">展开 &rarr;</span>
      </button>`
      )
      .join('');

    projectsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-item-id]');
      if (!btn) return;
      const found = data.projects.find((p) => p.id === btn.dataset.itemId);
      if (found) openItem(found);
    });
  }

  document.getElementById('reader-close')?.addEventListener('click', closeItem);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeItem();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hasAttribute('hidden')) closeItem();
  });
})();
