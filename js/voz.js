/* La Senda · Que te lo cuenten (v50): lectura en voz alta con la voz del propio móvil (gratis y sin conexión). */
window.LS = window.LS || {};
(function () {
  const LS = window.LS, sy = window.speechSynthesis;
  let voz = null;
  const elegir = () => {
    if (!sy) return null;
    const vs = sy.getVoices().filter(v => /^es(-|_|$)/i.test(v.lang));
    voz = vs.find(v => /es-ES/i.test(v.lang) && /(Mónica|Monica|Jorge|Paulina|Google)/i.test(v.name)) || vs.find(v => /es-ES/i.test(v.lang)) || vs[0] || null;
    return voz;
  };
  if (sy) { elegir(); try { sy.addEventListener('voiceschanged', elegir); } catch (e) { } }
  LS.voz = {
    hay: () => !!(sy && window.SpeechSynthesisUtterance),
    leer(texto, fin) {
      if (!sy) return;
      sy.cancel();
      // frases cortas: algunos móviles cortan los textos largos
      const trozos = String(texto).match(/[^.!?…]+[.!?…]*/g) || [texto];
      trozos.forEach((t, i) => {
        const u = new SpeechSynthesisUtterance(t.trim());
        u.lang = 'es-ES'; if (voz || elegir()) u.voice = voz;
        u.rate = .95; u.pitch = 1;
        if (i === trozos.length - 1) { u.onend = () => fin && fin(); u.onerror = () => fin && fin(); }
        sy.speak(u);
      });
    },
    parar() { if (sy) sy.cancel(); }
  };
})();
