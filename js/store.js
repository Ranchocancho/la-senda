/* La Senda · capa de datos.
   - Modo local (prueba): todo se guarda en este navegador (localStorage).
   - Modo Firebase: Auth + Firestore, sincronizado entre el móvil, el ordenador y el móvil de Lorena. */
window.LS = window.LS || {};

LS.CONFIG_DEFECTO = {
  inicio: '2026-12-01',
  precioCerveza: 1.5,
  cervezasDia: 2,
  zancada: 0.72,
  rutaActiva: { id: 'anillo', desdeKm: 0, desde: '2026-12-01' },
  metaDia: 4,
  metaSemana: 25,
  historialRutas: [],
  pins: {}
};

LS.uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

LS.deepMerge = function deepMerge(a, b) {
  const out = Array.isArray(a) ? a.slice() : Object.assign({}, a);
  for (const k of Object.keys(b || {})) {
    const v = b[k];
    if (v && typeof v === 'object' && !Array.isArray(v) && a && typeof a[k] === 'object' && !Array.isArray(a[k])) {
      out[k] = deepMerge(a[k], v);
    } else {
      out[k] = v;
    }
  }
  return out;
};

/* ---------------- Modo local ---------------- */
LS.LocalStore = function (key, defecto) {
  const KEY = key || 'la-senda-v1', DEF = defecto || LS.CONFIG_DEFECTO;
  const listeners = [];
  let state = { dias: {}, items: [], config: Object.assign({}, DEF) };

  const load = () => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw);
        state = { dias: s.dias || {}, items: s.items || [], config: LS.deepMerge(DEF, s.config || {}) };
      }
    } catch (e) { /* almacenamiento no disponible: seguimos en memoria */ }
  };
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* lleno o bloqueado */ }
    listeners.forEach(cb => cb(state));
  };
  load();
  try {
    window.addEventListener('storage', e => { if (e.key === KEY) { load(); listeners.forEach(cb => cb(state)); } });
  } catch (e) { }

  return {
    modo: 'local',
    async init() { return true; },
    usuario: () => ({ email: 'modo-prueba', local: true }),
    onAuth(cb) { cb({ email: 'modo-prueba', local: true }); },
    async entrarGoogle() { }, async entrarEmail() { }, async salir() { },
    subscribe(cb) { listeners.push(cb); cb(state); },
    async setDia(fecha, patch) {
      state.dias[fecha] = LS.deepMerge(state.dias[fecha] || {}, patch);
      save();
    },
    async addItem(item) {
      const it = Object.assign({ id: LS.uid(), creado: Date.now() }, item);
      state.items.push(it); save(); return it.id;
    },
    async updateItem(id, patch) {
      state.items = state.items.map(it => (it.id === id ? LS.deepMerge(it, patch) : it)); save();
    },
    async deleteItem(id) { state.items = state.items.filter(it => it.id !== id); save(); },
    async setConfig(patch) { state.config = LS.deepMerge(state.config, patch); save(); },
    exportar: () => JSON.stringify(state, null, 2),
    async importar(json) {
      const s = JSON.parse(json);
      state = { dias: s.dias || {}, items: s.items || [], config: LS.deepMerge(DEF, s.config || {}) };
      save();
    },
    async borrarTodo() { state = { dias: {}, items: [], config: Object.assign({}, DEF) }; save(); },
    async setInvitados() { },
    async setAcceso() { },
    async reiniciar(conservar) { state = { dias: {}, items: [], config: LS.deepMerge(DEF, conservar || {}) }; save(); },
    /* otra libreta en el mismo dispositivo (la de Tania) */
    libreta(nombre, def) { return LS.LocalStore(KEY + '-' + nombre, def); },
    async probar() { return [{ t: 'Firebase', bien: false, extra: 'Modo prueba: firebase-config.js está sin rellenar, los datos se quedan en este móvil' }]; }
  };
};

/* ---------------- Modo Firebase ---------------- */
/* Firebase se arranca una sola vez; cada libreta (la de la familia y la de Tania) se cuelga de ese arranque */
LS._fbArranque = null;
LS._fbArrancar = function (fbConfig) {
  if (LS._fbArranque) return LS._fbArranque;
  const V = '11.0.2';
  const CDN = `https://www.gstatic.com/firebasejs/${V}/`;
  LS._fbArranque = (async () => {
    const [appM, authM, fsM] = await Promise.all([
      import(CDN + 'firebase-app.js'), import(CDN + 'firebase-auth.js'), import(CDN + 'firebase-firestore.js')
    ]);
    const fb = Object.assign({}, appM, authM, fsM);
    const app = fb.initializeApp(fbConfig);
    const auth = fb.getAuth(app);
    let db;
    try {
      db = fb.initializeFirestore(app, { localCache: fb.persistentLocalCache({ tabManager: fb.persistentMultipleTabManager() }) });
    } catch (e) {
      db = fb.getFirestore(app);
    }
    const cbs = []; let user = null, listo = false;
    fb.onAuthStateChanged(auth, u => { user = u; listo = true; cbs.slice().forEach(cb => cb(u)); });
    return { fb, db, auth, onUser(cb) { cbs.push(cb); if (listo) cb(user); } };
  })();
  return LS._fbArranque;
};

