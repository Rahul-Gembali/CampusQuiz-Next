// One immutable submission per exam version and roll number on this browser.
// The delivery state is committed with the attempt, before making a network call.
const Journal = (() => {
  let db, rows = [];
  const key = a => JSON.stringify([a.quizId, String(a.rollNo).trim().toUpperCase()]);
  const legacy = ['campusquiz_next_test_attempts','campusquiz_next_attempts'];
  function transact(mode, fn) {
    return new Promise((resolve,reject) => {
      const tx = db.transaction('results',mode);
      const table = tx.objectStore('results');
      let value;
      tx.oncomplete = () => resolve(value);
      tx.onabort = () => reject(tx.error || new Error('Storage unavailable'));
      try { fn(table, v => { value = v; }); }
      catch (e) { tx.abort(); reject(e); }
    });
  }
  async function refresh() {
    if (db) rows = await transact('readonly',(t,done) => {
      const req = t.getAll();
      req.onsuccess = () => done(req.result.sort((a,b)=>Date.parse(b.timestamp)-Date.parse(a.timestamp)));
    });
  }
  async function open() {
    try {
      rows = JSON.parse(localStorage.getItem(legacy[0]) || localStorage.getItem(legacy[1]) || '[]');
      if (!Array.isArray(rows)) rows = [];
    } catch { rows = []; }
    try {
      db = await new Promise((resolve,reject) => {
        const req = indexedDB.open('campusquiz-next-results',1);
        req.onupgradeneeded = () => req.result.createObjectStore('results',{keyPath:'localId'});
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
        req.onblocked = () => reject(new Error('Close other CampusQuiz tabs'));
      });
      if (rows.length) {
        await transact('readwrite', t => {
          for (const row of rows) {
            const localId = row.localId || JSON.stringify([key(row),row.timestamp]);
            const existing = t.get(localId);
            existing.onsuccess = () => { if (!existing.result) t.put({...row,localId}); };
          }
        });
      }
      await refresh();
      legacy.forEach(k=>localStorage.removeItem(k));
    } catch (error) {
      console.warn('Using limited browser storage',error);
      if (db) { await refresh(); }
    }
  }
  function fallback(next) {
    localStorage.setItem(legacy[0], JSON.stringify(next));
    rows = next;
  }
  async function add(row) {
    const localId = key(row);
    row = {...row,localId};
    const existing = rows.find(a=>key(a)===localId);
    if (existing) return existing;
    if (!db) { fallback([row,...rows]); return row; }
    const stored = await transact('readwrite',(t,done)=>{
      const read = t.get(localId);
      read.onsuccess = () => {
        if (!read.result) t.add(row);
        done(read.result || row);
      };
    });
    rows = [stored,...rows.filter(a=>a.localId!==localId)];
    return stored;
  }
  async function update(changes, deliveryOnly=false) {
    const merge = (old, next) => deliveryOnly ? {...old,delivery:next.delivery} : {...next,delivery:old.delivery};
    if (!db) {
      const byId = new Map(changes.map(a=>[a.localId || key(a),a]));
      fallback(rows.map(a=>byId.has(a.localId || key(a)) ? merge(a,byId.get(a.localId || key(a))) : a));
      return;
    }
    await transact('readwrite', t=>{
      for (const row of changes) {
        const read = t.get(row.localId);
        read.onsuccess = () => { if (read.result) t.put(merge(read.result,row)); };
      }
    });
    await refresh();
  }
  async function clear() {
    if (db) await transact('readwrite', t=>t.clear());
    legacy.forEach(k=>localStorage.removeItem(k));
    rows = [];
  }
  return {open,refresh,add,update,clear,list:()=>rows.slice()};
})();
