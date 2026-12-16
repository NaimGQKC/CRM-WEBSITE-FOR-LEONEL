/* Screens only. Reads and writes go through CRMStore (js/store.js). */
(function () {
  const S = window.CRMStore;
  const view = document.getElementById('view');
  const top = document.getElementById('top');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cls = s => s.toLowerCase().replace(/\s+/g, '-');
  const state = { type: 'All', stage: 'All', q: '' };
  let toastTimer;

  function toast(msg) {
    const t = document.getElementById('toast'); t.textContent = msg; t.style.display = 'block';
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.style.display = 'none', 2000);
  }
  const pill = stage => `<span class="pill ${cls(stage)}">${esc(stage)}</span>`;
  const dueLine = c => c.followUp && c.followUp <= S.addDays(0) ? `<div class="due">Follow up ${c.followUp === S.addDays(0) ? 'today' : 'overdue'}</div>` : '';

  /* ---------- Screen 1: people list ---------- */
  function listScreen() {
    const people = S.list(state);
    top.innerHTML = `
      <div class="top-row"><h1>Leonel · Contacts</h1><span class="count">${S.dueCount()} to follow up</span></div>
      <input class="search" id="q" type="search" placeholder="Search name, phone or purpose" value="${esc(state.q)}">
      <div class="chips">
        ${['All', ...S.TYPES].map(t => `<button class="chip ${state.type === t ? 'on' : ''}" data-type="${esc(t)}">${esc(t)}</button>`).join('')}
        <select class="chip" id="stage" style="padding-right:8px">
          ${['All', ...S.STAGES].map(s => `<option value="${s}" ${state.stage === s ? 'selected' : ''}>${s === 'All' ? 'Any stage' : s}</option>`).join('')}
        </select>
      </div>`;
    view.innerHTML = `
      <div class="count">${people.length} ${people.length === 1 ? 'person' : 'people'}</div>
      ${people.map(c => `
        <a class="person" href="#/c/${c.id}">
          <div class="row1"><div><div class="name">${esc(c.name)}</div><div class="purpose">${esc(c.type)} · ${esc(c.purpose)}</div></div>${pill(c.stage)}</div>
          <div class="purpose" style="color:var(--accent);font-weight:600">${esc(c.phone)}</div>
          ${c.notes[0] ? `<div class="note">${esc(c.notes[0].text)}</div>` : ''}
          ${dueLine(c)}
        </a>`).join('') || '<div class="empty">No one matches. Try another filter.</div>'}
      <div class="foot">
        <button data-act="export">Export CSV</button> · <button data-act="reset">Reset demo</button>
      </div>
      <button class="fab" data-act="new">+ Add</button>`;
  }

  /* ---------- Screen 2: one person ---------- */
  function detailScreen(id) {
    const c = S.get(id);
    if (!c) { top.innerHTML = '<h1>Not found</h1>'; view.innerHTML = '<a href="#/">Back</a>'; return; }
    top.innerHTML = `<div class="top-row"><a class="btn ghost" href="#/">← All</a><h2 style="font-size:19px">${esc(c.name)}</h2><span></span></div>`;
    view.innerHTML = `
      <div class="card">
        <a class="btn primary block" href="tel:${S.digits(c.phone)}" style="min-height:56px;font-size:18px">Call ${esc(c.phone)}</a>
        <label class="label">Stage</label>
        <select data-field="stage">${S.STAGES.map(s => `<option ${s === c.stage ? 'selected' : ''}>${s}</option>`).join('')}</select>
        <label class="label">Type</label>
        <select data-field="type">${S.TYPES.map(t => `<option ${t === c.type ? 'selected' : ''}>${t}</option>`).join('')}</select>
        <label class="label">What they want</label>
        <input data-field="purpose" value="${esc(c.purpose)}">
        <label class="label">Follow up on</label>
        <input type="date" data-field="followUp" value="${esc(c.followUp)}">
      </div>
      <div class="card">
        <label class="label" style="margin-top:0">Add a note</label>
        <textarea id="note" placeholder="What happened? What's next?"></textarea>
        <button class="btn primary block" style="margin-top:10px" data-act="note" data-id="${c.id}">Save note</button>
        <ul class="notes" style="margin-top:14px">
          ${c.notes.map(n => `<li>${esc(n.text)}<small>${esc(n.at)}</small></li>`).join('') || '<li class="empty" style="border:0">No notes yet.</li>'}
        </ul>
      </div>`;
    view.dataset.id = c.id;
  }

  /* ---------- Screen 3: add a person ---------- */
  function newScreen() {
    top.innerHTML = `<div class="top-row"><a class="btn ghost" href="#/">Cancel</a><h2 style="font-size:19px">New person</h2><span></span></div>`;
    view.innerHTML = `
      <div class="card">
        <label class="label" style="margin-top:0">Name</label><input id="n-name" autocomplete="off">
        <label class="label">Phone</label><input id="n-phone" type="tel" inputmode="tel">
        <label class="label">Type</label>
        <select id="n-type">${S.TYPES.map(t => `<option>${t}</option>`).join('')}</select>
        <label class="label">What they want</label><input id="n-purpose" placeholder="e.g. 3-bed condo, under $600k">
        <label class="label">First note (optional)</label><textarea id="n-note"></textarea>
        <div id="n-err"></div>
        <button class="btn primary block" style="margin-top:16px;min-height:56px" data-act="save-new">Save</button>
      </div>`;
  }

  /* ---------- Router ---------- */
  function route() {
    const h = location.hash || '#/';
    const m = h.match(/^#\/c\/(.+)$/);
    if (h === '#/new') newScreen();
    else if (m) detailScreen(m[1]);
    else listScreen();
    window.scrollTo(0, 0);
  }

  /* ---------- Events ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-type],[data-act]');
    if (!b) return;
    if (b.dataset.type) { state.type = b.dataset.type; listScreen(); return; }
    const act = b.dataset.act;
    if (act === 'new') { location.hash = '#/new'; return; }
    if (act === 'note') {
      const txt = document.getElementById('note').value;
      if (!txt.trim()) return toast('Write a note first');
      S.addNote(b.dataset.id, txt); toast('Note saved'); detailScreen(b.dataset.id); return;
    }
    if (act === 'save-new') {
      const v = id => document.getElementById(id).value;
      if (!v('n-name').trim() || !S.digits(v('n-phone'))) {
        document.getElementById('n-err').innerHTML = '<div class="err">Name and phone are needed.</div>'; return;
      }
      const dup = S.list({ q: S.digits(v('n-phone')) }).find(c => S.digits(c.phone) === S.digits(v('n-phone')));
      if (dup) { document.getElementById('n-err').innerHTML = `<div class="err">${esc(dup.name)} already has this number. <a href="#/c/${dup.id}">Open them</a></div>`; return; }
      const r = S.add({ name: v('n-name'), phone: v('n-phone'), type: v('n-type'), purpose: v('n-purpose'), note: v('n-note'), source: 'Manual' });
      toast('Saved ' + r.contact.name); location.hash = '#/c/' + r.contact.id; return;
    }
    if (act === 'export') {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([S.toCSV()], { type: 'text/csv' })); a.download = 'leonel-contacts.csv'; a.click(); return;
    }
    if (act === 'reset') { if (confirm('Reset demo data?')) { S.reset(); toast('Demo reset'); listScreen(); } }
  });

  document.addEventListener('change', e => {
    if (e.target.id === 'stage') { state.stage = e.target.value; listScreen(); return; }
    const f = e.target.dataset.field;
    if (f && view.dataset.id) { S.update(view.dataset.id, f, e.target.value); toast('Saved'); }
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'q') {
      state.q = e.target.value; const pos = e.target.selectionStart;
      listScreen(); const q = document.getElementById('q'); q.focus(); q.setSelectionRange(pos, pos);
    }
  });

  window.addEventListener('hashchange', route);
  route();
})();
