/* ================= EL TITANIC · lógica de la carta ================= */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const imgUrl = (img, w = 640, h = 480) => {
    if (!img) return "";
    if (img.includes("/")) return img;
    return `https://images.unsplash.com/photo-${img}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;
  };
  const money = (n) => `S/ ${n.toFixed(2)}`;
  const priceTxt = (n) => (Number.isInteger(n) ? n : n.toFixed(2));
  const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const TAGS = { top: "Más pedido", hot: "Picante", new: "Nuevo", share: "Para compartir" };
  const PLUS = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`;

  MENU.forEach((d) => (d.id = slug(`${d.cat} ${d.name}`)));
  const byId = Object.fromEntries(MENU.map((d) => [d.id, d]));
  const catById = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

  /* ---------- Carrito (empieza vacío en cada visita; no se guarda al recargar) ---------- */
  let cart = {};
  try { localStorage.removeItem("titanic-cart"); localStorage.removeItem("titanic-notes"); } catch {} // limpia datos de versiones anteriores
  const saveCart = () => {};
  const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = () => Object.entries(cart).reduce((t, [id, q]) => t + byId[id].price * q, 0);

  /* Notas por plato (ej. "parte pecho") */
  let notes = {};
  const saveNotes = () => {};
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const NOTE_CHIPS = {
    brasa: ["Parte pecho", "Parte pierna", "Sin ensalada", "Cremas aparte"],
    broaster: ["Parte pecho", "Parte pierna", "Cremas aparte"],
    parrillas: ["Papa sancochada", "Papa frita", "Sin ensalada", "Cremas aparte"],
    guarniciones: [],
    chifa: ["Sin cebolla china", "Sin verduras", "Picante aparte"],
    carta: ["Sin cebolla china", "Sin verduras"],
    especiales: ["Sin cebolla china", "Sin verduras"],
    bebidas: ["Bien helada", "Sin helar"],
  };

  function setQty(id, qty) {
    if (!byId[id]) return;
    if (qty <= 0) { delete cart[id]; delete notes[id]; saveNotes(); } else cart[id] = qty;
    saveCart(); updateCartUI(); refreshControls(id);
  }
  function add(id) {
    if (!byId[id]) return;
    setQty(id, (cart[id] || 0) + 1);
    toast(`✓ ${byId[id].name} agregado`);
    const b = $("#cartOpen"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  }

  const controlHTML = (id) => cart[id]
    ? `<div class="qty" data-id="${id}"><button data-act="dec" aria-label="Quitar uno">−</button><span>${cart[id]}</span><button data-act="inc" aria-label="Agregar uno">+</button></div>`
    : `<button class="add-btn" data-act="add" data-id="${id}" aria-label="Agregar ${byId[id].name}">${PLUS}</button>`;
  const refreshControls = (id) => $$(`[data-ctrl="${id}"]`).forEach((el) => (el.innerHTML = controlHTML(id)));

  /* ---------- Marquee ---------- */
  const words = ["🎄 Feliz Navidad", "Pollo a la brasa", "Broaster", "Anticuchos", "Parrillas", "🎁 Felices Fiestas", "Chaufa", "Aeropuerto", "Lomo saltado", "Kaluwantan", "⭐ Feliz Navidad", "Chicha morada"];
  const seq = words.map((w) => `<span>${w}</span><i>✦</i>`).join("");
  $("#marquee").innerHTML = seq + seq;

  /* ---------- Bento de categorías ---------- */
  const tileClass = { brasa: "tile--big", especiales: "tile--wide" };
  const tileImg = {
    brasa: px(27643014, 1000),
    broaster: px(16936596, 800),
    parrillas: wm("a/aa/Anticuchos!.JPG", 960),
    chifa: px(17025344, 800),
    carta: wm("d/df/Kam_lu_wantán.jpg", 960),
    especiales: px(37173662, 800),
    guarniciones: wm("e/eb/Wan_Tan_frito_peru.jpg", 960),
    bebidas: px(28490841, 900),
  };
  $("#bento").innerHTML = CATEGORIES.map((c) => {
    const n = MENU.filter((d) => d.cat === c.id).length;
    const big = c.id === "brasa";
    return `
      <a href="#cat-${c.id}" class="tile reveal ${tileClass[c.id] || ""}" data-goto="${c.id}">
        <img src="${imgUrl(tileImg[c.id] || c.cover, big ? 1000 : 700, big ? 1000 : 500)}" alt="${c.name}" loading="lazy" />
        <span class="tile__icon">${c.icon}</span>
        <span class="tile__count">${n} opciones</span>
        <div><h3>${c.name}</h3><p>${c.tagline}</p></div>
        <span class="tile__arrow">→</span>
      </a>`;
  }).join("");

  /* ---------- Favoritos ---------- */
  const favs = NAVIDAD.map(([c, n]) => byId[slug(`${c} ${n}`)]).filter(Boolean);
  $("#favTrack").innerHTML = favs.map((d, i) => `
    <article class="fav">
      <img src="${imgUrl(d.img, 600, 840)}" alt="${d.name}" loading="lazy" />
      <span class="fav__n">🎄</span>
      <h3>${d.name}</h3>
      <p>${d.desc}</p>
      <div class="fav__row">
        <span class="fav__price">S/${priceTxt(d.price)}</span>
        <div data-ctrl="${d.id}">${controlHTML(d.id)}</div>
      </div>
    </article>`).join("");
  const track = $("#favTrack");
  $("#favPrev").addEventListener("click", () => track.scrollBy({ left: -320, behavior: "smooth" }));
  $("#favNext").addEventListener("click", () => track.scrollBy({ left: 320, behavior: "smooth" }));

  /* ---------- Pestañas ---------- */
  $("#tabs").innerHTML = CATEGORIES.map((c, i) =>
    `<button class="tab${i === 0 ? " is-active" : ""}" role="tab" data-cat="${c.id}"><span>${c.icon}</span>${c.short}</button>`).join("");

  /* ---------- Carta ---------- */
  function dishHTML(d) {
    const tags = (d.tags || []).map((t) => `<span class="tag tag--${t}">${TAGS[t]}</span>`).join("");
    return `
      <article class="dish">
        <div class="dish__media">
          <img src="${imgUrl(d.img)}" alt="${d.name}" loading="lazy" />
          ${tags ? `<div class="dish__tags">${tags}</div>` : ""}
        </div>
        <div class="dish__body">
          <h4 class="dish__name">${d.name}</h4>
          <p class="dish__desc">${d.desc || ""}</p>
          <div class="dish__foot">
            <span class="price"><small>S/</small>${priceTxt(d.price)}</span>
            <div data-ctrl="${d.id}">${controlHTML(d.id)}</div>
          </div>
        </div>
      </article>`;
  }

  const groupBy = (items) => items.reduce((m, d) => ((m[d.group || ""] ||= []).push(d), m), {});

  function boardHTML(items) {
    const groups = groupBy(items);
    return `<div class="board">${Object.entries(groups).map(([g, list]) => `
      <div class="board__col">
        <div class="board__img"><img src="${imgUrl(GROUP_IMAGES[g], 600, 300)}" alt="${g}" loading="lazy" /><h4>${g}</h4></div>
        <ul>${list.map((d) => `
          <li><span class="nm">${d.name}</span><span class="pr">S/${d.price.toFixed(2)}</span><div data-ctrl="${d.id}">${controlHTML(d.id)}</div></li>`).join("")}
        </ul>
      </div>`).join("")}</div>`;
  }

  function renderMenu(query = "") {
    const q = slug(query.trim());
    let shown = 0;
    $("#menuList").innerHTML = CATEGORIES.map((c) => {
      const items = MENU.filter((d) => d.cat === c.id && (!q || slug(`${d.name} ${d.desc || ""} ${d.group || ""}`).includes(q)));
      shown += items.length;
      if (!items.length) return "";
      let body;
      if (c.layout === "list") body = boardHTML(items);
      else {
        const groups = groupBy(items);
        body = Object.entries(groups).map(([g, list]) =>
          `${g ? `<h4 class="group-title">${g}</h4>` : ""}<div class="dish-grid">${list.map(dishHTML).join("")}</div>`).join("");
      }
      return `
        <section class="menu-cat" id="cat-${c.id}" data-cat="${c.id}">
          <div class="banner">
            <img src="${imgUrl(c.cover, 1400, 500)}" alt="" loading="lazy" />
            <div>
              <span class="banner__icon">${c.icon}</span>
              <h3>${c.name}</h3>
              <p>${c.tagline}</p>
            </div>
            <div class="banner__count">${String(items.length).padStart(2, "0")}<small>platos</small></div>
          </div>
          ${body}
        </section>`;
    }).join("");
    $("#menuEmpty").hidden = shown > 0;
    $$(".tab").forEach((t) => (t.style.display = !q || $(`#cat-${t.dataset.cat}`) ? "" : "none"));
    observeCats();
  }

  let searchTimer;
  $("#search").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => renderMenu(e.target.value), 150);
  });

  /* ---------- Navegar a categoría + scrollspy ---------- */
  let lockSpy = false;
  function setActiveTab(cat) {
    $$(".tab").forEach((t) => t.classList.toggle("is-active", t.dataset.cat === cat));
    const a = $(`.tab[data-cat="${cat}"]`), tabs = $("#tabs");
    if (a) tabs.scrollTo({ left: a.offsetLeft - tabs.clientWidth / 2 + a.clientWidth / 2, behavior: "smooth" });
  }
  function goToCat(cat) {
    let target = $(`#cat-${cat}`);
    if (!target && $("#search").value) { $("#search").value = ""; renderMenu(); target = $(`#cat-${cat}`); }
    if (!target) return;
    setActiveTab(cat);
    lockSpy = true;
    const y = target.getBoundingClientRect().top + scrollY - ($("#header").offsetHeight + $("#tabsWrap").offsetHeight + 12);
    scrollTo({ top: y, behavior: "smooth" });
    setTimeout(() => (lockSpy = false), 1000);
  }
  $("#tabs").addEventListener("click", (e) => { const t = e.target.closest(".tab"); if (t) goToCat(t.dataset.cat); });
  $("#bento").addEventListener("click", (e) => { const t = e.target.closest("[data-goto]"); if (t) { e.preventDefault(); goToCat(t.dataset.goto); } });

  let catObserver;
  function observeCats() {
    catObserver?.disconnect();
    catObserver = new IntersectionObserver((entries) => {
      if (lockSpy) return;
      entries.forEach((en) => en.isIntersecting && setActiveTab(en.target.dataset.cat));
    }, { rootMargin: "-30% 0px -65% 0px" });
    $$(".menu-cat").forEach((s) => catObserver.observe(s));
  }

  /* ---------- Clicks globales ---------- */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (el) {
      const id = el.dataset.id || el.closest("[data-id]")?.dataset.id;
      const act = el.dataset.act;
      if (act === "add") add(id);
      if (act === "inc") setQty(id, (cart[id] || 0) + 1);
      if (act === "dec") setQty(id, (cart[id] || 0) - 1);
      if (act === "del") { const n = byId[id]?.name; setQty(id, 0); if (n) toast(`🗑️ ${n} eliminado`); }
      return;
    }
    const p = e.target.closest("[data-add]");
    if (p) add(slug(p.dataset.add.replace("|", " ")));
  });

  /* ---------- Panel del pedido ---------- */
  const cartEl = $("#cart"), overlay = $("#overlay");
  const openCart = () => { refreshOpenStatus(); cartEl.classList.add("is-open"); overlay.classList.add("is-open"); cartEl.setAttribute("aria-hidden", "false"); };
  const closeCart = () => { cartEl.classList.remove("is-open"); overlay.classList.remove("is-open"); cartEl.setAttribute("aria-hidden", "true"); };
  $("#cartOpen").addEventListener("click", openCart);
  $("#floatOrder").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeCart());

  /* Vaciar pedido: primer toque pide confirmación, segundo vacía */
  let clearArmed = false, clearTimer;
  function resetClear() {
    clearArmed = false; clearTimeout(clearTimer);
    const b = $("#cartClear"); b.classList.remove("is-armed"); b.textContent = "🗑️ Vaciar";
  }
  $("#cartClear").addEventListener("click", () => {
    const b = $("#cartClear");
    if (!clearArmed) {
      clearArmed = true; b.classList.add("is-armed"); b.textContent = "¿Seguro? Toca otra vez";
      clearTimer = setTimeout(resetClear, 3000);
      return;
    }
    Object.keys(cart).forEach((id) => { delete cart[id]; refreshControls(id); });
    notes = {}; saveNotes(); saveCart(); updateCartUI();
    toast("🗑️ Pedido vaciado");
  });

  function updateCartUI() {
    const count = cartCount(), total = cartTotal();
    $("#cartCount").textContent = count;
    $("#cartBtnTotal").textContent = count ? money(total) : "Vacío";
    $("#cartOpen").classList.toggle("has-items", count > 0);
    $("#cartClear").hidden = count === 0;
    resetClear();
    $("#cartSub").textContent = `${count} ${count === 1 ? "producto" : "productos"}`;
    $("#cartTotal").textContent = money(total);
    $("#floatCount").textContent = count;
    $("#floatTotal").textContent = money(total);
    $("#floatOrder").hidden = count === 0;
    const ids = Object.keys(cart);
    $("#cartBody").innerHTML = ids.length
      ? ids.map((id) => {
          const d = byId[id];
          const pic = d.img ? `<img class="cart-item__img" src="${imgUrl(d.img, 140, 140)}" alt="" />` : `<span class="cart-item__img">${catById[d.cat].icon}</span>`;
          const note = notes[id] || "";
          const chips = (NOTE_CHIPS[d.cat] || []).map((c) =>
            `<button type="button" class="note-chip${note.toLowerCase().includes(c.toLowerCase()) ? " is-on" : ""}" data-chip="${c}">${c}</button>`).join("");
          return `<div class="cart-item">${pic}
            <div><h4>${d.name}</h4><small>${money(d.price * cart[id])}</small></div>
            <div class="qty" data-id="${id}"><button data-act="dec" aria-label="Quitar uno">−</button><span>${cart[id]}</span><button data-act="inc" aria-label="Agregar uno">+</button></div>
            <button type="button" class="cart-item__del" data-act="del" data-id="${id}" aria-label="Eliminar ${d.name}" title="Eliminar">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>
            </button>
            <div class="cart-note" data-note-id="${id}">
              <label class="cart-note__field">
                <span>✏️</span>
                <input type="text" class="note-input" maxlength="80" placeholder="Agregar nota (ej. parte pecho)" value="${esc(note)}" />
              </label>
              ${chips ? `<div class="note-chips">${chips}</div>` : ""}
            </div>
          </div>`;
        }).join("")
      : `<div class="cart__empty"><b>🍗</b>Tu pedido está vacío.<br />Agrega tus platos favoritos de la carta.</div>`;
  }

  // Escribir nota (input, change y blur: cubre todos los teclados de celular)
  const onNote = (e) => {
    const inp = e.target.closest?.(".note-input");
    if (!inp) return;
    const box = inp.closest("[data-note-id]"), id = box.dataset.noteId;
    const v = inp.value.trim();
    if (v) notes[id] = inp.value; else delete notes[id];
    saveNotes();
    box.querySelectorAll(".note-chip").forEach((c) => c.classList.toggle("is-on", v.toLowerCase().includes(c.dataset.chip.toLowerCase())));
  };
  ["input", "change", "keyup", "compositionend"].forEach((ev) => $("#cartBody").addEventListener(ev, onNote));
  $("#cartBody").addEventListener("blur", onNote, true);
  // Lee las notas directamente de los campos (por si el teclado no avisó el último cambio)
  const syncNotesFromInputs = () => $$("#cartBody .note-input").forEach((inp) => onNote({ target: inp }));
  // Atajos rápidos (agregar / quitar del texto)
  $("#cartBody").addEventListener("click", (e) => {
    const chip = e.target.closest(".note-chip");
    if (!chip) return;
    const box = chip.closest("[data-note-id]"), inp = box.querySelector(".note-input");
    const parts = inp.value.split(",").map((s) => s.trim()).filter(Boolean);
    const i = parts.findIndex((p) => p.toLowerCase() === chip.dataset.chip.toLowerCase());
    if (i >= 0) parts.splice(i, 1); else parts.push(chip.dataset.chip);
    inp.value = parts.join(", ");
    inp.dispatchEvent(new Event("input", { bubbles: true }));
  });

  // Delivery / recojo
  $$('input[name="mode"]').forEach((r) => r.addEventListener("change", () => {
    $("#deliveryBox").style.display = $('input[name="mode"]:checked').value === "Delivery" ? "" : "none";
  }));

  /* ---------- Ubicación actual (GPS del celular) ---------- */
  let geo = null; // { lat, lng, acc }
  const mapsLink = (g) => `https://maps.google.com/?q=${g.lat.toFixed(6)},${g.lng.toFixed(6)}`;
  function setGeo(g) {
    geo = g;
    $("#geoStatus").hidden = !g;
    $("#geoBtn").hidden = !!g;
    if (g) { $("#geoLink").href = mapsLink(g); $("#addrErr").hidden = true; $("#custAddress").classList.remove("is-invalid"); $("#geoBtn").classList.remove("is-invalid"); }
  }
  $("#geoBtn").addEventListener("click", () => {
    if (!("geolocation" in navigator)) { toast("Tu navegador no permite compartir ubicación. Escribe tu dirección 🙏"); return; }
    const btn = $("#geoBtn");
    btn.disabled = true; $("#geoLabel").textContent = "Obteniendo ubicación…";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        btn.disabled = false; $("#geoLabel").textContent = "Usar mi ubicación actual";
        setGeo({ lat: pos.coords.latitude, lng: pos.coords.longitude, acc: Math.round(pos.coords.accuracy) });
        toast("📍 Ubicación agregada a tu pedido");
      },
      (err) => {
        btn.disabled = false; $("#geoLabel").textContent = "Usar mi ubicación actual";
        toast(err.code === 1 ? "Permiso de ubicación denegado. Escribe tu dirección o envíala por WhatsApp." : "No pudimos obtener tu ubicación. Escribe tu dirección.");
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
    );
  });
  $("#geoRemove").addEventListener("click", () => setGeo(null));

  /* ---------- Horario de atención (hora de Perú) ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  const nowDate = () => (window.__TITANIC_TEST_NOW__ ? new Date(window.__TITANIC_TEST_NOW__) : new Date());
  function limaNow() {
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
      timeZone: HORARIO.zona, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(nowDate()).map((p) => [p.type, p.value]));
    return { y: +parts.year, mo: +parts.month, d: +parts.day, h: +parts.hour, mi: +parts.minute };
  }
  const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const H_ABRE = toMin(HORARIO.abre), H_DELIV = toMin(HORARIO.deliveryHasta), H_CIERRA = toMin(HORARIO.cierra);
  const nowMin = () => { const { h, mi } = limaNow(); return h * 60 + mi; };
  // Abierto: se aceptan pedidos (al menos recojo)
  const isOpen = () => { if (HORARIO.activo === false) return true; const n = nowMin(); return n >= H_ABRE && n < H_CIERRA; };
  // Delivery: desde que abre hasta deliveryHasta (incluido ese minuto)
  const deliveryOk = () => { if (HORARIO.activo === false) return true; const n = nowMin(); return n >= H_ABRE && n <= H_DELIV; };
  const fmtMin = (min) => {
    const h = Math.floor(min / 60) % 24, mi = min % 60;
    return `${((h + 11) % 12) + 1}:${pad(mi)} ${h < 12 ? "a. m." : "p. m."}`;
  };
  const fmt12 = (h, mi = 0) => fmtMin(h * 60 + mi);
  function opensInText() {
    const n = nowMin();
    if (n >= H_CIERRA) return `Abrimos <b>mañana a las ${fmtMin(H_ABRE)}</b>`;
    const mins = H_ABRE - n;
    const hh = Math.floor(mins / 60), mm = mins % 60;
    return `Abrimos <b>hoy a las ${fmtMin(H_ABRE)}</b> (en ${[hh ? `${hh} h` : "", mm ? `${mm} min` : ""].filter(Boolean).join(" ")}).`;
  }
  function refreshOpenStatus() {
    const open = isOpen(), deliv = deliveryOk();
    $$(".js-open-chip").forEach((el) => {
      el.innerHTML = !open ? `🔒 Cerrado · abrimos ${fmtMin(H_ABRE)}`
        : deliv ? `<span class="dot"></span> Abierto · delivery y recojo`
        : `🏪 Solo recojo en local`;
      el.classList.toggle("is-closed", !open);
      el.classList.toggle("is-pickup", open && !deliv);
    });
    $$(".js-open-status").forEach((el) => (el.textContent = !open ? "🔴 Cerrado ahora" : deliv ? "🟢 Abierto ahora" : "🟡 Ahora solo recojo en local"));
    $("#cartClosed").hidden = open;
    $("#cartPickupOnly").hidden = !open || deliv;
    $("#modeDeliveryLabel").classList.toggle("is-off", open && !deliv);
  }
  function showHoursModal() {
    const { h, mi } = limaNow();
    $("#hoursNow").innerHTML = `Ahora son las <b>${fmt12(h, mi)}</b> en Perú. ${opensInText()}`;
    closeCart();
    $("#hoursModal").hidden = false;
  }
  function showPickupModal() {
    const { h, mi } = limaNow();
    $("#pickupNow").innerHTML = `Ahora son las <b>${fmt12(h, mi)}</b>: el delivery es hasta las <b>${fmtMin(H_DELIV)}</b>, pero aún puedes <b>recoger tu pedido en el local</b> hasta las <b>${fmtMin(H_CIERRA)}</b>`;
    closeCart();
    $("#orderModal").hidden = true;
    $("#pickupModal").hidden = false;
  }
  $("#pickupSwitch").addEventListener("click", () => {
    const r = $('input[name="mode"][value="Recojo en local"]');
    r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true }));
    $("#addrErr").hidden = true; $("#custAddress").classList.remove("is-invalid"); $("#geoBtn").classList.remove("is-invalid");
    $("#pickupModal").hidden = true;
    openCart();
    toast("🏪 Cambiado a recojo en local");
  });
  refreshOpenStatus();
  setInterval(refreshOpenStatus, 30000);

  /* ---------- Modales (cerrar) ---------- */
  $$(".wa-modal").forEach((m) => m.addEventListener("click", (e) => {
    if (e.target === m || e.target.closest("[data-close], [data-wa-close]")) m.hidden = true;
  }));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") $$(".wa-modal").forEach((m) => (m.hidden = true)); });

  /* ---------- WhatsApp ---------- */
  const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  const waApp = (text) => `whatsapp://send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
  const waWeb = (text) => `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
  const UA = navigator.userAgent;
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(UA) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(UA));

  /* Celular: abre la APP directo (whatsapp://) y si no está instalada usa wa.me. */
  function launchMobile(text) {
    let left = false;
    const mark = () => { left = true; };
    window.addEventListener("blur", mark, { once: true });
    document.addEventListener("visibilitychange", mark, { once: true });
    location.href = waApp(text);
    setTimeout(() => {
      window.removeEventListener("blur", mark);
      document.removeEventListener("visibilitychange", mark);
      if (!left && !document.hidden) location.href = waLink(text);
    }, 1800);
  }
  /* Mensaje simple (botones "Pedir ahora", flotante, contacto) */
  function openWhatsApp(text) {
    if (!isOpen()) { showHoursModal(); return; }
    if (isMobile) { launchMobile(text); return; }
    closeCart();
    $("#waModal").hidden = false;
    $("#waAppBtn").onclick = () => { location.href = waApp(text); $("#waModal").hidden = true; };
    $("#waWebBtn").onclick = () => { window.open(waWeb(text), "_blank", "noopener"); $("#waModal").hidden = true; };
  }

  const HELLO = "¡Hola El Titanic! 👋 Quisiera hacer un pedido.";
  $$(".js-wa").forEach((a) => {
    a.href = waLink(HELLO);
    a.removeAttribute("target");
    a.addEventListener("click", (e) => { e.preventDefault(); openWhatsApp(HELLO); });
  });

  /* ---------- Mensaje del pedido (*negrita*, _cursiva_) ---------- */
  const LINE = "━━━━━━━━━━━━━━━━━━";
  function buildOrderMessage({ mode, name, addr, code }) {
    const t = limaNow();
    const items = Object.entries(cart);
    const count = cartCount();
    const m = [
      "🎄🍗 *EL TITANIC* 🥢🎄",
      "_Pollería & Chifa_",
      LINE,
      `🧾 *NUEVO PEDIDO* · #${code}`,
      `📅 ${pad(t.d)}/${pad(t.mo)}/${t.y}  ·  🕐 ${pad(t.h)}:${pad(t.mi)}`,
      LINE,
      "",
      `🛒 *DETALLE* (${count} ${count === 1 ? "producto" : "productos"})`,
      "",
    ];
    items.forEach(([id, q]) => {
      const d = byId[id];
      m.push(`${catById[d.cat].icon} *${q}x* ${d.name}`);
      m.push(`      ↳ ${q > 1 ? `${q} × S/ ${d.price.toFixed(2)} = ` : ""}*${money(d.price * q)}*`);
      if (notes[id]?.trim()) m.push(`      📝 _${notes[id].trim().replace(/[_*~]/g, "")}_`);
    });
    m.push("", LINE, `💰 *TOTAL A PAGAR: ${money(cartTotal())}*`, LINE, "");
    m.push(`👤 *Cliente:* ${name}`);
    m.push(`${mode === "Delivery" ? "🛵" : "🏪"} *Modalidad:* ${mode}`);
    if (mode === "Delivery") {
      if (addr) m.push(`🏠 *Dirección:* ${addr}`);
      if (geo) m.push(`📍 *Ubicación:* ${mapsLink(geo)}`);
    }
    m.push("", "🙌 _¡Gracias! Quedo atento(a) a la confirmación._");
    return m.join("\n");
  }

  /* ---------- Validaciones ---------- */
  function setError(inputEl, errEl, show) {
    errEl.hidden = !show;
    if (inputEl) inputEl.classList.toggle("is-invalid", show);
  }
  function validateOrder() {
    const mode = $('input[name="mode"]:checked').value;
    const name = $("#custName").value.trim();
    const addr = $("#custAddress").value.trim();
    const nameOk = name.length >= 2;
    const addrOk = mode !== "Delivery" || !!geo || addr.length >= 5;
    setError($("#custName"), $("#nameErr"), !nameOk);
    setError($("#custAddress"), $("#addrErr"), !addrOk);
    $("#geoBtn").classList.toggle("is-invalid", !addrOk);
    if (!nameOk || !addrOk) {
      const first = !nameOk ? $("#custName") : $("#custAddress");
      first.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => first.focus({ preventScroll: true }), 300);
      toast(!nameOk ? "✍️ Falta tu nombre" : "📍 Falta tu ubicación o dirección");
      return null;
    }
    return { mode, name, addr };
  }
  $("#custName").addEventListener("input", () => {
    if ($("#custName").value.trim().length >= 2) setError($("#custName"), $("#nameErr"), false);
  });
  $("#custAddress").addEventListener("input", () => {
    if ($("#custAddress").value.trim().length >= 5) {
      setError($("#custAddress"), $("#addrErr"), false);
      $("#geoBtn").classList.remove("is-invalid");
    }
  });

  /* ---------- Confirmación y envío ---------- */
  let pending = null; // { msg, code }
  function orderCode() {
    const t = limaNow();
    return `T${pad(t.d)}${pad(t.h)}${pad(t.mi)}${Math.floor(Math.random() * 90 + 10)}`;
  }
  function showConfirm(data) {
    const code = orderCode();
    const msg = buildOrderMessage({ ...data, code });
    pending = { msg, code, mode: data.mode };
    const rows = Object.entries(cart).map(([id, q]) => {
      const d = byId[id];
      const nt = notes[id]?.trim() ? `<small>📝 ${esc(notes[id].trim())}</small>` : "";
      return `<li><span><b>${q}x</b> ${d.name}${nt}</span><b>${money(d.price * q)}</b></li>`;
    }).join("");
    const where = data.mode === "Delivery"
      ? [data.addr ? `🏠 ${esc(data.addr)}` : "", geo ? "📍 Ubicación actual agregada" : ""].filter(Boolean).join("<br />")
      : "🏪 Recojo en el local";
    $("#orderSum").innerHTML = `
      <ul class="order-items">${rows}</ul>
      <div class="order-total"><span>Total a pagar</span><strong>${money(cartTotal())}</strong></div>
      <div class="order-who"><span>👤 ${esc(data.name)}</span><span>${data.mode === "Delivery" ? "🛵 Delivery" : "🏪 Recojo"}</span><span class="order-where">${where}</span></div>`;
    $("#orderActions").innerHTML = isMobile
      ? `<button class="btn btn--wa btn--block btn--lg" data-send="app"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><use href="#i-wa"/></svg> Sí, enviar por WhatsApp</button>`
      : `<button class="btn btn--wa btn--block btn--lg" data-send="app">💻 Enviar con WhatsApp (aplicación)</button>
         <button class="btn btn--wa-outline btn--block btn--lg" data-send="web">🌐 Enviar con WhatsApp Web</button>`;
    $$("#orderModal .order-step").forEach((s) => (s.hidden = s.dataset.step !== "confirm"));
    closeCart();
    $("#orderModal").hidden = false;
  }
  $("#orderActions").addEventListener("click", (e) => {
    const b = e.target.closest("[data-send]");
    if (!b || !pending) return;
    if (!isOpen()) { $("#orderModal").hidden = true; showHoursModal(); return; }
    if (pending.mode === "Delivery" && !deliveryOk()) { showPickupModal(); return; }
    // Se muestra la confirmación primero: al volver de WhatsApp el cliente la verá.
    $("#sentCode").textContent = `#${pending.code}`;
    $("#sentRetry").href = waLink(pending.msg);
    $$("#orderModal .order-step").forEach((s) => (s.hidden = s.dataset.step !== "sent"));
    const chk = $("#orderModal .success-check");
    chk.classList.remove("play"); void chk.offsetWidth; chk.classList.add("play");
    if (b.dataset.send === "web") window.open(waWeb(pending.msg), "_blank", "noopener");
    else if (isMobile) launchMobile(pending.msg);
    else location.href = waApp(pending.msg);
    // Pedido enviado: el carrito queda vacío (el mensaje ya está listo en WhatsApp y en "intentarlo de nuevo")
    setTimeout(emptyCart, 300);
  });
  function emptyCart() {
    Object.keys(cart).forEach((id) => { delete cart[id]; refreshControls(id); });
    notes = {}; updateCartUI();
  }
  $("#orderEdit").addEventListener("click", () => { $("#orderModal").hidden = true; openCart(); });
  $("#orderNew").addEventListener("click", () => {
    emptyCart();
    $("#orderModal").hidden = true;
    document.getElementById("carta").scrollIntoView({ behavior: "smooth" });
  });

  $("#sendOrder").addEventListener("click", () => {
    if (!cartCount()) { toast("Agrega al menos un plato 🍗"); return; }
    syncNotesFromInputs();
    if (!isOpen()) { showHoursModal(); return; }
    if ($('input[name="mode"]:checked').value === "Delivery" && !deliveryOk()) { showPickupModal(); return; }
    const data = validateOrder();
    if (!data) return;
    showConfirm(data);
  });

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(text) {
    const t = $("#toast");
    t.textContent = text; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
  }

  /* ---------- Header y menú móvil ---------- */
  const header = $("#header");
  const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const nav = $("#nav"), burger = $("#burger");
  burger.addEventListener("click", () => { nav.classList.toggle("is-open"); burger.classList.toggle("is-open"); });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("is-open"); burger.classList.remove("is-open"); }));

  /* ---------- Animaciones de entrada ---------- */
  $$(".hero__chips, .hero__kicker, .hero__title .line, .hero__lead, .hero__ctas, .hero__visual").forEach((el, i) => {
    el.classList.add("reveal-up"); el.style.animationDelay = `${0.1 + i * 0.12}s`;
  });
  requestAnimationFrame(() => document.body.classList.add("is-loaded"));

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); revealObs.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$(".section__head, .combo, .pillars li, .about__copy, .contact__card").forEach((el) => el.classList.add("reveal"));
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; revealObs.observe(el); });

  /* ---------- Luces navideñas y adornos ---------- */
  const COLORS = ["#D8121F", "#F5B301", "#1E9E4F", "#2F80ED", "#FF6A13"];
  $("#lights").innerHTML = Array.from({ length: 40 }, (_, i) =>
    `<i style="--c:${COLORS[i % COLORS.length]};--d:${(i % 5) * 0.3}s"></i>`).join("");
  $("#ornaments").innerHTML = [
    { x: 6, len: 70, c: "#D8121F" }, { x: 14, len: 120, c: "#F5B301" }, { x: 24, len: 50, c: "#1E9E4F" },
    { x: 78, len: 90, c: "#F5B301" }, { x: 88, len: 140, c: "#D8121F" }, { x: 95, len: 60, c: "#1E9E4F" },
  ].map((o, i) => `<span class="orn" style="left:${o.x}%;--len:${o.len}px;--c:${o.c};animation-delay:${-i * 0.7}s"><b></b></span>`).join("");

  /* ---------- Nieve + brasas en el hero ---------- */
  const cv = $("#sparks"), ctx = cv.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let parts = [], W = 0, H = 0;
  const dpr = devicePixelRatio || 1;
  const resize = () => { W = cv.width = cv.offsetWidth * dpr; H = cv.height = cv.offsetHeight * dpr; };
  const snow = (top) => ({ t: "s", x: Math.random() * W, y: top ? -10 : Math.random() * H, r: (Math.random() * 2.4 + .8) * dpr, vy: (Math.random() * .8 + .35) * dpr, vx: (Math.random() - .5) * .4, a: Math.random() * .6 + .35 });
  const ember = () => ({ t: "e", x: Math.random() * W, y: H + 10, r: (Math.random() * 1.8 + .6) * dpr, vy: -(Math.random() * 1.3 + .5) * dpr, vx: (Math.random() - .5) * .6, life: 1, hue: 20 + Math.random() * 30 });
  function tick() {
    if (parts.filter((p) => p.t === "s").length < 110) parts.push(snow(true));
    if (parts.filter((p) => p.t === "e").length < 35) parts.push(ember());
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      ctx.beginPath();
      if (p.t === "s") {
        p.y += p.vy; p.x += p.vx + Math.sin(p.y / 50) * .4;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.shadowBlur = 0; ctx.fillStyle = `rgba(255,255,255,${p.a})`; ctx.fill();
      } else {
        p.x += p.vx + Math.sin(p.y / 60) * .3; p.y += p.vy; p.life -= .004;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue},100%,60%,${Math.max(p.life, 0)})`;
        ctx.shadowBlur = 10; ctx.shadowColor = `hsl(${p.hue},100%,55%)`; ctx.fill();
      }
    }
    parts = parts.filter((p) => (p.t === "s" ? p.y < H + 10 : p.life > 0 && p.y > -10));
    requestAnimationFrame(tick);
  }
  if (!reduce) { resize(); for (let i = 0; i < 80; i++) parts.push(snow(false)); addEventListener("resize", resize); tick(); }

  /* Entrada desde el QR (…/?carta#carta): sin slider y directo a la carta */
  const FROM_QR = location.hash === "#carta" || new URLSearchParams(location.search).has("carta");

  /* ---------- Slider de bienvenida (1 vez por visita) ---------- */
  (function intro() {
    const el = $("#intro");
    let seen = false;
    try { seen = sessionStorage.getItem("titanic-intro") === "1"; } catch {}
    if (seen) return;
    const slides = $$(".intro__slide", el), dots = $$("#introDots button");
    let idx = 0, timer, closed = false;
    el.hidden = false;
    document.body.classList.add("intro-open");
    requestAnimationFrame(() => el.classList.add("is-in"));

    const go = (n) => {
      idx = n;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === idx));
      dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
      clearTimeout(timer);
      // Las primeras láminas avanzan solas; la última ("Ver la carta") se queda hasta que el cliente toque el botón
      if (idx < slides.length - 1) timer = setTimeout(() => go(idx + 1), 1700);
    };
    function close() {
      if (closed) return;
      closed = true; clearTimeout(timer);
      try { sessionStorage.setItem("titanic-intro", "1"); } catch {}
      el.classList.add("is-out");
      document.body.classList.remove("intro-open");
      setTimeout(() => { el.hidden = true; }, 420);
    }
    dots.forEach((d, i) => d.addEventListener("click", (e) => { e.stopPropagation(); go(i); }));
    $("#introSkip").addEventListener("click", (e) => { e.stopPropagation(); close(); });
    $("#introGo").addEventListener("click", (e) => {
      e.stopPropagation(); close();
      setTimeout(() => {
        const y = $("#carta").getBoundingClientRect().top + scrollY - $("#header").offsetHeight + 10;
        scrollTo({ top: y, behavior: "smooth" });
      }, 380);
    });
    el.addEventListener("click", () => { if (idx < slides.length - 1) go(idx + 1); });
    let x0 = null;
    el.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    el.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { e.preventDefault(); go(Math.max(0, Math.min(slides.length - 1, idx + (dx < 0 ? 1 : -1)))); }
    });
    go(0);

    // nieve suave del intro
    const c = $("#introSnow"), cx = c.getContext("2d"), r = devicePixelRatio || 1;
    const fit = () => { c.width = innerWidth * r; c.height = innerHeight * r; };
    fit(); addEventListener("resize", fit);
    const fl = Array.from({ length: 70 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, s: (Math.random() * 2 + .8) * r, v: (Math.random() * .7 + .3) * r }));
    (function snow() {
      if (closed && el.hidden) return;
      cx.clearRect(0, 0, c.width, c.height);
      cx.fillStyle = "rgba(255,255,255,.75)";
      fl.forEach((f) => { f.y += f.v; f.x += Math.sin(f.y / 40) * .3; if (f.y > c.height) { f.y = -5; f.x = Math.random() * c.width; } cx.beginPath(); cx.arc(f.x, f.y, f.s, 0, 7); cx.fill(); });
      requestAnimationFrame(snow);
    })();
  })();

  $("#year").textContent = new Date().getFullYear();
  renderMenu();
  updateCartUI();

  if (FROM_QR) {
    const toCarta = () => {
      const y = $("#carta").getBoundingClientRect().top + scrollY - $("#header").offsetHeight + 10;
      scrollTo({ top: y, behavior: "instant" });
    };
    requestAnimationFrame(toCarta);
    addEventListener("load", () => setTimeout(toCarta, 50), { once: true });
  }
})();
