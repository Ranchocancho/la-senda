/* La Senda · iconos propios en estilo «cuaderno de aventuras» (siluetas de tinta, 32×32).
   Dibujados para esta app; se pueden sustituir por los de game-icons.net (CC BY 3.0) con el mismo nombre. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;
  const S = (d, w) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w || 2.4}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const F = d => `<path d="${d}"/>`;
  const C = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
  const I = {
    casa: F('M16 3 1.5 15.5h4V29H13v-8h6v8h7.5V15.5h4z'),
    mapa: F('M2 7l9-4 10 4 9-4v22l-9 4-10-4-9 4zM12.5 6.3v17.6l7 2.8V9.1z'),
    yunque: F('M2 8h20c3.5 0 6.5 1.2 8 3.6-3.3.1-6.2 1.3-8.6 3.2V18h-3.2v3.2H23V27H9v-5.8h4.8V18h-2.6v-3.4C6.5 13.8 3 11.6 2 8z'),
    caldero: F('M3 11.5h26v2.3h-1.2C27.4 22 22.4 28 16 28S4.6 22 4.2 13.8H3z') + S('M10 8.5c-1.5-1.6.8-3-.6-5M16 8.5c-1.5-1.6.8-3-.6-5M22 8.5c-1.5-1.6.8-3-.6-5', 2) + F('M7 27h4l-1 3H8zM21 27h4l-1 3h-2z'),
    cofre: F('M5 5.5h22A2.5 2.5 0 0 1 29.5 8v5h-27V8A2.5 2.5 0 0 1 5 5.5zM2.5 14.5h27V28h-27zM13.5 12h5v7.5h-5z') + `<path d="M15 15h2v3h-2z" fill="var(--paper,#fbf4e2)"/>`,
    libro: F('M15 7.4C11 4.8 6.6 4.4 2 5.4v20.2c4.6-.9 9-.4 13 2.2zM17 7.4c4-2.6 8.4-3 13-2v20.2c-4.6-.9-9-.4-13 2.2z'),
    trofeo: F('M8 3h16v6.5C24 14.6 20.6 18 16 18s-8-3.4-8-8.5zM14 18h4v5h-4zM9 24h14v5H9z') + S('M8 5.5H4c0 4.5 1.8 7.5 5.2 7.8M24 5.5h4c0 4.5-1.8 7.5-5.2 7.8', 2.2),
    medalla: F('M8 2h5.5l3.2 9H11.2zM24 2h-5.5l-3.2 9h5.5z') + `<path fill-rule="evenodd" d="M16 11a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm0 3.2a5.8 5.8 0 1 0 0 11.6 5.8 5.8 0 0 0 0-11.6z"/>`,
    plato: `<path fill-rule="evenodd" d="M16 6a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 3.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z"/>` + S('M3 4v7c0 1.5 2 1.5 2 0V4M4 11v16M28.5 4c-2.5 3-2.5 8 0 10v13', 2),
    hoja: F('M28 3C14.5 3 5.5 9.5 5.5 20c0 3 .8 5.4 2 7.4 2-8.2 7-13.6 13.3-16.8-5 4-8.8 9.4-10.6 17.3C23.3 27.5 28 17.5 28 3z'),
    destello: F('M15 2l3 10.5 10.5 3.5-10.5 3.5-3 10.5-3-10.5L1.5 16 12 12.5zM26 2l1.2 3.3 3.3 1.2-3.3 1.2L26 11l-1.2-3.3-3.3-1.2 3.3-1.2z'),
    pergamino: `<path fill-rule="evenodd" d="M7 6.5A3.5 3.5 0 0 1 10.5 3H27a3.5 3.5 0 0 1 0 7h-1v17a3 3 0 0 1-3 3H5.5a3.5 3.5 0 0 1 0-7H7zM11 12h11v2H11zM11 16.5h11v2H11zM11 21h7.5v2H11z"/>`,
    calendario: `<path fill-rule="evenodd" d="M4 6h24a2.5 2.5 0 0 1 2.5 2.5V27a2.5 2.5 0 0 1-2.5 2.5H4A2.5 2.5 0 0 1 1.5 27V8.5A2.5 2.5 0 0 1 4 6zM4.5 13v13.5h23V13zM7.5 16h4v4h-4zM14 16h4v4h-4zM20.5 16h4v4h-4zM7.5 21.5h4v3.5h-4zM14 21.5h4v3.5h-4z"/>` + F('M8.5 2.5h3v6h-3zM20.5 2.5h3v6h-3z'),
    alerta: `<path fill-rule="evenodd" d="M16 2.5l14.5 26h-29zM14.3 11h3.4l-.6 9.5h-2.2zM14.4 22.5h3.2v3.2h-3.2z"/>`,
    escudo: `<path fill-rule="evenodd" d="M16 2l12.5 4.2v8.3C28.5 22.7 23.4 27.6 16 30.5 8.6 27.6 3.5 22.7 3.5 14.5V6.2zm0 4.2v20.5c5.3-2.4 8.3-6.4 8.3-12.2V9.1z"/>`,
    lupa: `<path fill-rule="evenodd" d="M13 2.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21zm0 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z"/>` + F('M20.2 19.3l3-3 8 8.2-3 3z'),
    grafica: F('M3 28h26.5v2.5H3zM5.5 18h5v8.5h-5zM13.5 11h5v15.5h-5zM21.5 4h5v22.5h-5z'),
    ola: F('M1.5 17.5c4.2-6.3 8.5-6.3 12.7 0s8.4 6.3 12.6 0c1-1.4 2.2-2.2 3.7-2.5v6.5c-1 .2-2 .9-2.9 2.3-4.8 7.2-10.4 7.2-15.2 0-3.6-5.4-6.8-5.4-10.4 0z') + S('M2 10c3.5-4 7-4 10.5 0s7 4 10.5 0 5.5-3 7-2', 2),
    diana: `<path fill-rule="evenodd" d="M16 1.5a14.5 14.5 0 1 1 0 29 14.5 14.5 0 0 1 0-29zm0 4a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21zm0 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zm0 3.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>`,
    figura: C(16, 5.2, 3.7) + F('M11.2 10.5h9.6a2.3 2.3 0 0 1 2.3 2.3v8h-3.2V30h-3.3v-8.5h-1.2V30h-3.3v-9.2H8.9v-8a2.3 2.3 0 0 1 2.3-2.3z'),
    caminante: C(17, 4.8, 3.3) + S('M15.5 10.5l-1.5 8 4 4 1 7.5M14 18.5l-4 4.5-2.5 6M15.5 10.5l5 3.5 4 1M15.5 11.5l-5 2-2 5', 2.8),
    brujula: `<path fill-rule="evenodd" d="M16 1.5a14.5 14.5 0 1 1 0 29 14.5 14.5 0 0 1 0-29zm0 3.3a11.2 11.2 0 1 0 0 22.4 11.2 11.2 0 0 0 0-22.4z"/>` + F('M16 6.5l4 9.5-4 9.5-4-9.5z'),
    caja: F('M4.5 11h23l-3 18.5h-17zM7 5.5l9-3 9 3v3.5H7z'),
    birrete: F('M16 4.5L31 11.5 16 18.5 1 11.5zM8 15.5v6.3c3.6 3.3 12.4 3.3 16 0v-6.3l-8 3.8z') + S('M27.5 13.2v8.3', 2),
    check: `<path fill-rule="evenodd" d="M16 1.5a14.5 14.5 0 1 1 0 29 14.5 14.5 0 0 1 0-29zM8.6 16l5.4 5.6L23.6 11 21.4 9l-7.5 8.4-3.1-3.3z"/>`,
    bombilla: F('M16 2a10 10 0 0 1 6 18v3.5H10V20A10 10 0 0 1 16 2zM10.5 25h11v2.5h-11zM12.5 28.5h7v2h-7z'),
    reloj: `<path fill-rule="evenodd" d="M16 4.5a13 13 0 1 1 0 26 13 13 0 0 1 0-26zm0 3.2a9.8 9.8 0 1 0 0 19.6 9.8 9.8 0 0 0 0-19.6zM14.8 10h2.4v7.2h5.6v2.4h-8z"/>` + F('M12.5 0h7v3h-7z'),
    pez: `<path fill-rule="evenodd" d="M2.5 16c5.2-7.5 14.4-9.4 21.5-3.2l5.5-5.3v17l-5.5-5.3c-7.1 6.2-16.3 4.3-21.5-3.2zM9 13.6a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6z"/>`,
    pieza: F('M4 8h7a3.3 3.3 0 1 1 6.5 0H24.5v6.8a3.3 3.3 0 1 1 0 6.5v7.2h-7a3.3 3.3 0 1 0-6.5 0H4v-7.2a3.3 3.3 0 1 0 0-6.5z'),
    gorro: F('M9 21c-4 0-7-3-7-6.4S5 8.5 8.4 9.3C9.4 5.3 12.4 3 16 3s6.6 2.3 7.6 6.3c3.4-.8 6.4 2 6.4 5.3S27 21 23 21v3.5H9zM9 26h14v3.5H9z'),
    bota: `<path fill-rule="evenodd" d="M8.5 2.5h10.5v12.3l7.2 2.9c3.2 1.3 4.8 3.5 4.8 6.6V28H20l-1.4-2H11.4L10 28H2.5v-9.6l6-3.6zM11.5 6h5v2h-5zM11.5 10h5v2h-5zM20.5 19.5l2.2 1M17.5 18.2l2.2 1"/><path d="M2.5 29h28.5v1.8H2.5z"/>`,
    huellas: F('M8 3c3 0 4.5 4 4.5 8S10.8 17 8.5 17 4 14.5 4 10.5 5.5 3 8 3zM5.5 19h6l-.5 3.5c-.4 2-1.4 3-2.6 3s-2.4-1-2.7-3zM23.5 9c3 0 4.5 4 4.5 8s-1.7 6-4 6-4.5-2.5-4.5-6.5 1.5-7.5 4-7.5zM21 25h6l-.5 3c-.4 1.8-1.4 2.6-2.6 2.6S21.5 29.8 21.3 28z'),
    estrella: F('M16 1.8l4.3 9.1 9.9 1.2-7.3 6.8 1.9 9.8L16 23.8l-8.8 4.9 1.9-9.8-7.3-6.8 9.9-1.2z'),
    carro: F('M1.5 3h5.6l1 4H30l-4 13.5H11.3l.8 2.8H27V26H10L5.2 6H1.5zM12 26.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM24 26.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z'),
    volver: F('M12.5 4.5 3 13l9.5 8.5v-5.3h8a5.2 5.2 0 0 1 0 10.4h-4v4h4a9.2 9.2 0 0 0 0-18.4h-8z'),
    cruz: F('M6.5 3.5 16 13l9.5-9.5 3 3L19 16l9.5 9.5-3 3L16 19l-9.5 9.5-3-3L13 16 3.5 6.5z'),
    espadas: S('M5 4.5l17 17M27 4.5l-17 17', 3) + S('M18.5 25.5l7-7M6.5 18.5l7 7M24 24l4 4M8 24l-4 4', 2.8),
    bandera: F('M5 2h3v28.5H5zM9 3.5h19.5l-4.5 6.5 4.5 6.5H9z'),
    rayo: F('M19 1.5 5 18.5h9.2l-3.4 12L26 13h-9.3z'),
    sol: C(16, 16, 6.5) + S('M16 2v4M16 26v4M2 16h4M26 16h4M6 6l2.8 2.8M23.2 23.2 26 26M6 26l2.8-2.8M23.2 8.8 26 6', 2.6),
    luna: F('M20 2.5a13.5 13.5 0 1 0 9.6 22.6A11.5 11.5 0 0 1 20 2.5z'),
    zanahoria: F('M19 7.2 25.3 13.5 7 28.6c-1.7 1.4-4.9-1.8-3.5-3.5zM21.5 6.2c-.8-2.8.2-4.6 2.4-5.2.7 2.3 0 4.2-2.4 5.2zM26.2 10.6c2.8-.7 4.6.2 5.2 2.4-2.3.7-4.2 0-5.2-2.4zM23.8 8.2c1.2-2.6 3.3-3.6 5.6-2.8-.9 2.4-2.9 3.4-5.6 2.8z'),
    judia: F('M10.5 4.5c6.2-1.7 10.6 1.1 12.6 5.1s7.3 3.2 7.3 9.6c0 6.4-6.4 11.5-14.6 9.8C7.5 27.3 1.6 21.4 2.6 14 3.4 8.4 5.6 5.8 10.5 4.5z'),
    corazon: F('M16 29S2.5 20.5 2.5 11.2A7.3 7.3 0 0 1 16 7.4a7.3 7.3 0 0 1 13.5 3.8C29.5 20.5 16 29 16 29z'),
    pluma: F('M30 1.5C18.5 2.5 10 10 6.8 20.5L4.5 29l2 1 3.6-6.3c8.6-1 14.6-7.2 16.7-13.6l-5.4 1 6.5-5.3c1.2-1.4 1.8-2.8 2.1-4.3z'),
    engranaje: `<path fill-rule="evenodd" d="M13.8 1.5h4.4l.9 4.1 3 1.2 3.5-2.3 3.1 3.1-2.3 3.5 1.2 3 4.1.9v4.4l-4.1.9-1.2 3 2.3 3.5-3.1 3.1-3.5-2.3-3 1.2-.9 4.1h-4.4l-.9-4.1-3-1.2-3.5 2.3-3.1-3.1 2.3-3.5-1.2-3-4.1-.9v-4.4l4.1-.9 1.2-3-2.3-3.5 3.1-3.1 3.5 2.3 3-1.2zM16 10.8a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4z"/>`,
    disquete: `<path fill-rule="evenodd" d="M3.5 3h20l5 5v20.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5zM8 3.5v7.5h13V3.5zM8.5 17.5v10h15v-10z"/>`,
    persona: F('M16 2.5a6.3 6.3 0 1 1 0 12.6 6.3 6.3 0 0 1 0-12.6zM3.5 29.5c0-7.5 5.3-12 12.5-12s12.5 4.5 12.5 12z'),
    matraz: F('M11.5 2h9v3h-1.3v7.3l9.2 14c1.3 2 0 4.2-2.3 4.2H5.9c-2.3 0-3.6-2.2-2.3-4.2l9.2-14V5h-1.3z'),
    carta: `<path fill-rule="evenodd" d="M2.5 6.5h27v19h-27zM5.5 9 16 17.2 26.5 9h-3.4L16 14.4 8.9 9z"/>`,
    llave: `<path fill-rule="evenodd" d="M9.5 9a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>` + F('M15.5 14h15v4.2h-3v4.3h-4.2v-4.3h-7.8z'),
    jarra: `<path fill-rule="evenodd" d="M4.5 8h17.5v21.5H4.5zM9 12v13.5h2.2V12zM15.3 12v13.5h2.2V12z"/>` + F('M22 11.5h3.2a3.3 3.3 0 0 1 3.3 3.3v6.4a3.3 3.3 0 0 1-3.3 3.3H22v-3.3h3.2v-6.4H22zM4.5 7c0-2.6 2-4 4.2-3.3C9.8 2 12.4 1.6 14 3c1.6-1.4 4.4-1 5.4.6C21 3.4 22.5 4.8 22 7z'),
    llama: F('M16 1.5c2 6.3 9.5 9.2 9.5 17.6a9.5 9.5 0 0 1-19 0c0-5 3-7.5 4.2-11.5.9 3 2.3 4.3 4.3 5.3-.3-4-.1-7.5 1-11.4z'),
    mano: F('M10.5 30.5c-4-3-6.5-7.6-6.5-12.2v-6.3a2.1 2.1 0 0 1 4.2 0v5.2h1V6.2a2.1 2.1 0 0 1 4.2 0V16h1V4a2.1 2.1 0 0 1 4.2 0v12h1V6.2a2.1 2.1 0 0 1 4.2 0v14C27.8 26 24 30.5 18 30.5z'),
    catalejo: F('M2.5 19.5 21 8.5l2.4 4.3-18.5 11zM22.5 7.4l5.5-3.3 2.4 4.4-5.5 3.2z') + S('M13 19l-3.5 10.5M13 19l4 10.5', 2.2),
    fruta: F('M16 10c-3.5-2.3-11.8-2-12.6 6.5C2.6 25 8 31 12 31c2 0 3-.9 4-.9s2 .9 4 .9c4 0 9.4-6 8.6-14.5C27.8 8 19.5 7.7 16 10z') + S('M16 10c-.2-3.2.8-5.8 3-8', 2.2) + F('M17.5 6.5c2-3 6.2-3.3 7.6-2.2-1 3.3-5.3 4.4-7.6 2.2z'),
    refrescar: S('M26.5 12A11 11 0 0 0 6 10M5.5 20A11 11 0 0 0 26 22', 2.8) + F('M27.5 3.5v9.5H18zM4.5 28.5V19H14z'),
    stop: F('M6 6h20v20H6z'),
    etiqueta: `<path fill-rule="evenodd" d="M2.5 2.5h13l14 14-13 13-14-14zM8.5 6.3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z"/>`,
    clip: S('M22.5 9.5 11 21a3.2 3.2 0 0 0 4.5 4.5L28 13a5.7 5.7 0 0 0-8-8L7.5 17.5a8.2 8.2 0 0 0 11.6 11.6L28 20', 2.4),
    pregunta: S('M10.5 10.5a5.5 5.5 0 1 1 8.4 4.7c-1.8 1.1-2.9 2.3-2.9 4.6v1.7', 3.2) + C(16, 27, 2.1),
    pin: `<path fill-rule="evenodd" d="M16 1.5a10.5 10.5 0 0 1 10.5 10.5C26.5 20 16 30.5 16 30.5S5.5 20 5.5 12A10.5 10.5 0 0 1 16 1.5zm0 6.3a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4z"/>`,
    mancuerna: F('M1.5 12h3.5v8H1.5zM6 8.5h4.5v15H6zM10.5 14h11v4h-11zM21.5 8.5H26v15h-4.5zM27 12h3.5v8H27z'),
    sarten: `<path fill-rule="evenodd" d="M12 6a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 3.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z"/>` + F('M20.8 18.3l2.2-2.6 8.3 7.4-2.2 2.6z'),
    pocion: F('M12.5 2h7v2.5h-1.2v5.2c5.3 1.6 8.7 6 8.7 11.3A11 11 0 0 1 16 31a11 11 0 0 1-11-11c0-5.3 3.4-9.7 8.7-11.3V4.5h-1.2z'),
    corona: F('M3 9l6.5 6L16 4l6.5 11L29 9l-2.8 15H5.8zM5.8 25.5h20.4v3.5H5.8z'),
    candado: `<path fill-rule="evenodd" d="M5 14h22v16H5zM14.7 19v6h2.6v-6z"/>` + S('M9.5 14V9.5a6.5 6.5 0 0 1 13 0V14', 3),
    reino: F('M3 30V12l4-3 4 3v-6l5-4 5 4v6l4-3 4 3v18H19v-7a3 3 0 0 0-6 0v7z'),
    hoguera: F('M16 2c1.5 4.5 7 6.7 7 12.6A7 7 0 0 1 9 14.6c0-3.6 2.2-5.4 3-8.3.7 2.1 1.7 3.1 3.1 3.8-.2-2.9 0-5.4.9-8.1z') + S('M4 23l24 6M28 23 4 29', 3),
    ojo: `<path fill-rule="evenodd" d="M16 7c7 0 12.5 5 14.5 9-2 4-7.5 9-14.5 9S3.5 20 1.5 16c2-4 7.5-9 14.5-9zm0 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z"/>` + C(16, 16, 2.4),
    papelera: F('M5 7h22v3H5zM12 3h8v3h-8zM7 11.5h18L23.3 30H8.7z')
  };
  LS.ICONOS = I;
  LS.icono = (n, cls) => I[n] ? `<svg class="ico ${cls || ''}" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">${I[n]}</svg>` : (LS.GI && LS.GI[n] ? LS.giSVG(n, '', 'ico ' + (cls || '')) : '');

  /* emoji → icono, solo para la interfaz (títulos, pestañas, botones); la comida sigue con su emoji */
  const M = {
    '🏠': 'casa', '🏡': 'casa', '🗺️': 'mapa', '💪': 'yunque', '🥗': 'caldero', '🎁': 'cofre', '📚': 'libro', '📖': 'libro',
    '🏆': 'trofeo', '🏅': 'medalla', '🎖️': 'medalla', '🍽️': 'plato', '🌱': 'hoja', '🥦': 'hoja', '✨': 'destello',
    '📜': 'pergamino', '📋': 'pergamino', '🧾': 'pergamino', '📝': 'pluma', '✍️': 'pluma', '🗓️': 'calendario', '📅': 'calendario', '📆': 'calendario',
    '⚠️': 'alerta', '🛡️': 'escudo', '🔍': 'lupa', '📊': 'grafica', '📈': 'grafica', '🌊': 'ola', '🎯': 'diana', '🧍': 'figura', '🚶': 'caminante',
    '🧭': 'brujula', '🥡': 'caja', '🎓': 'birrete', '✅': 'check', '✔': 'check', '💡': 'bombilla', '⏱️': 'reloj', '🐟': 'pez', '🧩': 'pieza',
    '👨‍🍳': 'gorro', '🥾': 'bota', '👣': 'huellas', '⭐': 'estrella', '🛒': 'carro', '↩️': 'volver', '✕': 'cruz', '⚔️': 'espadas', '🏁': 'bandera',
    '⚡': 'rayo', '☀️': 'sol', '🌙': 'luna', '🥕': 'zanahoria', '🫘': 'judia', '❤️': 'corazon', '🫀': 'corazon', '⚙️': 'engranaje', '💾': 'disquete',
    '👤': 'persona', '👥': 'persona', '🧪': 'matraz', '📬': 'carta', '✉️': 'carta', '💌': 'carta', '🔑': 'llave', '🍺': 'jarra', '🔥': 'llama', '✋': 'mano',
    '🔭': 'catalejo', '🍊': 'fruta', '🍎': 'fruta', '🔄': 'refrescar', '🔁': 'refrescar', '⏹': 'stop', '🏷️': 'etiqueta', '📎': 'clip', '❓': 'pregunta',
    '📍': 'pin', '🏋️': 'mancuerna', '🍳': 'sarten', '🧙': 'pocion', '👑': 'corona', '🔒': 'candado', '🏰': 'reino', '⏳': 'reloj', '🗑️': 'papelera', '👁️': 'ojo'
  };
  LS.EMOJI_ICONO = M;
  const claves = Object.keys(M).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const E = '(' + claves.join('|') + ')\\uFE0F?';
  // 1) emoji al principio de un título, pestaña o botón, seguido de texto
  const rx1 = new RegExp('(<(?:h1|h2|h3|button|summary|a|label)\\b[^>]*>(?:<[^>]+>)*)\\s*' + E + '\\s+(?=[^<\\s])', 'gu');
  // 2) emoji solo dentro de los huecos de icono de la interfaz
  const rx2 = new RegExp('(<span class="(?:i|me|be|te|se|ie2|ie|gn)">)' + E + '(</span>)', 'gu');
  LS.iconizar = function (html) {
    html = html.replace(rx1, (m, pre, emo) => pre + LS.icono(M[emo] || M[emo + '️'], 'ini') + ' ');
    html = html.replace(rx2, (m, a, emo, b) => a + LS.icono(M[emo] || M[emo + '️']) + b);
    html = html.replace(/(<button[^>]*data-a="(?:viajeVista|logrosSec|forjaVista)"[^>]*><span>)([^<]+)(<\/span>)/gu, (m, a, emo, b) => { const k = M[emo] || M[emo.replace('️', '')]; return k ? a + LS.icono(k) + b : m; });
    return html;
  };
})();
