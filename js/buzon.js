/* La Senda · buzón de cartas (v81)
   Cartas de solo texto (con sellos y P. D., sin imágenes) entre Lucía y Mar y la tía Tania y los invitados
   (la abuela Teresa, la tía Arancha…). Viven en familias/{id}/cartas.
   - Se cargan solo las de los últimos 15 días, más las que alguien haya marcado como favorita.
   - Cada persona guarda hasta 20 favoritas.
   - El móvil de la familia borra cada día las de más de 15 días que nadie tiene de favorita.
   Quién es cada uno (clave): 'lucia', 'mar', 'tania' o 'i_<correo sin signos>' para los invitados. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;
  const DIAS = 15, MAX_FAV = 20, MAX_TXT = 600, MAX_PD = 90;
  LS.BUZON = { DIAS, MAX_FAV, MAX_TXT, MAX_PD };
  LS.claveInvitado = email => 'i_' + String(email || '').toLowerCase().replace(/[^a-z0-9]/g, '_');
  const limite = () => Date.now() - DIAS * 864e5;
  const limpia = c => ({
    v: 1, de: c.de, deNombre: String(c.deNombre || '').slice(0, 40), deEmail: c.deEmail || '',
    para: (c.para || []).slice(0, 2), texto: String(c.texto || '').trim().slice(0, MAX_TXT),
    sellos: (c.sellos || []).filter(k => LS.GI && LS.GI[k]).slice(0, 3), pd: String(c.pd || '').trim().slice(0, MAX_PD),
    creado: Date.now(), leida: {}, fav: [], hayFav: false
  });

  LS.crearBuzon = function (storeP) {
    const cbs = [];
    let cartas = [];
    const emit = () => cbs.forEach(cb => { try { cb(cartas); } catch (e) { console.error(e); } });
    const api = { lista: () => cartas, escuchar(cb) { cbs.push(cb); cb(cartas); } };

    /* ---------- sin Firebase: en este móvil (modo prueba) ---------- */
    if (storeP.modo !== 'firebase') {
      const K = 'la-senda-buzon';
      const leer = () => { try { return JSON.parse(localStorage.getItem(K) || '[]'); } catch (e) { return []; } };
      const guardar = L => { try { localStorage.setItem(K, JSON.stringify(L)); } catch (e) {} cargar(); };
      const cargar = () => { const t = limite(); cartas = leer().filter(c => c.creado >= t || c.hayFav); emit(); };
      api.init = () => cargar();
      api.enviar = async c => { const L = leer(); const n = Object.assign({ id: LS.uid() }, limpia(c)); L.push(n); guardar(L); return n.id; };
      api.cambiar = async (id, f) => { const L = leer(); const c = L.find(x => x.id === id); if (c) { f(c); c.hayFav = (c.fav || []).length > 0; guardar(L); } };
      api.leida = (id, yo) => api.cambiar(id, c => { c.leida = Object.assign({}, c.leida, { [yo]: Date.now() }); });
      api.favorita = (id, yo, on) => api.cambiar(id, c => { const s = new Set(c.fav || []); on ? s.add(yo) : s.delete(yo); c.fav = [...s]; });
      api.depurar = async () => { const t = limite(); guardar(leer().filter(c => c.creado >= t || c.hayFav)); };
      return api;
    }

    /* ---------- con Firebase ---------- */
    let fb, db, unsub = [];
    const col = () => fb.collection(db, 'familias', window.FAMILIA_ID || 'familia', 'cartas');
    const docu = id => fb.doc(db, 'familias', window.FAMILIA_ID || 'familia', 'cartas', id);
    let recientes = new Map(), favoritas = new Map();
    const juntar = () => { const m = new Map(recientes); favoritas.forEach((v, k) => m.set(k, v)); cartas = [...m.values()]; emit(); };
    const snapA = (dest) => snap => { dest.clear(); snap.forEach(d => dest.set(d.id, Object.assign({ id: d.id }, d.data()))); juntar(); };
    api.init = async () => {
      const A = await LS._fbArrancar(window.FIREBASE_CONFIG);
      fb = A.fb; db = A.db;
      A.onUser(u => {
        unsub.forEach(x => x()); unsub = []; recientes.clear(); favoritas.clear(); juntar();
        if (!u) return;
        const err = e => { if (!(e && e.code === 'permission-denied')) console.error('buzón', e); };
        unsub.push(fb.onSnapshot(fb.query(col(), fb.where('creado', '>=', limite())), snapA(recientes), err));
        unsub.push(fb.onSnapshot(fb.query(col(), fb.where('hayFav', '==', true)), snapA(favoritas), err));
      });
    };
    api.enviar = async c => { const r = await fb.addDoc(col(), limpia(c)); return r.id; };
    api.leida = async (id, yo) => { try { await fb.updateDoc(docu(id), { ['leida.' + yo]: Date.now() }); } catch (e) { console.error(e); } };
    api.favorita = async (id, yo, on) => {
      const c = cartas.find(x => x.id === id); if (!c) return;
      const s = new Set(c.fav || []); on ? s.add(yo) : s.delete(yo);
      await fb.updateDoc(docu(id), { fav: on ? fb.arrayUnion(yo) : fb.arrayRemove(yo), hayFav: s.size > 0 });
    };
    // solo lo hace el móvil de la familia (administradores): una vez al día
    api.depurar = async () => {
      const st = storeP.estado(); if (st.soloVer || st.sinPermiso) return;
      const hoy = new Date().toISOString().slice(0, 10);
      try { if (localStorage.getItem('la-senda-buzon-depurado') === hoy) return; } catch (e) {}
      try {
        const snap = await fb.getDocs(fb.query(col(), fb.where('creado', '<', limite())));
        const viejas = []; snap.forEach(d => { if (!d.data().hayFav) viejas.push(d.ref); });
        for (let i = 0; i < viejas.length; i += 400) { const b = fb.writeBatch(db); viejas.slice(i, i + 400).forEach(r => b.delete(r)); await b.commit(); }
        localStorage.setItem('la-senda-buzon-depurado', hoy);
      } catch (e) { console.error('depurar buzón', e); }
    };
    return api;
  };
})();
