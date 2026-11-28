/* =========================================================
   CARTA DE EL TITANIC — solo los platos de la carta oficial.
   Orden: brasa, broaster, chifa, carta, especiales, parrillas, guarniciones, bebidas.
   - price: precio en soles (S/).
   - img:  foto del plato. Puede ser:
           px(ID)          → foto de Pexels
           wm("ruta")      → foto de Wikimedia Commons
           "ID-unsplash"   → foto de Unsplash
           "assets/img/x.jpg" → foto propia del local (recomendado)
   - desc: solo lo que dice la carta (o una línea simple del plato).
   ========================================================= */

const WHATSAPP_NUMBER = "51931183556"; // 51 = Perú
const PHONE_DISPLAY = "931 183 556";

// Horario para recibir pedidos por WhatsApp (hora de Perú, formato 24 h "HH:MM")
// - abre: desde esta hora se aceptan pedidos (delivery y recojo)
// - deliveryHasta: último minuto con delivery (incluido). Después solo recojo en local.
// - cierra: desde esta hora ya no se aceptan pedidos ("24:00" = medianoche)
// - activo: true = se respeta el horario | false = se aceptan pedidos a cualquier hora (modo prueba)
const HORARIO = { activo: true, abre: "17:30", deliveryHasta: "23:30", cierra: "24:00", zona: "America/Lima" };