/* opts.libreta = nombre de una libreta aparte (familias/{id}/libretas/{nombre}); opts.padre = la tienda de la familia */
LS.FirebaseStore = function (fbConfig, familiaId, opts) {
  opts = opts || {};
  const LIB = opts.libreta || null, DEF = opts.defecto || LS.CONFIG_DEFECTO, padre = opts.padre || null;
  let fb = {}, db, auth, user = null;
  const listeners = [];
  const authListeners = [];
  let state = { dias: {}, items: [], config: Object.assign({}, DEF), acceso: { invitados: [] }, sinPermiso: false, soloVer: false, invitado: false, esTania: false, cargado: false };
  /* «cargado»: ya han llegado la configuración, los días y los retos. Antes de eso no se celebra nada,
     porque con los datos a medias la app creería que todos los logros son nuevos */
  let llegados = new Set();
  const llega = k => { llegados.add(k); state.cargado = ['config', 'dias', 'items'].every(x => llegados.has(x)); };
  let unsub = [];
  const emit = () => listeners.forEach(cb => cb(state));

  const famRef = () => LIB ? fb.doc(db, 'familias', familiaId, 'libretas', LIB) : fb.doc(db, 'familias', familiaId);
  const diasCol = () => LIB ? fb.collection(db, 'familias', familiaId, 'libretas', LIB, 'dias') : fb.collection(db, 'familias', familiaId, 'dias');
  const itemsCol = () => LIB ? fb.collection(db, 'familias', familiaId, 'libretas', LIB, 'items') : fb.collection(db, 'familias', familiaId, 'items');
  const accesoRef = () => fb.doc(db, 'acceso', familiaId);
  /* sin permiso = esta cuenta no está en la lista; visita = invitado de solo mirar */
  const fallo = nombre => err => {
    console.error(nombre, err);
    if (err && err.code === 'permission-denied') { state.sinPermiso = true; emit(); }
  };
  const recalcVisita = () => {
    const em = ((user && user.email) || '').toLowerCase();
    state.invitado = !!em && (state.acceso.invitados || []).map(x => String(x).toLowerCase()).includes(em);
    state.esTania = !!em && String(state.acceso.tania || '').toLowerCase() === em;
    // Tania escribe en su libreta, pero en la de la familia solo mira
    state.soloVer = state.invitado || state.esTania;
  };
  /* en la libreta de Tania, solo miran los invitados */
  const soloVerAhora = () => LIB ? !!(padre && padre.estado().invitado) : state.soloVer;
  /* un invitado no escribe nunca: la app lo avisa y no intenta guardar (las reglas tampoco le dejarían) */
  const bloqueado = () => { if (soloVerAhora()) { if (LS.onVisita) LS.onVisita(); return true; } return false; };

  function escuchar() {
    unsub.forEach(u => u()); unsub = [];
    state.sinPermiso = false; llegados = new Set(); state.cargado = false;
    if (!LIB) unsub.push(fb.onSnapshot(accesoRef(), snap => {
      state.acceso = Object.assign({ invitados: [] }, snap.exists() ? snap.data() : {});
      recalcVisita(); emit();
    }, fallo('acceso')));
    unsub.push(fb.onSnapshot(famRef(), snap => {
      state.config = LS.deepMerge(DEF, snap.exists() ? snap.data() : {});
      llega('config'); emit();
    }, fallo('config')));
    unsub.push(fb.onSnapshot(diasCol(), snap => {
      const d = {}; snap.forEach(doc => { d[doc.id] = doc.data(); });
      state.dias = d; llega('dias'); emit();
    }, fallo('dias')));
    unsub.push(fb.onSnapshot(itemsCol(), snap => {
      const arr = []; snap.forEach(doc => arr.push(Object.assign({ id: doc.id }, doc.data())));
      state.items = arr; llega('items'); emit();
    }, fallo('items')));
  }

  return {
    modo: 'firebase',
    async init() {
      const A = await LS._fbArrancar(fbConfig);
      fb = A.fb; db = A.db; auth = A.auth;
      A.onUser(u => {
        user = u;
        if (u) escuchar(); else { unsub.forEach(x => x()); unsub = []; state.sinPermiso = false; state.soloVer = false; state.invitado = false; state.esTania = false; state.acceso = { invitados: [] }; }
        authListeners.forEach(cb => cb(u));
      });
      return true;
    },
    estado: () => state,
    /* comprobación de la conexión: entrar, leer, escribir y borrar una nota de prueba */
    async probar() {
      const R = [], ok = (t, bien, extra) => R.push({ t, bien, extra: extra || '' });
      ok('Configuración de Firebase', true, fbConfig.projectId || '');
      if (!user) { ok('Sesión iniciada', false, 'No has entrado con Google'); return R; }
      ok('Sesión iniciada', true, user.email || '');
      try {
        const snap = await fb.getDoc(famRef());
        ok('Leer los datos ' + (LIB ? 'de la libreta de ' + LIB : 'de la familia'), true, snap.exists() ? 'hay datos' : 'aún vacío');
      } catch (e) { ok('Leer los datos ' + (LIB ? 'de la libreta de ' + LIB : 'de la familia'), false, e.code || e.message); return R; }
      if (soloVerAhora()) { ok('Escribir', true, state.esTania ? 'lo de la familia solo se mira' : 'de visita: solo mirar'); return R; }
      const ref = LIB ? fb.doc(db, 'familias', familiaId, 'libretas', LIB, 'prueba', 'conexion') : fb.doc(db, 'familias', familiaId, 'prueba', 'conexion');
      try {
        const t0 = Date.now();
        await fb.setDoc(ref, { cuando: new Date().toISOString(), quien: user.email || '' });
        await fb.deleteDoc(ref);
        ok('Escribir y borrar una nota de prueba', true, (Date.now() - t0) + ' ms');
      } catch (e) { ok('Escribir y borrar una nota de prueba', false, e.code || e.message); }
      return R;
    },
    libreta(nombre, def) { return LS.FirebaseStore(fbConfig, familiaId, { libreta: nombre, defecto: def, padre: this }); },
    usuario: () => user,
    onAuth(cb) { authListeners.push(cb); if (auth) cb(user); },
    async entrarGoogle() {
      const prov = new fb.GoogleAuthProvider();
      prov.setCustomParameters({ prompt: 'select_account' });
      try { await fb.signInWithPopup(auth, prov); }
      catch (e) {
        // si el móvil bloquea la ventana emergente, se entra por redirección
        if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) await fb.signInWithRedirect(auth, prov);
        else throw e;
      }
    },
    async entrarEmail(email, pass) { await fb.signInWithEmailAndPassword(auth, email, pass); },
    async salir() { await fb.signOut(auth); },
    subscribe(cb) { listeners.push(cb); cb(state); },
    async setDia(fecha, patch) { if (bloqueado()) return; await fb.setDoc(fb.doc(diasCol(), fecha), patch, { merge: true }); },
    async addItem(item) {
      if (bloqueado()) return null;
      const id = LS.uid();
      await fb.setDoc(fb.doc(itemsCol(), id), Object.assign({ creado: Date.now() }, item));
      return id;
    },
    async updateItem(id, patch) { if (bloqueado()) return; await fb.setDoc(fb.doc(itemsCol(), id), patch, { merge: true }); },
    async deleteItem(id) { if (bloqueado()) return; await fb.deleteDoc(fb.doc(itemsCol(), id)); },
    async setConfig(patch) { if (bloqueado()) return; await fb.setDoc(famRef(), patch, { merge: true }); },
    exportar: () => JSON.stringify(state, null, 2),
    async importar(json) {
      if (bloqueado()) return;
      const s = JSON.parse(json);
      if (s.config) await fb.setDoc(famRef(), s.config, { merge: true });
      for (const [f, d] of Object.entries(s.dias || {})) await fb.setDoc(fb.doc(diasCol(), f), d, { merge: true });
      for (const it of s.items || []) { const { id, ...rest } = it; await fb.setDoc(fb.doc(itemsCol(), id || LS.uid()), rest, { merge: true }); }
    },
    async borrarTodo() { throw new Error('En modo Firebase se borra con «Empezar de cero» en Ajustes.'); },
    async setInvitados(lista) { if (bloqueado()) return; await fb.setDoc(accesoRef(), { invitados: lista }, { merge: true }); },
    /* otros datos de acceso, como el correo de Tania */
    async setAcceso(patch) { if (bloqueado()) return; await fb.setDoc(accesoRef(), patch, { merge: true }); },
    /* borra todos los días y cosas guardadas y deja la configuración solo con lo que se conserva */
    async reiniciar(conservar) {
      if (bloqueado()) return;
      for (const col of [diasCol(), itemsCol()]) {
        const snap = await fb.getDocs(col), refs = []; snap.forEach(d => refs.push(d.ref));
        for (let i = 0; i < refs.length; i += 400) { const b = fb.writeBatch(db); refs.slice(i, i + 400).forEach(r => b.delete(r)); await b.commit(); }
      }
      await fb.setDoc(famRef(), conservar || {});
    }
  };
};

LS.crearStore = function () {
  const cfg = window.FIREBASE_CONFIG;
  if (cfg && cfg.apiKey && !String(cfg.apiKey).startsWith('PEGA')) {
    return LS.FirebaseStore(cfg, window.FAMILIA_ID || 'familia');
  }
  return LS.LocalStore();
};
