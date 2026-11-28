/* =========================================================
   CARTA DE EL TITANIC — solo los platos de la carta oficial.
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
const HORARIO = { activo: false, abre: "17:30", deliveryHasta: "23:30", cierra: "24:00", zona: "America/Lima" };

const px = (id, w = 640) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const wm = (path, w = 500) => {
  const file = path.split("/").pop();
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${w}px-${file}`;
};

const CATEGORIES = [
  { id: "brasa",      name: "Pollos a la Brasa",     short: "A la Brasa",  icon: "🔥", tagline: "Dorados al carbón",
    cover: px(27643014, 1400) },
  { id: "broaster",   name: "Broaster",               short: "Broaster",    icon: "🍗", tagline: "Crocante por fuera, suave por dentro",
    cover: px(16936596, 1400) },
  { id: "parrillas",  name: "Parrillas & Anticuchos", short: "Parrillas",   icon: "🥩", tagline: "Directo del carbón a tu mesa",
    cover: wm("d/df/Anticuchos_-_Flickr_-_rvcolmenares.jpg", 1280) },
  { id: "chifa",      name: "Menú Chifa",             short: "Menú Chifa",  icon: "🥢", tagline: "El sabor del wok",
    cover: "1694440859324-3147496edd56" },
  { id: "carta",      name: "Platos a la Carta",      short: "A la Carta",  icon: "🍽️", tagline: "Para disfrutar en familia",
    cover: wm("d/df/Kam_lu_wantán.jpg", 1280) },
  { id: "especiales", name: "Platos Especiales",      short: "Especiales",  icon: "⭐", tagline: "Lo mejor de nuestra cocina chifa",
    cover: px(37173662, 1400) },
  { id: "bebidas",    name: "Bebidas",                short: "Bebidas",     icon: "🥤", tagline: "Limonadas, gaseosas, calientes y más", layout: "list",
    cover: px(28490841, 1400) },
];

const MENU = [
  /* ================= POLLOS A LA BRASA ================= */
  { cat: "brasa", group: "Familiar", name: "1 Pollo a la Brasa Entero", price: 63,
    img: px(27643014), desc: "Papas fritas + ensalada + cremas." },
  { cat: "brasa", group: "Familiar", name: "1/2 Pollo a la Brasa", price: 33,
    img: px(34110273), desc: "Papas fritas + ensalada + cremas." },
  { cat: "brasa", group: "Personales", name: "1/4 Pollo a la Brasa", price: 17,
    img: wm("1/1a/Pollo_a_la_brasa_pierna_con_papas.JPG"), desc: "Papas fritas + ensalada + cremas." },
  { cat: "brasa", group: "Personales", name: "1/8 Pollo a la Brasa", price: 12,
    img: wm("1/1e/Un_cuarto_de_Pollo_a_la_Brasa.JPG"), desc: "Papas fritas + ensalada + cremas." },
  { cat: "brasa", group: "Combox", name: "Mostro", price: 17,
    img: wm("7/76/Pollo_a_la_brasa_con_arroz.jpg"), desc: "1/4 pollo a la brasa + chaufa + papas fritas + ensalada + cremas." },
  { cat: "brasa", group: "Combox", name: "Mostrito", price: 12,
    img: px(34463118), desc: "1/8 pollo a la brasa + chaufa + papas fritas + ensalada + cremas." },
  { cat: "brasa", group: "A lo Pobre", name: "Mostro a lo Pobre", price: 18,
    img: px(34130779), desc: "1/8 pollo a la brasa + chaufa + papas fritas + ensalada + plátanos fritos + crema." },
  { cat: "brasa", group: "A lo Pobre", name: "Mostrito a lo Pobre", price: 15,
    img: px(38191037), desc: "1/8 pollo a la brasa + chaufa + papas fritas + ensalada + cremas." },

  /* ================= BROASTER ================= */
  { cat: "broaster", name: "Broaster", price: 8,
    img: px(17282046), desc: "Pollo broaster bien crocante." },
  { cat: "broaster", name: "Pollos Broaster", price: 10,
    img: px(16936596), desc: "Pollo broaster crocante." },
  { cat: "broaster", name: "Chaufa Broaster", price: 10,
    img: px(24206106), desc: "Arroz chaufa con pollo broaster." },

  /* ================= PARRILLAS & ANTICUCHOS ================= */
  { cat: "parrillas", group: "Parrillas", name: "Pollo a la Parrilla", price: 16,
    img: px(34138804), desc: "Pollo a la parrilla, al carbón." },
  { cat: "parrillas", group: "Parrillas", name: "Pollo a la Plancha", price: 17,
    img: px(8250430), desc: "Pollo a la plancha." },
  { cat: "parrillas", group: "Parrillas", name: "Parrilla de Carne", price: 18,
    img: px(27643030), desc: "Carne a la parrilla." },
  { cat: "parrillas", group: "Parrillas", name: "Chuleta a la Parrilla", price: 17,
    img: px(34305983), desc: "Chuleta a la parrilla." },
  { cat: "parrillas", group: "Parrillas", name: "Mollejita", price: 15,
    img: "https://upload.wikimedia.org/wikipedia/commons/9/90/Anticuchos_y_mollejitas.jpg", desc: "Mollejitas a la parrilla." },
  { cat: "parrillas", group: "Anticuchos", name: "Anticucho de Corazón", price: 16,
    img: wm("f/f7/Anticuchos_on_a_skewer,_Raices_Peruvian_Cuisine.jpg"), desc: "Anticucho de corazón al carbón." },
  { cat: "parrillas", group: "Anticuchos", name: "Anticucho de Carne", price: 15,
    img: px(32757019), desc: "Anticucho de carne al carbón." },
  { cat: "parrillas", group: "Anticuchos", name: "Anticucho de Pollo", price: 14,
    img: px(5840330), desc: "Anticucho de pollo al carbón." },
  { cat: "parrillas", group: "Anticuchos", name: "Mollejitas", price: 15,
    img: "1795433967350-ac0b82ad200b", desc: "Mollejitas al carbón." },
  { cat: "parrillas", group: "Combo", name: "Triple Sabor Titanic", price: 20,
    img: wm("a/aa/Anticuchos!.JPG"), desc: "01 anticucho de pollo + 01 anticucho de carne + 01 anticucho de corazón + papas fritas + ensalada + cremas." },

  /* ================= MENÚ CHIFA ================= */
  { cat: "chifa", name: "Chaufa de Pollo", price: 12, img: px(17025344), desc: "Arroz chaufa de pollo al wok." },
  { cat: "chifa", name: "Chaufa de Carne", price: 17, img: wm("0/07/Arroz_chaufa_de_carne_Chiquián_Ancash_22112009.JPG"), desc: "Arroz chaufa de carne al wok." },
  { cat: "chifa", name: "Chaufa de Chancho", price: 17, img: px(34683321), desc: "Arroz chaufa de chancho al wok." },
  { cat: "chifa", name: "Combinado", price: 15, img: wm("0/08/Combinado_casero_(Chifa).JPG"), desc: "Combinado chifa." },
  { cat: "chifa", name: "Aeropuerto", price: 14, img: wm("9/9e/Aeropuerto-Chifa.JPG"), desc: "Aeropuerto chifa." },
  { cat: "chifa", name: "Tallarín Saltado", price: 16, img: wm("1/1e/Tallarin_Saltado_Peru.jpg"), desc: "Tallarín saltado al wok." },
  { cat: "chifa", name: "Pollo Enrollado", price: 17, img: wm("b/ba/Pollo_enrrollado_-_Cajamarca.JPG"), desc: "Pollo enrollado." },
  { cat: "chifa", name: "Pollo con Brócoli", price: 15, img: px(262973), desc: "Pollo con brócoli." },
  { cat: "chifa", name: "Brócoli con Carne", price: 17, img: px(31867670), desc: "Brócoli con carne." },
  { cat: "chifa", name: "Tipacay", price: 16, img: px(5848525), desc: "Pollo tipacay en salsa agridulce." },
  { cat: "chifa", name: "Limoncay", price: 15, img: px(8228459), desc: "Pollo limoncay en salsa de limón." },
  { cat: "chifa", name: "Tortilla de Pollo", price: 15, img: px(37287418), desc: "Tortilla de pollo." },
  { cat: "chifa", name: "Alitas con Tamarindo", price: 16, img: px(40070469), desc: "Alitas en salsa de tamarindo." },
  { cat: "chifa", name: "Alitas con Brócoli", price: 15, img: px(37187935), desc: "Alitas con brócoli." },
  { cat: "chifa", name: "Lomo Saltado", price: 17, img: px(28503593), desc: "Lomo saltado." },

  /* ================= PLATOS A LA CARTA ================= */
  { cat: "carta", name: "Pollo con Verduras", price: 16, img: px(8995196), desc: "Pollo con verduras." },
  { cat: "carta", name: "Tallarín con Pollo en Trozos", price: 17, img: wm("9/95/Tallarin_saltado_con_pollo_en_trozos_28042010.JPG"), desc: "Tallarín con pollo en trozos." },
  { cat: "carta", name: "Chaufa con Pollo en Trozos", price: 17, img: wm("c/c0/Pollo_Chijaukay.jpg"), desc: "Chaufa con pollo en trozos." },
  { cat: "carta", name: "Kaluwantan", price: 40, img: wm("d/df/Kam_lu_wantán.jpg"), desc: "Kaluwantan." },
  { cat: "carta", name: "Pollo Enrollado", price: 18, img: wm("b/ba/Pollo_enrrollado_-_Cajamarca.JPG"), desc: "Pollo enrollado a la carta." },

  /* ================= PLATOS ESPECIALES ================= */
  { cat: "especiales", name: "Tallarín Samsin", price: 18, img: wm("a/a3/Tallarines_Chifa.jpg"), desc: "Tallarín samsin." },
  { cat: "especiales", name: "Tallarín con Langostino", price: 20, img: px(3727197), desc: "Tallarín con langostino." },
  { cat: "especiales", name: "Tallarín Especial", price: 22, img: px(3727198), desc: "Tallarín especial." },
  { cat: "especiales", name: "Chaufa Especial", price: 19, img: px(37173662), desc: "Chaufa especial." },
  { cat: "especiales", name: "Aeropuerto Especial", price: 20, img: wm("8/8d/Aeropuerto_Peruano.jpg"), desc: "Aeropuerto especial." },
  { cat: "especiales", name: "Combinado Especial", price: 20, img: wm("b/b4/Combinado_12032009.JPG"), desc: "Combinado especial." },
  { cat: "especiales", name: "Pollo Cinco Sabores", price: 25, img: wm("3/34/Pollo_cinco_sabores_-_Cajamarca.JPG"), desc: "Pollo cinco sabores." },
  { cat: "especiales", name: "Langostino Rebozado", price: 24, img: px(34088054), desc: "Langostino rebozado." },
  { cat: "especiales", name: "Taipa a la Plancha", price: 45, img: wm("6/6d/Chifa_Lio_San_taypa_a_la_plancha.jpg"), desc: "Taipa a la plancha." },
  { cat: "especiales", name: "Sopa Wantan Especial", price: 13, img: px(19811262), desc: "Sopa wantan especial." },

  /* ================= BEBIDAS ================= */
  { cat: "bebidas", group: "Limonadas", name: "1 L Chicha Morada", price: 8 },
  { cat: "bebidas", group: "Limonadas", name: "1 L Limonada", price: 8 },
  { cat: "bebidas", group: "Limonadas", name: "1 L Maracuyá", price: 9 },
  { cat: "bebidas", group: "Gaseosas", name: "Gaseosa Personal", price: 3.5 },
  { cat: "bebidas", group: "Gaseosas", name: "Gaseosa Personal de Vidrio", price: 2.5 },
  { cat: "bebidas", group: "Gaseosas", name: "Gaseosa Gordita", price: 5 },
  { cat: "bebidas", group: "Gaseosas", name: "Gaseosa de 1 L", price: 8 },
  { cat: "bebidas", group: "Gaseosas", name: "Gaseosa de 1,5 L", price: 9 },
  { cat: "bebidas", group: "Gaseosas", name: "Gaseosa de 3 L", price: 14 },
  { cat: "bebidas", group: "Bebidas Calientes", name: "Café", price: 2.5 },
  { cat: "bebidas", group: "Bebidas Calientes", name: "Manzanilla", price: 2 },
  { cat: "bebidas", group: "Bebidas Calientes", name: "Té", price: 2 },
  { cat: "bebidas", group: "Bebidas Calientes", name: "Infusión", price: 2 },
  { cat: "bebidas", group: "Otros", name: "Agua Mineral", price: 2.5 },
  { cat: "bebidas", group: "Otros", name: "Sporade", price: 3.5 },
  { cat: "bebidas", group: "Otros", name: "Cerveza Rubia", price: 8 },
  { cat: "bebidas", group: "Otros", name: "Cerveza Negra", price: 9 },
  { cat: "bebidas", group: "Otros", name: "Vino", price: 25 },
];

// Fotos de cada grupo de bebidas (vista tipo pizarra)
const GROUP_IMAGES = {
  "Limonadas": px(28490841),
  "Gaseosas": "1594971475674-6a97f8fe8c2b",
  "Bebidas Calientes": "1610632380989-680fe40816c6",
  "Otros": "1608270586620-248524c67de9",
};

// Selección navideña "Para compartir en familia" (platos que SÍ están en la carta)
const NAVIDAD = [
  ["brasa", "1 Pollo a la Brasa Entero"], ["brasa", "1/2 Pollo a la Brasa"], ["carta", "Kaluwantan"],
  ["especiales", "Taipa a la Plancha"], ["parrillas", "Triple Sabor Titanic"], ["especiales", "Chaufa Especial"],
  ["especiales", "Pollo Cinco Sabores"], ["especiales", "Combinado Especial"],
];