const px = (id, w = 640) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const wm = (path, w = 500) => {
  const file = path.split("/").pop();
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${w}px-${file}`;
};

// Complementos de parrillas y anticuchos
const CON_PAPAS = "Con papa sancochada o papa frita + ensalada + cremas.";

const CATEGORIES = [
  { id: "brasa",       name: "Pollos a la Brasa",     short: "A la Brasa",   icon: "🔥", tagline: "Dorados al carbón",
    cover: px(27643014, 1400) },
  { id: "broaster",    name: "Broaster",               short: "Broaster",     icon: "🍗", tagline: "Crocante por fuera, suave por dentro",
    cover: px(16936596, 1400) },
  { id: "chifa",       name: "Menú Chifa",             short: "Menú Chifa",   icon: "🥢", tagline: "El sabor del wok",
    cover: "1694440859324-3147496edd56" },
  { id: "carta",       name: "Platos a la Carta",      short: "A la Carta",   icon: "🍽️", tagline: "Para disfrutar en familia",
    cover: wm("d/df/Kam_lu_wantán.jpg", 1280) },
  { id: "especiales",  name: "Platos Especiales",      short: "Especiales",   icon: "⭐", tagline: "Lo mejor de nuestra cocina chifa",
    cover: px(37173662, 1400) },
  { id: "parrillas",   name: "Parrillas & Anticuchos", short: "Parrillas",    icon: "🥩", tagline: "Con papa sancochada o frita, ensalada y cremas",
    cover: wm("d/df/Anticuchos_-_Flickr_-_rvcolmenares.jpg", 1280) },
  { id: "guarniciones", name: "Guarniciones",          short: "Guarniciones", icon: "🥟", tagline: "Para acompañar tu pedido",
    cover: wm("e/eb/Wan_Tan_frito_peru.jpg", 960) },
  { id: "bebidas",     name: "Bebidas",                short: "Bebidas",      icon: "🥤", tagline: "Refrescos, gaseosas, cervezas y calientes", layout: "list",
    cover: px(28490841, 1400) },
];

const MENU = [
  /* ================= POLLOS A LA BRASA ================= */
  { cat: "brasa", group: "Familiar", name: "1 Pollo a la Brasa Entero", price: 65,
    img: px(27643014), desc: "Papas fritas + ensalada + cremas." },
  { cat: "brasa", group: "Familiar", name: "1/2 Pollo a la Brasa", price: 34,
    img: px(34110273), desc: "Papas fritas + ensalada + cremas." },
  { cat: "brasa", group: "Personales", name: "1/4 Pollo a la Brasa", price: 16,
    img: "assets/img/pollo-brasa-cuarto.webp", desc: "Papas fritas + ensalada + cremas." },
  { cat: "brasa", group: "Personales", name: "1/8 Pollo a la Brasa", price: 12,
    img: "assets/img/pollo-brasa-cuarto.webp", desc: "Papas fritas + ensalada + cremas." },
  { cat: "brasa", group: "Combox", name: "Mostro", price: 18,
    img: "assets/img/mostro.webp", desc: "1/4 de pollo + chaufa + papas fritas + ensalada + cremas." },
  { cat: "brasa", group: "Combox", name: "Mostrito", price: 13,
    img: "assets/img/mostro.webp", desc: "1/8 de pollo + chaufa + papas fritas + ensalada + cremas." },
  { cat: "brasa", group: "A lo Pobre", name: "Mostrito a lo Pobre", price: 16,
    img: "assets/img/a-lo-pobre.webp", desc: "1/8 de pollo + chaufa + papas fritas + plátano frito + huevo frito." },
  { cat: "brasa", group: "A lo Pobre", name: "Chaufabrasa a lo Pobre", price: 19,
    img: "assets/img/a-lo-pobre.webp", desc: "1/4 de pollo + chaufa + huevo frito + plátano frito + papas fritas + ensalada + cremas." },
  { cat: "brasa", group: "Aeropuerto a la Brasa", name: "Aeropuerto a la Brasa de 1/4", price: 19,
    img: "assets/img/aeropuerto-brasa.webp", desc: "Aeropuerto con 1/4 de pollo a la brasa." },
  { cat: "brasa", group: "Aeropuerto a la Brasa", name: "Aeropuerto a la Brasa de 1/8", price: 14,
    img: "assets/img/aeropuerto-brasa.webp", desc: "Aeropuerto con 1/8 de pollo a la brasa." },

  /* ================= BROASTER ================= */
  { cat: "broaster", group: "Broaster", name: "Broaster", price: 8,
    img: "assets/img/broaster.webp", desc: "Pollo broaster bien crocante." },
  { cat: "broaster", group: "Broaster", name: "Pollo Broaster", price: 10,
    img: "assets/img/broaster.webp", desc: "Pollo broaster crocante." },
  { cat: "broaster", group: "Con chaufa", name: "Chaufabroaster", price: 10,
    img: "assets/img/chaufabroaster.webp", desc: "Pollo broaster + chaufa." },
  { cat: "broaster", group: "Con chaufa", name: "Chaufamolleja", price: 16,
    img: "assets/img/chaufamolleja.webp", desc: "Mollejitas + chaufa." },

  /* ================= MENÚ CHIFA ================= */
  { cat: "chifa", name: "Chaufa", price: 12, img: "assets/img/chaufa.webp", desc: "Arroz chaufa al wok." },
  { cat: "chifa", name: "Combinado", price: 18, img: "assets/img/combinado.webp", desc: "Combinado chifa." },
  { cat: "chifa", name: "Aeropuerto", price: 14, img: "assets/img/aeropuerto.webp", desc: "Aeropuerto chifa." },
  { cat: "chifa", name: "Tallarín Saltado", price: 19, img: wm("1/1e/Tallarin_Saltado_Peru.jpg"), desc: "Tallarín saltado al wok." },
  { cat: "chifa", name: "Pollo Enrollado", price: 14, img: "assets/img/pollo-enrollado.webp", desc: "Pollo enrollado." },
  { cat: "chifa", name: "Chaufa de Carne", price: 18, img: wm("0/07/Arroz_chaufa_de_carne_Chiquián_Ancash_22112009.JPG"), desc: "Arroz chaufa de carne al wok." },
  { cat: "chifa", name: "Chaufa de Chancho", price: 18, img: "assets/img/chaufa-chancho.webp", desc: "Arroz chaufa de chancho al wok." },
  { cat: "chifa", name: "Pollo con Brócoli", price: 17, img: px(262973), desc: "Pollo con brócoli." },
  { cat: "chifa", name: "Tipacay", price: 19, img: px(5848525), desc: "Pollo tipacay en salsa agridulce." },
  { cat: "chifa", name: "Limoncay", price: 18, img: px(8228459), desc: "Pollo limoncay en salsa de limón." },
  { cat: "chifa", name: "Brócoli con Carne", price: 18, img: px(31867670), desc: "Brócoli con carne." },
  { cat: "chifa", name: "Lomo Saltado", price: 18, img: px(28503593), desc: "Lomo saltado." },
  { cat: "chifa", name: "Tortilla de Pollo", price: 17, img: "assets/img/tortilla-pollo.webp", desc: "Tortilla de pollo." },
  { cat: "chifa", name: "Alitas con Tamarindo", price: 19, img: px(40070469), desc: "Alitas en salsa de tamarindo." },
  { cat: "chifa", name: "Alitas con Brócoli", price: 18, img: px(37187935), desc: "Alitas con brócoli." },

  /* ================= PLATOS A LA CARTA ================= */
  { cat: "carta", name: "Pollo con Verduras", price: 18, img: px(8995196), desc: "Pollo con verduras." },
  { cat: "carta", name: "Tallarín con Pollo en Trozos", price: 19, img: wm("9/95/Tallarin_saltado_con_pollo_en_trozos_28042010.JPG"), desc: "Tallarín con pollo en trozos." },
  { cat: "carta", name: "Chaufa con Pollo en Trozos", price: 17, img: "assets/img/chaufa-pollo-trozos.webp", desc: "Chaufa con pollo en trozos." },
  { cat: "carta", name: "Kaluwantan", price: 19, img: wm("d/df/Kam_lu_wantán.jpg"), desc: "Kaluwantan." },
  { cat: "carta", name: "Pollo Enrollado", price: 19, img: "assets/img/pollo-enrollado.webp", desc: "Pollo enrollado a la carta." },
  { cat: "carta", name: "Chifaucay", price: 18, img: wm("c/c0/Pollo_Chijaukay.jpg"), desc: "Pollo chifaucay." },
  { cat: "carta", name: "Pollo con Durazno", price: 19, img: "assets/img/pollo-durazno.webp", desc: "Pollo con durazno." },

  /* ================= PLATOS ESPECIALES ================= */
  { cat: "especiales", name: "Tallarín Samsin", price: 21, img: wm("a/a3/Tallarines_Chifa.jpg"), desc: "Tallarín samsin." },
  { cat: "especiales", name: "Tallarín con Langostino", price: 22, img: px(3727197), desc: "Tallarín con langostino." },
  { cat: "especiales", name: "Tallarín Especial", price: 22, img: px(3727198), desc: "Tallarín especial." },
  { cat: "especiales", name: "Chaufa Especial", price: 20, img: px(37173662), desc: "Chaufa especial." },
  { cat: "especiales", name: "Aeropuerto Especial", price: 19, img: wm("8/8d/Aeropuerto_Peruano.jpg"), desc: "Aeropuerto especial." },
  { cat: "especiales", name: "Combinado Especial", price: 22, img: wm("b/b4/Combinado_12032009.JPG"), desc: "Combinado especial." },
  { cat: "especiales", name: "Sopa Wantan Especial", price: 12, img: px(19811262), desc: "Sopa wantan especial." },
  { cat: "especiales", name: "Pollo Cinco Sabores", price: 25, img: wm("3/34/Pollo_cinco_sabores_-_Cajamarca.JPG"), desc: "Pollo cinco sabores." },
  { cat: "especiales", name: "Taipa a la Plancha", price: 48, img: wm("6/6d/Chifa_Lio_San_taypa_a_la_plancha.jpg"), desc: "Taipa a la plancha." },

  /* ================= PARRILLAS & ANTICUCHOS ================= */
  { cat: "parrillas", group: "Parrillas", name: "Pollo a la Parrilla", price: 17,
    img: px(34138804), desc: CON_PAPAS },
  { cat: "parrillas", group: "Parrillas", name: "Parrilla de Carne", price: 19,
    img: px(27643030), desc: CON_PAPAS },
  { cat: "parrillas", group: "Parrillas", name: "Chuleta a la Parrilla", price: 20,
    img: px(34305983), desc: CON_PAPAS },
  { cat: "parrillas", group: "Anticuchos", name: "Triple Sabor Titanic", price: 19,
    img: "assets/img/triple-sabor.webp", desc: "01 anticucho de pollo + 01 anticucho de carne + 01 anticucho de corazón + papas + ensalada + cremas." },
  { cat: "parrillas", group: "Anticuchos", name: "Anticucho de Corazón", price: 17,
    img: wm("f/f7/Anticuchos_on_a_skewer,_Raices_Peruvian_Cuisine.jpg"), desc: CON_PAPAS },
  { cat: "parrillas", group: "Anticuchos", name: "Anticucho de Carne", price: 18,
    img: px(32757019), desc: CON_PAPAS },
  { cat: "parrillas", group: "Anticuchos", name: "Anticucho de Pollo", price: 16,
    img: px(5840330), desc: CON_PAPAS },
  { cat: "parrillas", group: "Anticuchos", name: "Mollejitas", price: 16,
    img: "https://upload.wikimedia.org/wikipedia/commons/9/90/Anticuchos_y_mollejitas.jpg", desc: CON_PAPAS },

  /* ================= GUARNICIONES ================= */
  { cat: "guarniciones", name: "Wantan Frito", price: 10, img: wm("e/eb/Wan_Tan_frito_peru.jpg"), desc: "Wantanes fritos y crocantes." },
  { cat: "guarniciones", name: "Nabo", price: 8, img: wm("d/de/Nabo_encurtido.jpg"), desc: "Nabo encurtido." },

  /* ================= BEBIDAS ================= */
  { cat: "bebidas", group: "Refrescos", name: "Chicha Morada (1 L)", price: 9 },
  { cat: "bebidas", group: "Refrescos", name: "Limonada Frozen (1 L)", price: 10 },
  { cat: "bebidas", group: "Gaseosas", name: "Gaseosa 3 L", price: 17 },
  { cat: "bebidas", group: "Gaseosas", name: "Gaseosa 2 L", price: 15 },
  { cat: "bebidas", group: "Gaseosas", name: "Gaseosa 1 ½ L", price: 11 },
  { cat: "bebidas", group: "Gaseosas", name: "Gaseosa 1 L", price: 9 },
  { cat: "bebidas", group: "Gaseosas", name: "Gordita", price: 5 },
  { cat: "bebidas", group: "Gaseosas", name: "Gaseosa Personal Descartable", price: 4 },
  { cat: "bebidas", group: "Gaseosas", name: "Gaseosa Personal de Vidrio", price: 3.5 },
  { cat: "bebidas", group: "Cervezas y más", name: "Agua Mineral", price: 3 },
  { cat: "bebidas", group: "Cervezas y más", name: "Cerveza Rubia", price: 9 },
  { cat: "bebidas", group: "Cervezas y más", name: "Cerveza Negra", price: 10 },
  { cat: "bebidas", group: "Cervezas y más", name: "Vino", price: 25 },
  { cat: "bebidas", group: "Bebidas Calientes", name: "Infusiones", price: 3 },
  { cat: "bebidas", group: "Bebidas Calientes", name: "Café", price: 3.5 },
];

// Fotos de cada grupo de bebidas (vista tipo pizarra)
const GROUP_IMAGES = {
  "Refrescos": px(28490841),
  "Gaseosas": "1594971475674-6a97f8fe8c2b",
  "Cervezas y más": "1608270586620-248524c67de9",
  "Bebidas Calientes": "1610632380989-680fe40816c6",
};

// Selección navideña "Para compartir en familia" (platos que SÍ están en la carta)
const NAVIDAD = [
  ["brasa", "1 Pollo a la Brasa Entero"], ["brasa", "1/2 Pollo a la Brasa"], ["carta", "Kaluwantan"],
  ["especiales", "Taipa a la Plancha"], ["parrillas", "Triple Sabor Titanic"], ["especiales", "Chaufa Especial"],
  ["especiales", "Pollo Cinco Sabores"], ["especiales", "Combinado Especial"],
];
