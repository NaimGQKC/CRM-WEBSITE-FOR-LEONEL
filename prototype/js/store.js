/* Data layer. No HTML here, so the storage can later be swapped for a server
   without touching the screens. All names are fictional. */
(function (root) {
  const KEY = 'leonel-crm-v2';
  const TYPES = ['Buyer', 'Seller', 'Past client'];
  const STAGES = ['New', 'Talking', 'Offer', 'Closed', 'Later'];

  const pad = n => String(n).padStart(2, '0');
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };
  const digits = s => (s || '').replace(/\D/g, '');
  const uid = () => Math.random().toString(36).slice(2, 9);
  const stamp = () => new Date().toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });

  function seed() {
    const c = (name, phone, type, stage, purpose, note, followDays) => ({
      id: uid(), name, phone, type, stage, purpose, source: 'Seed',
      followUp: followDays == null ? '' : addDays(followDays),
      notes: note ? [{ at: stamp(), text: note }] : []
    });
    return { contacts: [
      c('Amélie Tremblay', '514-555-0101', 'Buyer', 'Talking', '2-bed condo, Mont-Royal, under $550k', 'Asked about Plateau listings', 0),
      c('Marc-Antoine Gagnon', '514-555-0102', 'Seller', 'Talking', 'Sell 4-plex in Rosemont', 'Wants to wait until spring', -2),
      c('Sophie Lavoie', '514-555-0103', 'Buyer', 'New', 'First home, Griffintown', 'Came from Facebook ad', null),
      c('Chantal Roy', '514-555-0105', 'Seller', 'Offer', 'Sell Rosemont duplex', 'Offer $845k, answer needed', 0),
      c('Julien Bédard', '514-555-0106', 'Past client', 'Later', 'Closed Griffintown condo in Oct', 'Happy, ask for Google review', 7),
      c('Priya Shah', '514-555-0107', 'Buyer', 'Talking', 'Condo, Vieux-Montréal', 'No answer, left voicemail', 3),
      c('Luc Pelletier', '514-555-0108', 'Seller', 'New', 'Value my condo', 'Call back Wed', 1),
      c('Nadia Haddad', '514-555-0201', 'Buyer', 'Closed', 'Bought plex in Rosemont', 'Closed in Sept', null)
    ]};
  }

  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.contacts) return s; } catch (e) {}
    const s = seed(); localStorage.setItem(KEY, JSON.stringify(s)); return s;
  }
  let db = load();
  const persist = () => localStorage.setItem(KEY, JSON.stringify(db));

  function list({ type = 'All', stage = 'All', q = '' } = {}) {
    const term = q.trim().toLowerCase(), num = digits(q);
    return db.contacts
      .filter(c => type === 'All' || c.type === type)
      .filter(c => stage === 'All' || c.stage === stage)
      .filter(c => !term || c.name.toLowerCase().includes(term) || (num && digits(c.phone).includes(num)) || c.purpose.toLowerCase().includes(term))
      .sort((a, b) => a.name.localeCompare(b.name));
  }
  const get = id => db.contacts.find(c => c.id === id);
  const dueCount = () => db.contacts.filter(c => c.followUp && c.followUp <= addDays(0)).length;
  const findDuplicate = phone => db.contacts.find(c => digits(c.phone) && digits(c.phone) === digits(phone));

  function add(data) {
    const dup = findDuplicate(data.phone);
    if (dup) return { contact: dup, duplicate: true };
    const c = { id: uid(), name: data.name.trim(), phone: data.phone.trim(), type: data.type || 'Buyer',
      stage: data.stage || 'New', purpose: (data.purpose || '').trim(), source: data.source || 'Manual',
      followUp: addDays(0), notes: data.note ? [{ at: stamp(), text: data.note.trim() }] : [] };
    db.contacts.push(c); persist();
    return { contact: c, duplicate: false };
  }
  function update(id, field, value) {
    const c = get(id); if (!c) return;
    c[field] = value; persist();
  }
  function addNote(id, text) {
    const c = get(id); if (!c || !text.trim()) return;
    c.notes.unshift({ at: stamp(), text: text.trim() }); persist();
  }
  function reset() { db = seed(); persist(); }
  function toCSV() {
    const rows = [['name', 'phone', 'type', 'stage', 'purpose', 'follow_up', 'latest_note']];
    db.contacts.forEach(c => rows.push([c.name, c.phone, c.type, c.stage, c.purpose, c.followUp, (c.notes[0] || {}).text || '']));
    return rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  }

  root.CRMStore = { TYPES, STAGES, list, get, add, update, addNote, reset, dueCount, toCSV, addDays, digits };
})(window);
