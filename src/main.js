import React, { useEffect, useMemo, useState } from "https://esm.sh/react@19.2.0";
import { createRoot } from "https://esm.sh/react-dom@19.2.0/client?deps=react@19.2.0";

const h = React.createElement;

const products = [
  {
    id: "jacket-aero",
    name: "Jaqueta Aero Shell",
    category: "Corrida",
    line: "Unissex",
    price: 329.9,
    oldPrice: 419.9,
    badge: "Novo",
    image: "assets/product-jacket.png",
    colors: ["#10211f", "#ff6b57", "#b7e6c7"],
    type: "Roupa",
    sizes: ["P", "M", "G", "GG", "XG"],
    fit: "Corta vento",
    newest: 6,
  },
  {
    id: "jogger-cloud",
    name: "Jogger Cloud Knit",
    category: "Lifestyle",
    line: "Feminino",
    price: 249.9,
    oldPrice: null,
    badge: "Leve",
    image: "assets/product-joggers.png",
    colors: ["#f7f8f2", "#10211f", "#315e9f"],
    type: "Roupa",
    sizes: ["PP", "P", "M", "G", "GG"],
    fit: "Solto",
    newest: 4,
  },
  {
    id: "hoodie-sprint",
    name: "Hoodie Sprint Zip",
    category: "Treino",
    line: "Masculino",
    price: 289.9,
    oldPrice: 349.9,
    badge: "Top",
    image: "assets/product-hoodie.png",
    colors: ["#ff6b57", "#10211f", "#f7f8f2"],
    type: "Roupa",
    sizes: ["P", "M", "G", "GG", "XG"],
    fit: "Regular",
    newest: 5,
  },
  {
    id: "top-core",
    name: "Top Core Flex",
    category: "Treino",
    line: "Feminino",
    price: 159.9,
    oldPrice: null,
    badge: "Dry",
    image: "assets/product-crop-top.png",
    colors: ["#b7e6c7", "#ff6b57", "#10211f"],
    type: "Roupa",
    sizes: ["PP", "P", "M", "G"],
    fit: "Compressao",
    newest: 3,
  },
  {
    id: "sneaker-pulse",
    name: "Tenis Pulse Runner",
    category: "Corrida",
    line: "Unissex",
    price: 459.9,
    oldPrice: 529.9,
    badge: "Pro",
    image: "assets/product-sneakers.png",
    colors: ["#10211f", "#ffffff", "#315e9f"],
    type: "Tenis",
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    fit: "Pisada neutra",
    newest: 2,
  },
  {
    id: "bag-urban",
    name: "Pochete Urban Volt",
    category: "Acessorios",
    line: "Unissex",
    price: 139.9,
    oldPrice: null,
    badge: "Novo",
    image: "assets/product-belt-bag.png",
    colors: ["#315e9f", "#10211f", "#b7e6c7"],
    type: "Acessorio",
    sizes: ["U"],
    fit: "Ajustavel",
    newest: 1,
  },
  {
    id: "legging-drift",
    name: "Jogger Drift High",
    category: "Lifestyle",
    line: "Feminino",
    price: 199.9,
    oldPrice: 239.9,
    badge: "Flex",
    image: "assets/product-leggings.png",
    colors: ["#10211f", "#315e9f", "#b7e6c7"],
    type: "Roupa",
    sizes: ["PP", "P", "M", "G", "GG"],
    fit: "Cintura alta",
    newest: 12,
  },
  {
    id: "short-speed",
    name: "Jogger Speed 5K",
    category: "Corrida",
    line: "Masculino",
    price: 149.9,
    oldPrice: null,
    badge: "Run",
    image: "assets/product-shorts.png",
    colors: ["#10211f", "#ff6b57", "#ffffff"],
    type: "Roupa",
    sizes: ["P", "M", "G", "GG"],
    fit: "Leve",
    newest: 11,
  },
  {
    id: "tee-heat",
    name: "Hoodie Heat Grid",
    category: "Treino",
    line: "Unissex",
    price: 119.9,
    oldPrice: null,
    badge: "Dry",
    image: "assets/product-tee.png",
    colors: ["#f7f8f2", "#10211f", "#ff6b57"],
    type: "Roupa",
    sizes: ["PP", "P", "M", "G", "GG", "XG"],
    fit: "Respiravel",
    newest: 10,
  },
  {
    id: "trainer-flux",
    name: "Tenis Flux Trainer",
    category: "Treino",
    line: "Unissex",
    price: 399.9,
    oldPrice: null,
    badge: "Grip",
    image: "assets/product-trainer-flux.png",
    colors: ["#ffffff", "#10211f", "#b7e6c7"],
    type: "Tenis",
    sizes: ["35", "36", "37", "38", "39", "40", "41", "42", "43"],
    fit: "Treino estavel",
    newest: 9,
  },
  {
    id: "sneaker-terra",
    name: "Tenis Terra Street",
    category: "Lifestyle",
    line: "Unissex",
    price: 499.9,
    oldPrice: 579.9,
    badge: "Sale",
    image: "assets/product-sneaker-terra.png",
    colors: ["#315e9f", "#f7f8f2", "#10211f"],
    type: "Tenis",
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"],
    fit: "Urbano",
    newest: 8,
  },
  {
    id: "sock-compress",
    name: "Pochete Compact Duo",
    category: "Acessorios",
    line: "Unissex",
    price: 59.9,
    oldPrice: null,
    badge: "Kit",
    image: "assets/product-socks.png",
    colors: ["#10211f", "#ffffff", "#ff6b57"],
    type: "Acessorio",
    sizes: ["U"],
    fit: "Ajustavel",
    newest: 7,
  },
  {
    id: "cap-aero",
    name: "Pochete Aero Mini",
    category: "Acessorios",
    line: "Unissex",
    price: 89.9,
    oldPrice: null,
    badge: "UV",
    image: "assets/product-cap.png",
    colors: ["#f7f8f2", "#10211f", "#315e9f"],
    type: "Acessorio",
    sizes: ["U"],
    fit: "Ajustavel",
    newest: 13,
  },
  {
    id: "top-impact",
    name: "Top Impact Zip",
    category: "Treino",
    line: "Feminino",
    price: 179.9,
    oldPrice: 219.9,
    badge: "Suporte",
    image: "assets/product-top-impact.png",
    colors: ["#10211f", "#b7e6c7", "#ff6b57"],
    type: "Roupa",
    sizes: ["PP", "P", "M", "G"],
    fit: "Alto suporte",
    newest: 14,
  },
  {
    id: "cargo-trail",
    name: "Calca Trail Cargo",
    category: "Lifestyle",
    line: "Masculino",
    price: 279.9,
    oldPrice: null,
    badge: "Cargo",
    image: "assets/product-cargo.png",
    colors: ["#10211f", "#315e9f", "#f3c85d"],
    type: "Roupa",
    sizes: ["P", "M", "G", "GG", "XG"],
    fit: "Utilitario",
    newest: 15,
  },
  {
    id: "backpack-sprint",
    name: "Bolsa Sprint 18L",
    category: "Acessorios",
    line: "Unissex",
    price: 219.9,
    oldPrice: 269.9,
    badge: "18L",
    image: "assets/product-backpack.png",
    colors: ["#10211f", "#315e9f", "#b7e6c7"],
    type: "Acessorio",
    sizes: ["U"],
    fit: "Notebook 14",
    newest: 16,
  },
];

const colorNames = {
  "#10211f": "Preto profundo",
  "#ff6b57": "Coral Volt",
  "#b7e6c7": "Verde pulse",
  "#f7f8f2": "Off white",
  "#315e9f": "Azul cobalt",
  "#ffffff": "Branco",
  "#f3c85d": "Amarelo sprint",
};

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const fallbackSizes = ["P", "M", "G", "GG"];
const fallbackColor = "#10211f";

function normalizeColor(color) {
  const value = String(color || "").trim().toLowerCase();
  return /^#[0-9a-f]{6}$/.test(value) ? value : "";
}

function getColorName(color) {
  return colorNames[normalizeColor(color)] || "Cor especial";
}

function getProductSizes(product) {
  return product.sizes?.length ? product.sizes : fallbackSizes;
}

function getProductColors(product) {
  const colors = product.colors?.map(normalizeColor).filter(Boolean) || [];
  return colors.length ? colors : [fallbackColor];
}

function getDefaultSize(product) {
  const sizes = getProductSizes(product);
  if (sizes.includes("M")) return "M";
  if (sizes.includes("40")) return "40";
  return sizes[0];
}

function getDefaultColor(product) {
  return getProductColors(product)[0];
}

function getProductImage(product, color) {
  const selected = normalizeColor(color);
  if (!selected || selected === getDefaultColor(product)) return product.image;
  return product.image.replace("assets/", "assets/product-color/").replace(/\.png$/i, `-${selected.slice(1)}.png`);
}

function getProductHref(productId) {
  return `#produto/${encodeURIComponent(productId)}`;
}

const searchAliasGroups = [
  ["tenis", "calcado", "sapato", "sneaker", "runner", "trainer"],
  ["corrida", "run", "runner", "5k", "rua", "atletismo"],
  ["treino", "academia", "gym", "fitness", "performance"],
  ["jaqueta", "casaco", "corta vento", "shell"],
  ["moletom", "hoodie", "blusa", "zip"],
  ["calca", "jogger", "legging", "cargo"],
  ["camiseta", "tee", "camisa"],
  ["top", "cropped", "suporte"],
  ["bolsa", "mochila", "pochete", "bag", "acessorio"],
  ["oferta", "promocao", "desconto", "sale"],
  ["feminino", "mulher"],
  ["masculino", "homem"],
];

const searchPresets = [
  { label: "Tenis de corrida", query: "tenis corrida" },
  { label: "Jaquetas leves", query: "jaqueta corrida" },
  { label: "Looks femininos", query: "feminino treino" },
  { label: "Ofertas da semana", query: "oferta" },
  { label: "Acessorios urbanos", query: "bolsa acessorio" },
  { label: "Treino academia", query: "treino academia" },
];

function normalizeSearchValue(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function getExpandedSearchOptions(token) {
  const cleanToken = normalizeSearchValue(token);
  const group = searchAliasGroups.find((items) => items.some((item) => normalizeSearchValue(item) === cleanToken));
  return group ? group.map(normalizeSearchValue) : [cleanToken];
}

function getProductSearchText(product) {
  const colorText = getProductColors(product).map(getColorName).join(" ");
  const saleText = product.oldPrice ? "oferta promocao desconto sale" : "";
  return normalizeSearchValue([product.id, product.name, product.category, product.line, product.type, product.fit, product.badge, colorText, getProductSizes(product).join(" "), saleText].join(" "));
}

function productMatchesQuery(product, rawQuery) {
  const cleanQuery = normalizeSearchValue(rawQuery);
  if (!cleanQuery) return true;
  const productText = getProductSearchText(product);
  if (productText.includes(cleanQuery)) return true;
  return cleanQuery.split(/\s+/).every((token) => getExpandedSearchOptions(token).some((option) => option && productText.includes(option)));
}

function getProductSearchScore(product, rawQuery) {
  const cleanQuery = normalizeSearchValue(rawQuery);
  if (!cleanQuery) return product.newest;
  const productText = getProductSearchText(product);
  const productName = normalizeSearchValue(product.name);
  const productCategory = normalizeSearchValue(product.category);
  let score = 0;
  if (productName.includes(cleanQuery)) score += 90;
  if (productText.includes(cleanQuery)) score += 45;
  cleanQuery.split(/\s+/).forEach((token) => {
    getExpandedSearchOptions(token).forEach((option) => {
      if (!option) return;
      if (productName.includes(option)) score += 28;
      if (productCategory.includes(option)) score += 20;
      if (productText.includes(option)) score += 10;
    });
  });
  if (product.oldPrice && getExpandedSearchOptions(cleanQuery).includes("oferta")) score += 24;
  return score;
}

function getSearchResults(rawQuery, limit = 5) {
  const cleanQuery = normalizeSearchValue(rawQuery);
  const source = cleanQuery ? products.filter((product) => productMatchesQuery(product, cleanQuery)) : [...products].sort((a, b) => b.newest - a.newest);
  return source
    .map((product) => ({ product, score: getProductSearchScore(product, cleanQuery) }))
    .sort((a, b) => b.score - a.score || b.product.newest - a.product.newest)
    .slice(0, limit);
}

function getSearchTermSuggestions(rawQuery) {
  const cleanQuery = normalizeSearchValue(rawQuery);
  if (!cleanQuery) return searchPresets.slice(0, 4);
  const terms = cleanQuery.split(/\s+/).filter(Boolean);
  const matches = searchPresets.filter((item) => {
    const text = normalizeSearchValue(`${item.label} ${item.query}`);
    return text.includes(cleanQuery) || terms.some((term) => text.includes(term) || getExpandedSearchOptions(term).some((option) => text.includes(option)));
  });
  return (matches.length ? matches : searchPresets).slice(0, 4);
}

function getRouteFromHash() {
  const hash = window.location.hash.replace("#", "");
  if (hash === "conta" || hash === "checkout") return { view: hash, productId: null };
  if (hash.startsWith("produto/")) {
    const productId = decodeURIComponent(hash.replace("produto/", ""));
    if (products.some((product) => product.id === productId)) return { view: "product", productId };
  }
  return { view: "home", productId: null };
}

function getProductDescription(product) {
  const categoryCopy = {
    Corrida: "Criado para treinos de rua, aquecimento e rotina ativa, com visual limpo e sensacao leve no corpo.",
    Treino: "Pensado para movimentos intensos, academia e uso diario, com suporte, conforto e acabamento tecnico.",
    Lifestyle: "Feito para transitar entre treino, cidade e fim de semana, com toque macio e corte urbano.",
    Acessorios: "Um complemento funcional para carregar o essencial com a mesma linguagem esportiva da linha VOLT.",
  };
  return categoryCopy[product.category] || "Uma peca VOLT com visual esportivo, acabamento premium e uso facil no dia a dia.";
}

function getTechSpecs(product) {
  const base = [
    `${product.fit} com caimento pensado para ${product.category.toLowerCase()}.`,
    `${product.line} - ${product.type}.`,
    `${getProductColors(product).length} opcoes de cor com troca visual na vitrine.`,
  ];
  if (product.type === "Tenis") return ["Cabedal respiravel com suporte lateral.", "Solado com tracao para treino e cidade.", ...base];
  if (product.type === "Acessorio") return ["Compartimentos rapidos para celular, carteira e chaves.", "Alca ajustavel para diferentes rotinas.", ...base];
  return ["Tecido leve com toque seco e acabamento premium.", "Costuras reforcadas para movimento continuo.", ...base];
}

function getMeasureGuide(product) {
  if (product.type === "Tenis") return ["35-37: 22 a 24 cm", "38-40: 24,5 a 26,5 cm", "41-44: 27 a 29 cm"];
  if (product.type === "Acessorio") return ["U: ajuste unico", "Alca regulavel", "Volume proporcional ao modelo"];
  return ["PP/P: corpo ajustado", "M/G: caimento regular", "GG/XG: mais amplitude"];
}

function getStockLabel(product, size) {
  const seed = parseInt(simpleHash(`${product.id}-${size}`).slice(0, 2), 16);
  const quantity = (seed % 7) + 2;
  return quantity <= 3 ? `Poucas unidades no tamanho ${size}` : `Disponivel no tamanho ${size}`;
}

const couponRules = {
  VOLT10: "10% OFF em todo pedido",
  RUN15: "15% OFF em produtos de corrida",
  BEMVINDO: "R$ 20 OFF acima de R$ 180",
  FRETEGRATIS: "Frete gratis no pedido",
};

function normalizeCoupon(value) {
  return String(value || "").trim().toUpperCase().replace(/\s+/g, "");
}

function normalizeZip(value) {
  return String(value || "").replace(/\D/g, "").slice(0, 8);
}

function formatZip(value) {
  const digits = normalizeZip(value);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

function getShippingRegion(zip) {
  const digits = normalizeZip(zip);
  if (digits.length !== 8) return null;
  const prefix = Number(digits.slice(0, 2));
  if (prefix <= 19) return { name: "Sudeste", base: 18.9, express: 34.9, standard: "2 a 4 dias uteis", fast: "1 a 2 dias uteis" };
  if (prefix <= 39) return { name: "Sul e Centro-Oeste", base: 24.9, express: 42.9, standard: "3 a 6 dias uteis", fast: "2 a 4 dias uteis" };
  if (prefix <= 69) return { name: "Nordeste", base: 29.9, express: 49.9, standard: "4 a 8 dias uteis", fast: "3 a 5 dias uteis" };
  return { name: "Norte", base: 36.9, express: 58.9, standard: "5 a 10 dias uteis", fast: "4 a 7 dias uteis" };
}

function getCouponInfo(coupon, cartItems, subtotal) {
  const code = normalizeCoupon(coupon);
  if (!code) return { code: "", valid: false, label: "", discount: 0, freeShipping: false, message: "Use VOLT10, RUN15, BEMVINDO ou FRETEGRATIS." };
  if (code === "VOLT10") return { code, valid: true, label: "Cupom VOLT10", discount: subtotal * 0.1, freeShipping: false, message: couponRules.VOLT10 };
  if (code === "RUN15") {
    const runningSubtotal = cartItems.filter((item) => item.product.category === "Corrida").reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    return runningSubtotal > 0
      ? { code, valid: true, label: "Cupom RUN15", discount: runningSubtotal * 0.15, freeShipping: false, message: couponRules.RUN15 }
      : { code, valid: false, label: "", discount: 0, freeShipping: false, message: "RUN15 vale para produtos de corrida." };
  }
  if (code === "BEMVINDO") {
    return subtotal >= 180
      ? { code, valid: true, label: "Cupom BEMVINDO", discount: 20, freeShipping: false, message: couponRules.BEMVINDO }
      : { code, valid: false, label: "", discount: 0, freeShipping: false, message: "BEMVINDO precisa de pelo menos R$ 180 em produtos." };
  }
  if (code === "FRETEGRATIS") return { code, valid: true, label: "Cupom FRETEGRATIS", discount: 0, freeShipping: true, message: couponRules.FRETEGRATIS };
  return { code, valid: false, label: "", discount: 0, freeShipping: false, message: "Cupom nao encontrado." };
}

function getShippingQuotes(subtotal, zip, freeShipping) {
  const region = getShippingRegion(zip);
  if (!region || subtotal <= 0) return [];
  const standardIsFree = subtotal >= 299 || freeShipping;
  return [
    { id: "standard", label: "Entrega padrao", region: region.name, price: standardIsFree ? 0 : region.base, window: region.standard, freeReason: standardIsFree ? "Frete gratis aplicado" : "" },
    { id: "express", label: "Entrega expressa", region: region.name, price: region.express, window: region.fast, freeReason: "" },
  ];
}

function calculateCartTotals(cartItems, options = {}) {
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const couponInfo = getCouponInfo(options.coupon, cartItems, subtotal);
  const shippingQuotes = getShippingQuotes(subtotal, options.zip, couponInfo.freeShipping);
  const selectedQuote = shippingQuotes.find((quote) => quote.id === options.shippingMethod) || shippingQuotes[0] || null;
  const shipping = selectedQuote ? selectedQuote.price : subtotal >= 299 || subtotal === 0 ? 0 : 24.9;
  const paymentDiscount = options.payment === "pix" ? subtotal * 0.1 : 0;
  const discountLines = [];
  if (couponInfo.valid && couponInfo.discount > 0) discountLines.push({ label: couponInfo.label, amount: couponInfo.discount });
  if (paymentDiscount > 0) discountLines.push({ label: "Desconto Pix", amount: paymentDiscount });
  const discount = discountLines.reduce((sum, item) => sum + item.amount, 0);
  return {
    subtotal,
    shipping,
    shippingQuotes,
    shippingLabel: selectedQuote?.label || "Frete estimado",
    shippingRegion: selectedQuote?.region || "",
    deliveryWindow: selectedQuote?.window || "",
    zipValid: Boolean(getShippingRegion(options.zip)),
    freeShippingRemaining: Math.max(0, 299 - subtotal),
    couponInfo,
    discount,
    discountLines,
    total: Math.max(0, subtotal + shipping - discount),
  };
}

function getRelatedProducts(product) {
  return products
    .filter((entry) => entry.id !== product.id)
    .filter((entry) => entry.category === product.category || entry.type === product.type)
    .slice(0, 3);
}

function formatPrice(value) {
  return money.format(value);
}

function readStoredArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function readStoredJson(key, fallback = null) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

function cartKey(productId, size, color) {
  return `${productId}:${size}:${normalizeColor(color) || fallbackColor}`;
}

function simpleHash(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return (hash >>> 0).toString(16);
}

function icon(paths) {
  return h(
    "svg",
    { viewBox: "0 0 24 24", "aria-hidden": true },
    paths.map((d) => h("path", { key: d, d })),
  );
}

const icons = {
  search: icon(["m21 21-4.3-4.3M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z"]),
  heart: icon(["M19.2 5.1a5 5 0 0 0-7.1 0L12 5.2l-.1-.1a5 5 0 1 0-7.1 7.1L12 19.4l7.2-7.2a5 5 0 0 0 0-7.1Z"]),
  user: icon(["M20 21a8 8 0 0 0-16 0", "M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"]),
  cart: icon(["M6 6h15l-1.6 8.2a2 2 0 0 1-2 1.6H9a2 2 0 0 1-2-1.7L5.2 3H3", "M9 20h.01M18 20h.01"]),
  menu: icon(["M4 6h16M4 12h16M4 18h16"]),
  close: icon(["M18 6 6 18M6 6l12 12"]),
  prev: icon(["m15 18-6-6 6-6"]),
  next: icon(["m9 6 6 6-6 6"]),
};

function App() {
  const initialRoute = getRouteFromHash();
  const [view, setView] = useState(initialRoute.view);
  const [activeProductId, setActiveProductId] = useState(initialRoute.productId);
  const [filter, setFilter] = useState("Todos");
  const [line, setLine] = useState("Todos");
  const [apparelSize, setApparelSize] = useState("Todos");
  const [shoeSize, setShoeSize] = useState("Todos");
  const [price, setPrice] = useState("Todos");
  const [saleOnly, setSaleOnly] = useState(false);
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favorites, setFavorites] = useState(() => new Set(readStoredArray("voltFavorites")));
  const [cart, setCart] = useState(() => buildCart(readStoredArray("voltCart")));
  const [selectedSizes, setSelectedSizes] = useState(() => new Map(products.map((product) => [product.id, getDefaultSize(product)])));
  const [selectedColors, setSelectedColors] = useState(() => new Map(products.map((product) => [product.id, getDefaultColor(product)])));
  const [cartCoupon, setCartCoupon] = useState(() => localStorage.getItem("voltCartCoupon") || "");
  const [cartZip, setCartZip] = useState(() => localStorage.getItem("voltCartZip") || "");
  const [shippingMethod, setShippingMethod] = useState(() => localStorage.getItem("voltShippingMethod") || "standard");
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [session, setSession] = useState(() => readStoredJson("voltSession", null));

  useEffect(() => {
    const onHashChange = () => {
      const route = getRouteFromHash();
      setView(route.view);
      setActiveProductId(route.productId);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    localStorage.setItem("voltFavorites", JSON.stringify(Array.from(favorites)));
  }, [favorites]);

  useEffect(() => {
    const payload = Array.from(cart.values()).map(({ product, quantity, size, color }) => ({
      id: product.id,
      size,
      color,
      colorLabel: getColorName(color),
      quantity,
    }));
    localStorage.setItem("voltCart", JSON.stringify(payload));
  }, [cart]);

  useEffect(() => {
    if (session) localStorage.setItem("voltSession", JSON.stringify(session));
    else localStorage.removeItem("voltSession");
  }, [session]);

  useEffect(() => {
    const value = normalizeCoupon(cartCoupon);
    if (value) localStorage.setItem("voltCartCoupon", value);
    else localStorage.removeItem("voltCartCoupon");
  }, [cartCoupon]);

  useEffect(() => {
    const value = normalizeZip(cartZip);
    if (value) localStorage.setItem("voltCartZip", value);
    else localStorage.removeItem("voltCartZip");
  }, [cartZip]);

  useEffect(() => {
    localStorage.setItem("voltShippingMethod", shippingMethod);
  }, [shippingMethod]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", cartOpen);
  }, [cartOpen]);

  useEffect(() => {
    if (view !== "home") window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view, activeProductId]);

  function buildCart(savedCart) {
    const next = new Map();
    savedCart.forEach((item) => {
      const product = products.find((entry) => entry.id === item.id);
      const quantity = Number(item.quantity);
      if (!product || quantity <= 0) return;
      const sizes = getProductSizes(product);
      const colors = getProductColors(product);
      const size = sizes.includes(item.size) ? item.size : getDefaultSize(product);
      const color = colors.includes(normalizeColor(item.color)) ? normalizeColor(item.color) : getDefaultColor(product);
      const key = cartKey(product.id, size, color);
      const current = next.get(key);
      next.set(key, { product, size, color, quantity: (current?.quantity || 0) + quantity });
    });
    return next;
  }

  const cartItems = Array.from(cart.entries()).map(([key, item]) => ({ key, ...item }));
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotals = useMemo(() => calculateCartTotals(cartItems, { coupon: cartCoupon, zip: cartZip, shippingMethod }), [cartItems, cartCoupon, cartZip, shippingMethod]);

  const visibleProducts = useMemo(() => {
    const cleanQuery = normalizeSearchValue(query);
    return products
      .filter((product) => filter === "Todos" || product.category === filter)
      .filter((product) => {
        if (line === "Todos") return true;
        if (line === "Unissex") return product.line === "Unissex";
        return product.line === line || product.line === "Unissex";
      })
      .filter((product) => apparelSize === "Todos" || (product.type === "Roupa" && getProductSizes(product).includes(apparelSize)))
      .filter((product) => shoeSize === "Todos" || (product.type === "Tenis" && getProductSizes(product).includes(shoeSize)))
      .filter((product) => matchesPrice(product, price))
      .filter((product) => !saleOnly || Boolean(product.oldPrice))
      .filter((product) => !favoritesOnly || favorites.has(product.id))
      .filter((product) => productMatchesQuery(product, cleanQuery))
      .sort((a, b) => {
        if (sort === "low") return a.price - b.price;
        if (sort === "high") return b.price - a.price;
        if (sort === "new") return b.newest - a.newest;
        if (cleanQuery) {
          const searchScore = getProductSearchScore(b, cleanQuery) - getProductSearchScore(a, cleanQuery);
          if (searchScore) return searchScore;
        }
        return b.oldPrice ? 1 : -1;
      });
  }, [filter, line, apparelSize, shoeSize, price, saleOnly, favoritesOnly, favorites, query, sort]);

  function matchesPrice(product, priceFilter) {
    if (priceFilter === "under-200") return product.price <= 200;
    if (priceFilter === "200-350") return product.price > 200 && product.price <= 350;
    if (priceFilter === "350-500") return product.price > 350 && product.price <= 500;
    if (priceFilter === "over-500") return product.price > 500;
    return true;
  }

  function goHome(hash = "inicio") {
    setView("home");
    setActiveProductId(null);
    window.location.hash = hash;
    setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" }), 30);
    setMenuOpen(false);
  }

  function goView(nextView) {
    setView(nextView);
    setActiveProductId(null);
    window.location.hash = nextView;
    setCartOpen(false);
    setMenuOpen(false);
  }

  function goProduct(productId) {
    setView("product");
    setActiveProductId(productId);
    window.location.hash = `produto/${productId}`;
    setCartOpen(false);
    setMenuOpen(false);
  }

  function runSearch(searchText) {
    setQuery(searchText);
    setFilter("Todos");
    setLine("Todos");
    setApparelSize("Todos");
    setShoeSize("Todos");
    setPrice("Todos");
    setSaleOnly(false);
    setFavoritesOnly(false);
    setSearchOpen(false);
    goHome("produtos");
  }

  function setCategory(nextFilter) {
    setFilter(nextFilter);
    setLine("Todos");
    setFavoritesOnly(false);
    goHome("produtos");
  }

  function setLineFilter(nextLine) {
    setLine(nextLine);
    setFilter("Todos");
    setFavoritesOnly(false);
    goHome("produtos");
  }

  function clearFilters() {
    setFilter("Todos");
    setLine("Todos");
    setApparelSize("Todos");
    setShoeSize("Todos");
    setPrice("Todos");
    setSaleOnly(false);
    setFavoritesOnly(false);
    setQuery("");
    setSort("featured");
  }

  function toggleFavorite(productId) {
    setFavorites((current) => {
      const next = new Set(current);
      if (next.has(productId)) next.delete(productId);
      else next.add(productId);
      return next;
    });
  }

  function addToCart(productId) {
    const product = products.find((entry) => entry.id === productId);
    if (!product) return;
    const sizes = getProductSizes(product);
    const colors = getProductColors(product);
    const size = sizes.includes(selectedSizes.get(productId)) ? selectedSizes.get(productId) : getDefaultSize(product);
    const color = colors.includes(selectedColors.get(productId)) ? selectedColors.get(productId) : getDefaultColor(product);
    const key = cartKey(productId, size, color);
    setCart((current) => {
      const next = new Map(current);
      const item = next.get(key);
      next.set(key, { product, size, color, quantity: item ? item.quantity + 1 : 1 });
      return next;
    });
    setCartOpen(true);
  }

  function changeQuantity(key, amount) {
    setCart((current) => {
      const next = new Map(current);
      const item = next.get(key);
      if (!item) return next;
      const quantity = item.quantity + amount;
      if (quantity <= 0) next.delete(key);
      else next.set(key, { ...item, quantity });
      return next;
    });
  }

  function clearCart() {
    setCart(new Map());
    localStorage.removeItem("voltCart");
  }

  const appState = {
    view,
    activeProductId,
    filter,
    line,
    apparelSize,
    shoeSize,
    price,
    saleOnly,
    sort,
    query,
    favoritesOnly,
    favorites,
    cart,
    cartItems,
    cartCount,
    cartTotals,
    cartCoupon,
    cartZip,
    shippingMethod,
    selectedSizes,
    selectedColors,
    cartOpen,
    menuOpen,
    searchOpen,
    session,
    visibleProducts,
  };

  const actions = {
    setView,
    goHome,
    goView,
    setFilter,
    setLine,
    setCategory,
    setLineFilter,
    setApparelSize,
    setShoeSize,
    setPrice,
    setSaleOnly,
    setSort,
    setQuery,
    setFavoritesOnly,
    clearFilters,
    toggleFavorite,
    goProduct,
    runSearch,
    addToCart,
    changeQuantity,
    clearCart,
    setSelectedSizes,
    setSelectedColors,
    setCartCoupon,
    setCartZip,
    setShippingMethod,
    setCartOpen,
    setMenuOpen,
    setSearchOpen,
    setSession,
  };

  const activeProduct = products.find((product) => product.id === activeProductId) || null;

  return h(
    React.Fragment,
    null,
    h(PromoStrip),
    h(Header, { state: appState, actions }),
    view === "conta"
      ? h(AccountPage, { session, setSession })
      : view === "checkout"
        ? h(CheckoutPage, { state: appState, actions })
        : view === "product"
          ? h(ProductDetailPage, { product: activeProduct, state: appState, actions })
          : h(HomePage, { state: appState, actions }),
    h(CartDrawer, { state: appState, actions }),
    h(Footer),
  );
}

function PromoStrip() {
  return h("div", { className: "promo-strip" }, h("span", null, "Frete gratis acima de R$ 299"), h("span", null, "Troca facil em 30 dias"), h("span", null, "10% OFF no pix"));
}

function Header({ state, actions }) {
  const { cartCount, favoritesOnly, menuOpen, searchOpen, query } = state;
  const { goHome, goView, setLineFilter, setCategory, setFavoritesOnly, setMenuOpen, setSearchOpen, setQuery, setCartOpen, runSearch } = actions;
  const searchResults = getSearchResults(query, normalizeSearchValue(query) ? 5 : 4);
  const termSuggestions = getSearchTermSuggestions(query);

  function submitSearch(event) {
    event.preventDefault();
    const searchText = query.trim();
    if (searchText) runSearch(searchText);
    else setSearchOpen(true);
  }

  return h(
    "header",
    { className: "site-header" },
    h("a", { className: "logo", href: "#inicio", "aria-label": "VOLT inicio", onClick: () => goHome("inicio") }, "VOLT"),
    h("button", { className: "icon-button menu-button", type: "button", "aria-label": "Abrir menu", onClick: () => setMenuOpen(!menuOpen) }, icons.menu),
    h(
      "nav",
      { className: `main-nav ${menuOpen ? "open" : ""}`, "aria-label": "Navegacao principal" },
      h("a", { href: "#produtos", onClick: () => { actions.setSort("new"); goHome("produtos"); } }, "Lancamentos"),
      h("a", { href: "#produtos", onClick: () => setLineFilter("Masculino") }, "Masculino"),
      h("a", { href: "#produtos", onClick: () => setLineFilter("Feminino") }, "Feminino"),
      h("a", { href: "#produtos", onClick: () => setCategory("Acessorios") }, "Acessorios"),
      h("a", { href: "#contato", onClick: () => goHome("contato") }, "Contato"),
    ),
    h(
      "div",
      { className: "header-actions" },
      h(
        "form",
        { className: `search-shell ${searchOpen ? "open" : ""}`, onSubmit: submitSearch },
        h(
          "label",
          { className: `search-field ${searchOpen ? "open" : ""}`, onClick: () => setSearchOpen(true) },
          icons.search,
          h("input", {
            type: "search",
            placeholder: "Buscar",
            autoComplete: "off",
            value: query,
            onChange: (event) => setQuery(event.target.value),
            onFocus: () => setSearchOpen(true),
            onKeyDown: (event) => {
              if (event.key === "Escape") setSearchOpen(false);
              if (event.key === "Enter") {
                event.preventDefault();
                const searchText = event.currentTarget.value.trim();
                if (searchText) runSearch(searchText);
              }
            },
          }),
        ),
        searchOpen ? h(SearchPanel, { query, results: searchResults, terms: termSuggestions, actions }) : null,
      ),
      h("button", { className: `icon-button ${favoritesOnly ? "active" : ""}`, type: "button", "aria-label": "Ver favoritos", "aria-pressed": favoritesOnly, onClick: () => setFavoritesOnly(!favoritesOnly) }, icons.heart),
      h("a", { className: "icon-button", href: "#conta", "aria-label": "Entrar ou criar conta", onClick: () => goView("conta") }, icons.user),
      h("button", { className: "cart-button", type: "button", "aria-label": "Abrir carrinho", onClick: () => setCartOpen(true) }, icons.cart, h("span", null, cartCount)),
    ),
  );
}

function SearchPanel({ query, results, terms, actions }) {
  const hasQuery = Boolean(normalizeSearchValue(query));

  function openProduct(productId) {
    actions.goProduct(productId);
    actions.setSearchOpen(false);
  }

  return h(
    "div",
    { className: "search-panel", role: "listbox", "aria-label": "Sugestoes de busca" },
    h(
      "div",
      { className: "search-panel-head" },
      h("span", null, hasQuery ? `${results.length} resultado${results.length === 1 ? "" : "s"} encontrado${results.length === 1 ? "" : "s"}` : "Buscas rapidas"),
      hasQuery ? h("button", { className: "search-panel-clear", type: "button", onClick: () => actions.setQuery("") }, "Limpar") : null,
    ),
    h(
      "div",
      { className: "search-chip-row", "aria-label": "Atalhos de busca" },
      terms.map((item) => h("button", { key: item.query, type: "button", onClick: () => actions.runSearch(item.query) }, item.label)),
    ),
    results.length
      ? h(
          "div",
          { className: "search-results" },
          results.map(({ product }) =>
            h(
              "button",
              { key: product.id, className: "search-suggestion", type: "button", role: "option", onClick: () => openProduct(product.id) },
              h("img", { src: getProductImage(product, getDefaultColor(product)), alt: "" }),
              h("span", null, h("strong", null, product.name), h("small", null, `${product.category} - ${product.line}`)),
              h("em", null, formatPrice(product.price)),
            ),
          ),
        )
      : h("p", { className: "search-empty" }, "Nenhum produto direto. Tente um dos atalhos acima."),
    h(
      "button",
      { className: "search-all", type: "button", onClick: () => actions.runSearch(hasQuery ? query : "") },
      hasQuery ? "Ver todos os resultados" : "Ver todos os produtos",
    ),
  );
}

function HomePage({ state, actions }) {
  return h(
    "main",
    { id: "inicio" },
    h(HeroCarousel, { actions }),
    h(MotionShowcase),
    h(QuickCategories, { setCategory: actions.setCategory }),
    h(ProductSection, { state, actions }),
    h(CampaignBand),
  );
}

function HeroCarousel({ actions }) {
  const [slide, setSlide] = useState(0);
  const slides = [
    {
      className: "hero-slide-motion",
      image: "assets/hero-sportswear.jpg",
      alt: "Modelos usando roupas esportivas urbanas",
      eyebrow: "Colecao Motion 26",
      title: "VOLT",
      copy: "Roupas esportivas com corte urbano, tecido leve e presenca de treino para rua, academia e rotina.",
      primary: "Comprar agora",
      ghost: "Ver novidades",
      primaryAction: () => actions.goHome("produtos"),
      ghostAction: () => {
        actions.setSort("new");
        actions.goHome("produtos");
      },
    },
    {
      className: "hero-slide-run",
      image: "assets/carousel-run.jpg",
      alt: "Pessoas correndo com roupas esportivas tecnicas",
      eyebrow: "Drop Run Lab",
      title: "RUN",
      copy: "Jaquetas leves, tenis responsivos e camadas que acompanham seu ritmo do aquecimento ao ultimo sprint.",
      primary: "Ver corrida",
      ghost: "Tenis e jaquetas",
      primaryAction: () => actions.setCategory("Corrida"),
      ghostAction: () => actions.setCategory("Corrida"),
    },
    {
      className: "hero-slide-lifestyle",
      image: "assets/carousel-lifestyle.jpg",
      alt: "Modelos usando roupas esportivas em loja boutique",
      eyebrow: "Studio Lifestyle",
      title: "MOVE",
      copy: "Pecas macias, cores calmas e acabamento premium para sair do treino direto para a cidade.",
      primary: "Explorar looks",
      ghost: "Novas cores",
      primaryAction: () => actions.setCategory("Lifestyle"),
      ghostAction: () => {
        actions.setSort("new");
        actions.goHome("produtos");
      },
    },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % slides.length), 5200);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  function move(index) {
    setSlide((index + slides.length) % slides.length);
  }

  return h(
    "section",
    { className: "hero", "aria-label": "Campanhas principais" },
    h(
      "div",
      { className: "hero-track" },
      slides.map((item, index) =>
        h(
          "article",
          { key: item.title, className: `hero-slide ${item.className} ${index === slide ? "active" : ""}` },
          h("img", { className: "hero-image", src: item.image, alt: item.alt }),
          h("div", { className: "hero-shade" }),
          h(
            "div",
            { className: "hero-content" },
            h("p", { className: "eyebrow" }, item.eyebrow),
            h("h1", null, item.title),
            h("p", null, item.copy),
            h("div", { className: "hero-actions" }, h("button", { className: "button primary", type: "button", onClick: item.primaryAction }, item.primary), h("button", { className: "button ghost", type: "button", onClick: item.ghostAction }, item.ghost)),
          ),
        ),
      ),
    ),
    h(
      "div",
      { className: "carousel-controls", "aria-label": "Controles do carrossel" },
      h("button", { className: "carousel-arrow", type: "button", "aria-label": "Slide anterior", onClick: () => move(slide - 1) }, icons.prev),
      h(
        "div",
        { className: "carousel-dots", role: "tablist", "aria-label": "Selecionar campanha" },
        slides.map((item, index) => h("button", { key: item.title, className: index === slide ? "active" : "", type: "button", "aria-label": `Ir para campanha ${index + 1}`, "aria-selected": index === slide, onClick: () => move(index) })),
      ),
      h("button", { className: "carousel-arrow", type: "button", "aria-label": "Proximo slide", onClick: () => move(slide + 1) }, icons.next),
    ),
  );
}

function MotionShowcase() {
  return h(
    "section",
    { className: "motion-showcase", id: "movimento", "aria-label": "Video da campanha VOLT" },
    h(
      "div",
      { className: "motion-copy" },
      h("p", { className: "eyebrow" }, "Track Lab"),
      h("h2", null, "Velocidade de pista com presenca urbana."),
      h("p", null, "Uma peca de campanha com ritmo de atletismo, luz cinematografica e energia de largada para apresentar a linha de performance."),
      h("a", { className: "button primary", href: "#produtos" }, "Ver produtos"),
    ),
    h(
      "figure",
      { className: "motion-frame athletics-frame" },
      h(
        "div",
        { className: "athletics-film", role: "img", "aria-label": "Video animado de atletismo da campanha VOLT" },
        h("div", { className: "film-bg" }),
        h("div", { className: "film-scan" }),
        h("div", { className: "stadium-lights" }),
        h("div", { className: "race-lanes" }),
        h("div", { className: "lane-flare" }),
        h("div", { className: "speed-line speed-line-a" }),
        h("div", { className: "speed-line speed-line-b" }),
        h("div", { className: "speed-line speed-line-c" }),
        h("div", { className: "race-data race-data-a" }, h("span", null, "Reaction"), h("strong", null, "0.18s")),
        h("div", { className: "race-data race-data-b" }, h("span", null, "Pace"), h("strong", null, "04:12")),
        h("div", { className: "film-title" }, h("span", null, "VOLT Track Lab"), h("strong", null, "Explosao, ritmo e leveza.")),
      ),
      h("figcaption", null, h("span", null, "Campanha Track Lab"), h("strong", null, "Filme de atletismo")),
    ),
  );
}

function QuickCategories({ setCategory }) {
  return h(
    "section",
    { className: "quick-categories", id: "lancamentos", "aria-label": "Categorias em destaque" },
    h("a", { href: "#produtos", onClick: () => setCategory("Corrida") }, h("span", null, "Corrida"), h("strong", null, "Respiraveis e leves")),
    h("a", { href: "#produtos", onClick: () => setCategory("Treino") }, h("span", null, "Treino"), h("strong", null, "Suporte para intensidade")),
    h("a", { href: "#produtos", onClick: () => setCategory("Lifestyle") }, h("span", null, "Lifestyle"), h("strong", null, "Camadas para todo dia")),
  );
}

function ProductSection({ state, actions }) {
  const filterNames = ["Todos", "Treino", "Corrida", "Lifestyle", "Acessorios"];
  const hasSearch = Boolean(normalizeSearchValue(state.query));
  return h(
    "section",
    { className: "store-section", id: "produtos" },
    h(
      "div",
      { className: "section-heading" },
      h("div", null, h("p", { className: "eyebrow" }, "Drop da semana"), h("h2", null, "Pronto para sair em movimento")),
      h("p", null, hasSearch ? `Busca inteligente para "${state.query.trim()}": produtos, categorias e termos parecidos aparecem juntos.` : "Escolha por treino, corrida, lifestyle, tamanho, numeracao e faixa de preco. O carrinho calcula tudo na hora."),
    ),
    h(
      "div",
      { className: "store-toolbar", "aria-label": "Filtros de produtos" },
      h(
        "div",
        { className: "filter-tabs", role: "tablist", "aria-label": "Categorias" },
        filterNames.map((name) => h("button", { key: name, className: state.filter === name ? "active" : "", type: "button", onClick: () => { actions.setFilter(name); actions.setLine("Todos"); actions.setFavoritesOnly(false); } }, name)),
      ),
      h("label", { className: "sort-select" }, h("span", null, "Ordenar"), h("select", { value: state.sort, onChange: (event) => actions.setSort(event.target.value) }, h("option", { value: "featured" }, "Destaques"), h("option", { value: "low" }, "Menor preco"), h("option", { value: "high" }, "Maior preco"), h("option", { value: "new" }, "Mais novos"))),
    ),
    h(AdvancedFilters, { state, actions }),
    hasSearch ? h(SearchSummary, { state, actions }) : null,
    h(ProductGrid, { state, actions }),
  );
}

function SearchSummary({ state, actions }) {
  return h(
    "div",
    { className: "search-summary", "aria-live": "polite" },
    h("span", null, `Busca: ${state.query.trim()}`),
    h("strong", null, `${state.visibleProducts.length} ${state.visibleProducts.length === 1 ? "resultado" : "resultados"}`),
    h("button", { type: "button", onClick: () => actions.setQuery("") }, "Limpar busca"),
  );
}

function AdvancedFilters({ state, actions }) {
  return h(
    "div",
    { className: "advanced-filters", "aria-label": "Filtros avancados" },
    h(SelectField, { label: "Linha", value: state.line, onChange: actions.setLine, options: ["Todos", "Masculino", "Feminino", "Unissex"], labels: { Todos: "Todas" } }),
    h(SelectField, { label: "Tamanho roupa", value: state.apparelSize, onChange: (value) => { actions.setApparelSize(value); if (value !== "Todos") actions.setShoeSize("Todos"); }, options: ["Todos", "PP", "P", "M", "G", "GG", "XG"] }),
    h(SelectField, { label: "Numero tenis", value: state.shoeSize, onChange: (value) => { actions.setShoeSize(value); if (value !== "Todos") actions.setApparelSize("Todos"); }, options: ["Todos", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44"] }),
    h(SelectField, { label: "Preco", value: state.price, onChange: actions.setPrice, options: ["Todos", "under-200", "200-350", "350-500", "over-500"], labels: { "under-200": "Ate R$ 200", "200-350": "R$ 200 a R$ 350", "350-500": "R$ 350 a R$ 500", "over-500": "Acima de R$ 500" } }),
    h("label", { className: "filter-check" }, h("input", { type: "checkbox", checked: state.saleOnly, onChange: (event) => actions.setSaleOnly(event.target.checked) }), h("span", null, "So ofertas")),
    h("button", { className: "button ghost compact", type: "button", onClick: actions.clearFilters }, "Limpar filtros"),
    h("strong", null, `${state.visibleProducts.length} ${state.visibleProducts.length === 1 ? "produto" : "produtos"}`),
  );
}

function SelectField({ label, value, onChange, options, labels = {} }) {
  return h("label", null, h("span", null, label), h("select", { value, onChange: (event) => onChange(event.target.value) }, options.map((option) => h("option", { key: option, value: option }, labels[option] || option))));
}

function ProductGrid({ state, actions }) {
  if (!state.visibleProducts.length) {
    const message = state.favoritesOnly
      ? "Nenhum favorito salvo ainda."
      : normalizeSearchValue(state.query)
        ? `Nenhum produto encontrado para "${state.query.trim()}". Tente tenis, corrida, jaqueta ou oferta.`
        : "Nenhum produto encontrado para esse filtro.";
    return h("div", { className: "product-grid", "aria-live": "polite" }, h("div", { className: "empty-results" }, message));
  }

  return h(
    "div",
    { className: "product-grid", "aria-live": "polite" },
    state.visibleProducts.map((product) => {
      const sizes = getProductSizes(product);
      const colors = getProductColors(product);
      const selectedSize = sizes.includes(state.selectedSizes.get(product.id)) ? state.selectedSizes.get(product.id) : getDefaultSize(product);
      const selectedColor = colors.includes(state.selectedColors.get(product.id)) ? state.selectedColors.get(product.id) : getDefaultColor(product);
      const isFavorite = state.favorites.has(product.id);
      return h(
        "article",
        { key: product.id, className: "product-card", "data-product-id": product.id, style: { "--selected-color": selectedColor } },
        h(
          "div",
          { className: "product-media" },
          h(
            "a",
            {
              className: "product-media-link",
              href: getProductHref(product.id),
              "aria-label": `Ver detalhes de ${product.name}`,
              onClick: (event) => {
                event.preventDefault();
                actions.goProduct(product.id);
              },
            },
            h("img", { src: getProductImage(product, selectedColor), alt: `${product.name} - ${getColorName(selectedColor)}`, loading: "lazy" }),
            h("span", { className: "badge" }, product.badge),
          ),
          h("button", { className: `icon-button favorite-button ${isFavorite ? "active" : ""}`, type: "button", "aria-label": `${isFavorite ? "Remover dos favoritos" : "Favoritar"} ${product.name}`, onClick: () => actions.toggleFavorite(product.id) }, icons.heart),
        ),
        h(
          "div",
          { className: "product-info" },
          h("div", { className: "product-meta" }, h("span", null, product.category), h("span", null, `${product.line} - ${product.type}`)),
          h(
            "h3",
            null,
            h(
              "a",
              {
                className: "product-title-link",
                href: getProductHref(product.id),
                onClick: (event) => {
                  event.preventDefault();
                  actions.goProduct(product.id);
                },
              },
              product.name,
            ),
          ),
          h("div", { className: "price-row" }, h("strong", null, formatPrice(product.price)), product.oldPrice ? h("del", null, formatPrice(product.oldPrice)) : null),
          h(
            "div",
            { className: "swatch-row" },
            h(
              "div",
              { className: "swatches", role: "group", "aria-label": `Cores de ${product.name}` },
              colors.map((color) =>
                h("button", {
                  key: color,
                  className: `swatch ${color === selectedColor ? "active" : ""}`,
                  type: "button",
                  "data-color-select": product.id,
                  "data-color": color,
                  style: { "--swatch-color": color },
                  "aria-label": getColorName(color),
                  "aria-pressed": color === selectedColor,
                  onClick: () => actions.setSelectedColors((current) => new Map(current).set(product.id, color)),
                }),
              ),
            ),
            h("span", { className: "selected-color" }, `Cor: ${getColorName(selectedColor)}`),
          ),
          h("div", { className: "size-list" }, h("span", null, product.fit), h("strong", null, sizes.join(" / "))),
          h(
            "div",
            { className: "card-actions" },
            h("select", { className: "size-select", value: selectedSize, "aria-label": `Tamanho ${product.name}`, onChange: (event) => actions.setSelectedSizes((current) => new Map(current).set(product.id, event.target.value)) }, sizes.map((size) => h("option", { key: size, value: size }, size))),
            h("button", { className: "button add-button", type: "button", onClick: () => actions.addToCart(product.id) }, "Adicionar"),
          ),
        ),
      );
    }),
  );
}

function ProductDetailPage({ product, state, actions }) {
  if (!product) {
    return h(
      "main",
      { className: "page-shell" },
      h("section", { className: "empty-results" }, "Produto nao encontrado."),
    );
  }

  const sizes = getProductSizes(product);
  const colors = getProductColors(product);
  const selectedSize = sizes.includes(state.selectedSizes.get(product.id)) ? state.selectedSizes.get(product.id) : getDefaultSize(product);
  const selectedColor = colors.includes(state.selectedColors.get(product.id)) ? state.selectedColors.get(product.id) : getDefaultColor(product);
  const isFavorite = state.favorites.has(product.id);
  const relatedProducts = getRelatedProducts(product);
  const saving = product.oldPrice ? product.oldPrice - product.price : 0;

  function chooseColor(color) {
    actions.setSelectedColors((current) => new Map(current).set(product.id, color));
  }

  function chooseSize(size) {
    actions.setSelectedSizes((current) => new Map(current).set(product.id, size));
  }

  return h(
    "main",
    { className: "product-detail-page" },
    h(
      "section",
      { className: "product-detail", "data-product-page": product.id },
      h(
        "nav",
        { className: "breadcrumbs", "aria-label": "Caminho do produto" },
        h("a", { href: "#inicio", onClick: (event) => { event.preventDefault(); actions.goHome("inicio"); } }, "Inicio"),
        h("span", null, "/"),
        h("a", { href: "#produtos", onClick: (event) => { event.preventDefault(); actions.setCategory(product.category); } }, product.category),
        h("span", null, "/"),
        h("strong", null, product.name),
      ),
      h(
        "div",
        { className: "product-detail-layout" },
        h(
          "div",
          { className: "product-gallery" },
          h(
            "div",
            { className: "detail-thumbnails", "aria-label": "Galeria de cores" },
            colors.map((color) =>
              h(
                "button",
                {
                  key: color,
                  className: `detail-thumb ${color === selectedColor ? "active" : ""}`,
                  type: "button",
                  "aria-label": `Ver ${getColorName(color)}`,
                  "aria-pressed": color === selectedColor,
                  onClick: () => chooseColor(color),
                },
                h("img", { src: getProductImage(product, color), alt: "" }),
                h("span", { style: { "--swatch-color": color } }),
              ),
            ),
          ),
          h(
            "div",
            { className: "detail-main-image", style: { "--selected-color": selectedColor } },
            h("img", { src: getProductImage(product, selectedColor), alt: `${product.name} - ${getColorName(selectedColor)}` }),
            h("span", { className: "badge" }, product.badge),
          ),
        ),
        h(
          "aside",
          { className: "detail-buy-box", "aria-label": "Comprar produto" },
          h("p", { className: "eyebrow" }, `${product.category} / ${product.line}`),
          h("h1", null, product.name),
          h("p", { className: "detail-description" }, getProductDescription(product)),
          h(
            "div",
            { className: "detail-rating" },
            h("strong", null, "4.8"),
            h("span", null, "128 avaliacoes"),
            h("small", null, "Produto testado em treino real"),
          ),
          h(
            "div",
            { className: "detail-price-row" },
            h("strong", null, formatPrice(product.price)),
            product.oldPrice ? h("del", null, formatPrice(product.oldPrice)) : null,
            saving > 0 ? h("span", null, `Economize ${formatPrice(saving)}`) : null,
          ),
          h(
            "div",
            { className: "detail-option-block" },
            h("div", { className: "option-head" }, h("strong", null, "Cor"), h("span", null, getColorName(selectedColor))),
            h(
              "div",
              { className: "detail-swatches", role: "group", "aria-label": `Cores de ${product.name}` },
              colors.map((color) =>
                h("button", {
                  key: color,
                  className: `swatch ${color === selectedColor ? "active" : ""}`,
                  type: "button",
                  "data-color-select": product.id,
                  "data-color": color,
                  style: { "--swatch-color": color },
                  "aria-label": getColorName(color),
                  "aria-pressed": color === selectedColor,
                  onClick: () => chooseColor(color),
                }),
              ),
            ),
          ),
          h(
            "div",
            { className: "detail-option-block" },
            h("div", { className: "option-head" }, h("strong", null, product.type === "Tenis" ? "Numero" : "Tamanho"), h("span", null, selectedSize)),
            h(
              "div",
              { className: "size-chips", role: "group", "aria-label": `Tamanhos de ${product.name}` },
              sizes.map((size) =>
                h(
                  "button",
                  {
                    key: size,
                    className: `size-chip ${size === selectedSize ? "active" : ""}`,
                    type: "button",
                    "aria-pressed": size === selectedSize,
                    onClick: () => chooseSize(size),
                  },
                  size,
                ),
              ),
            ),
          ),
          h("p", { className: "stock-note" }, getStockLabel(product, selectedSize)),
          h(
            "div",
            { className: "detail-actions" },
            h("button", { className: "button primary", type: "button", onClick: () => actions.addToCart(product.id) }, "Adicionar ao carrinho"),
            h("button", { className: `icon-button ${isFavorite ? "active" : ""}`, type: "button", "aria-label": `${isFavorite ? "Remover dos favoritos" : "Favoritar"} ${product.name}`, onClick: () => actions.toggleFavorite(product.id) }, icons.heart),
          ),
          h(
            "ul",
            { className: "delivery-list" },
            h("li", null, "Frete gratis acima de R$ 299."),
            h("li", null, "Troca facil em 30 dias."),
            h("li", null, "Pagamento em pix, cartao ou boleto simulado."),
          ),
        ),
      ),
      h(
        "div",
        { className: "detail-panels" },
        h(DetailPanel, { title: "Detalhes tecnicos", items: getTechSpecs(product) }),
        h(DetailPanel, { title: "Tabela de medidas", items: getMeasureGuide(product) }),
        h(DetailPanel, { title: "Entrega e troca", items: ["Envio preparado em ate 1 dia util.", "Retirada de tamanho sem custo na primeira troca.", "Embalagem simples com visual premium."] }),
      ),
    ),
    h(
      "section",
      { className: "related-section", "aria-label": "Produtos relacionados" },
      h("div", { className: "section-heading compact-heading" }, h("div", null, h("p", { className: "eyebrow" }, "Combine com"), h("h2", null, "Pecas do mesmo ritmo"))),
      h(
        "div",
        { className: "related-grid" },
        relatedProducts.map((item) =>
          h(
            "a",
            {
              key: item.id,
              className: "related-card",
              href: getProductHref(item.id),
              onClick: (event) => {
                event.preventDefault();
                actions.goProduct(item.id);
              },
            },
            h("img", { src: getProductImage(item, getDefaultColor(item)), alt: item.name }),
            h("span", null, item.category),
            h("strong", null, item.name),
            h("small", null, formatPrice(item.price)),
          ),
        ),
      ),
    ),
  );
}

function DetailPanel({ title, items }) {
  return h(
    "section",
    { className: "detail-panel" },
    h("h2", null, title),
    h(
      "ul",
      null,
      items.map((item) => h("li", { key: item }, item)),
    ),
  );
}

function CartDrawer({ state, actions }) {
  const totals = state.cartTotals;
  return h(
    React.Fragment,
    null,
    h(
      "aside",
      { className: `cart-drawer ${state.cartOpen ? "open" : ""}`, "aria-label": "Carrinho de compras", "aria-hidden": !state.cartOpen },
      h(
        "div",
        { className: "cart-panel" },
        h("div", { className: "cart-head" }, h("div", null, h("p", { className: "eyebrow" }, "Seu pedido"), h("h2", null, "Carrinho")), h("button", { className: "icon-button", type: "button", "aria-label": "Fechar carrinho", onClick: () => actions.setCartOpen(false) }, icons.close)),
        h(
          "div",
          { className: "cart-items" },
          state.cartItems.map((item) =>
            h(
              "div",
              { className: "cart-item", key: item.key },
              h("img", { src: getProductImage(item.product, item.color), alt: `${item.product.name} - ${getColorName(item.color)}` }),
              h(
                "div",
                null,
                h("h3", null, item.product.name),
                h("p", null, `${formatPrice(item.product.price)} - Tamanho ${item.size}`),
                h("p", { className: "cart-option" }, h("span", { className: "mini-swatch", style: { "--swatch-color": item.color } }), `Cor ${getColorName(item.color)}`),
                h("div", { className: "quantity-row" }, h("div", { className: "quantity-controls", "aria-label": `Quantidade de ${item.product.name}` }, h("button", { type: "button", onClick: () => actions.changeQuantity(item.key, -1), "aria-label": "Diminuir quantidade" }, "-"), h("span", null, item.quantity), h("button", { type: "button", onClick: () => actions.changeQuantity(item.key, 1), "aria-label": "Aumentar quantidade" }, "+")), h("strong", null, formatPrice(item.product.price * item.quantity))),
              ),
            ),
          ),
          state.cartItems.length ? null : h("div", { className: "cart-empty visible" }, h("p", null, "Seu carrinho esta vazio."), h("span", null, "Adicione uma peca da vitrine para montar o look.")),
        ),
        h(
          "div",
          { className: "cart-summary" },
          h(CartCouponBox, { coupon: state.cartCoupon, setCoupon: actions.setCartCoupon, totals, disabled: !state.cartItems.length }),
          h(ShippingEstimator, { zip: state.cartZip, setZip: actions.setCartZip, shippingMethod: state.shippingMethod, setShippingMethod: actions.setShippingMethod, totals, disabled: !state.cartItems.length, compact: true }),
          h(CartTotalLines, { totals }),
          h("button", { className: "button primary full", type: "button", disabled: !state.cartItems.length, onClick: () => actions.goView("checkout") }, "Finalizar compra"),
        ),
      ),
    ),
    h("div", { className: `overlay ${state.cartOpen ? "visible" : ""}`, onClick: () => actions.setCartOpen(false) }),
  );
}

function CartCouponBox({ coupon, setCoupon, totals, disabled }) {
  const value = normalizeCoupon(coupon);
  const info = totals.couponInfo;
  return h(
    "div",
    { className: "cart-tool coupon-tool" },
    h("div", { className: "tool-head" }, h("strong", null, "Cupom"), h("span", null, "VOLT10, RUN15, BEMVINDO")),
    h(
      "label",
      { className: "inline-input" },
      h("input", {
        value,
        disabled,
        placeholder: "Digite seu cupom",
        onChange: (event) => setCoupon(normalizeCoupon(event.target.value)),
      }),
      h("button", { type: "button", disabled, onClick: () => setCoupon(value) }, "Aplicar"),
    ),
    h("p", { className: `tool-note ${info.valid ? "success" : value ? "warning" : ""}` }, info.message),
  );
}

function ShippingEstimator({ zip, setZip, shippingMethod, setShippingMethod, totals, disabled, compact = false }) {
  const digits = normalizeZip(zip);
  const hasZip = digits.length > 0;
  const zipReady = digits.length === 8 && totals.zipValid;
  return h(
    "div",
    { className: `cart-tool shipping-tool ${compact ? "compact" : ""}` },
    h("div", { className: "tool-head" }, h("strong", null, "Entrega"), h("span", null, totals.freeShippingRemaining > 0 ? `Faltam ${formatPrice(totals.freeShippingRemaining)} para frete gratis` : "Frete gratis disponivel")),
    h(
      "label",
      { className: "inline-input" },
      h("input", {
        name: "zip",
        value: formatZip(zip),
        disabled,
        required: !compact && !disabled,
        inputMode: "numeric",
        placeholder: "CEP",
        maxLength: 9,
        onChange: (event) => setZip(formatZip(event.target.value)),
      }),
      h("button", { type: "button", disabled, onClick: () => setZip(formatZip(zip)) }, "Calcular"),
    ),
    hasZip && !zipReady ? h("p", { className: "tool-note warning" }, "Digite um CEP com 8 numeros para calcular.") : null,
    zipReady
      ? h(
          "div",
          { className: "shipping-options" },
          totals.shippingQuotes.map((quote) =>
            h(
              "button",
              {
                key: quote.id,
                className: quote.id === shippingMethod ? "active" : "",
                type: "button",
                disabled,
                onClick: () => setShippingMethod(quote.id),
              },
              h("span", null, quote.label),
              h("strong", null, quote.price ? formatPrice(quote.price) : "Gratis"),
              h("small", null, `${quote.region} - ${quote.window}`),
            ),
          ),
        )
      : null,
  );
}

function CartTotalLines({ totals }) {
  return h(
    "div",
    { className: "cart-total-lines" },
    h("div", null, h("span", null, "Subtotal"), h("strong", null, formatPrice(totals.subtotal))),
    h("div", null, h("span", null, totals.deliveryWindow ? `${totals.shippingLabel} (${totals.deliveryWindow})` : "Frete estimado"), h("strong", null, totals.shipping ? formatPrice(totals.shipping) : "Gratis")),
    totals.discountLines.map((item) => h("div", { key: item.label, className: "discount-line" }, h("span", null, item.label), h("strong", null, `-${formatPrice(item.amount)}`))),
    h("div", { className: "cart-grand-total" }, h("span", null, "Total"), h("strong", null, formatPrice(totals.total))),
  );
}

function CampaignBand() {
  return h("section", { className: "campaign-band", "aria-label": "Beneficios" }, h("div", null, h("p", { className: "eyebrow" }, "VOLT Club"), h("h2", null, "Vista a peca, teste o ritmo.")), h("div", { className: "benefits" }, h("span", null, "Entrega expressa"), h("span", null, "Parcelamento sem juros"), h("span", null, "Atendimento pelo WhatsApp")));
}

function Footer() {
  return h(
    "footer",
    { className: "site-footer", id: "contato" },
    h("div", { className: "footer-brand" }, h("strong", null, "VOLT"), h("p", null, "Loja ficticia de roupas esportivas urbanas criada para demonstracao de ecommerce em React.")),
    h(
      "div",
      { className: "footer-grid" },
      h("div", null, h("h2", null, "Atendimento"), h("a", { href: "mailto:contato@voltwear.com.br" }, "contato@voltwear.com.br"), h("a", { href: "tel:+5511955550196" }, "(11) 95555-0196"), h("a", { href: "https://wa.me/5511955550196" }, "WhatsApp VOLT")),
      h("div", null, h("h2", null, "Endereco"), h("p", null, "Rua do Movimento, 240"), h("p", null, "Vila Madalena, Sao Paulo - SP"), h("p", null, "Seg. a sab., 9h as 19h")),
      h("div", null, h("h2", null, "Redes sociais"), h("div", { className: "social-links" }, h("a", { href: "https://www.instagram.com/voltwear" }, "Instagram"), h("a", { href: "https://www.tiktok.com/@voltwear" }, "TikTok"), h("a", { href: "https://www.youtube.com/@voltwear" }, "YouTube"), h("a", { href: "https://www.linkedin.com/company/voltwear" }, "LinkedIn"))),
    ),
  );
}

function AccountPage({ session, setSession }) {
  const [tab, setTab] = useState("login");
  const [status, setStatus] = useState("");
  const orders = readStoredArray("voltOrders").filter((order) => order.userId === session?.userId || order.email === session?.email);

  function getUsers() {
    return readStoredArray("voltUsers");
  }

  function saveUsers(users) {
    localStorage.setItem("voltUsers", JSON.stringify(users));
  }

  function submitAccount(event, mode) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const users = getUsers();

    if (mode === "signup") {
      const email = String(data.get("signupEmail")).trim().toLowerCase();
      const password = String(data.get("signupPassword"));
      if (users.some((user) => user.email === email)) {
        setStatus("Esse e-mail ja tem uma conta VOLT.");
        return;
      }
      const user = {
        id: `user-${Date.now()}`,
        firstName: String(data.get("firstName")).trim(),
        lastName: String(data.get("lastName")).trim(),
        email,
        passwordHash: simpleHash(password),
        createdAt: new Date().toISOString(),
      };
      users.push(user);
      saveUsers(users);
      setSession({ userId: user.id, email: user.email, name: `${user.firstName} ${user.lastName}`.trim() });
      setStatus("Conta criada. Voce ja esta logado.");
      return;
    }

    const email = String(data.get("loginEmail")).trim().toLowerCase();
    const passwordHash = simpleHash(String(data.get("loginPassword")));
    const user = users.find((entry) => entry.email === email && entry.passwordHash === passwordHash);
    if (!user) {
      setStatus("E-mail ou senha incorretos.");
      return;
    }
    setSession({ userId: user.id, email: user.email, name: `${user.firstName} ${user.lastName}`.trim() });
    setStatus("Login realizado com sucesso.");
  }

  function recoverPassword(event) {
    event.preventDefault();
    const form = event.currentTarget.closest("form");
    const email = String(form?.elements.loginEmail?.value || "").trim().toLowerCase();
    if (!email) {
      setStatus("Digite seu e-mail para criar uma senha temporaria.");
      return;
    }
    const users = getUsers();
    const index = users.findIndex((user) => user.email === email);
    if (index === -1) {
      setStatus("Nao encontramos uma conta com esse e-mail.");
      return;
    }
    const temporaryPassword = `VOLT${Math.floor(1000 + Math.random() * 9000)}`;
    users[index].passwordHash = simpleHash(temporaryPassword);
    users[index].updatedAt = new Date().toISOString();
    saveUsers(users);
    setStatus(`Senha temporaria criada: ${temporaryPassword}. Use ela para entrar.`);
  }

  return h(
    "main",
    { className: "page-shell" },
    h("section", { className: "page-hero compact-hero" }, h("p", { className: "eyebrow" }, "Minha VOLT"), h("h1", null, "Conta e acesso"), h("p", null, "Entre para salvar pedidos, acompanhar historico e finalizar compras com mais agilidade.")),
    h(
      "section",
      { className: "account-layout" },
      h(
        "div",
        { className: "account-card" },
        session
          ? h("div", { className: "session-panel" }, h("p", { className: "eyebrow" }, "Sessao ativa"), h("h2", null, `Ola, ${session.name || "cliente"}`), h("p", null, session.email), h("div", { className: "session-actions" }, h("a", { className: "button primary", href: "#checkout" }, "Ir para checkout"), h("button", { className: "button ghost", type: "button", onClick: () => { setSession(null); setStatus("Voce saiu da sua conta."); } }, "Sair")))
          : h(
              React.Fragment,
              null,
              h("div", { className: "account-tabs" }, h("button", { className: tab === "login" ? "active" : "", type: "button", onClick: () => setTab("login") }, "Login"), h("button", { className: tab === "signup" ? "active" : "", type: "button", onClick: () => setTab("signup") }, "Criar conta")),
              h(
                "form",
                { className: `account-form ${tab === "login" ? "active" : ""}`, onSubmit: (event) => submitAccount(event, "login") },
                h("label", null, "E-mail", h("input", { name: "loginEmail", type: "email", required: true, autoComplete: "email" })),
                h("label", null, "Senha", h("input", { name: "loginPassword", type: "password", required: true, autoComplete: "current-password" })),
                h("div", { className: "form-row compact-row" }, h("a", { href: "#", onClick: recoverPassword }, "Esqueci minha senha")),
                h("button", { className: "button primary full", type: "submit" }, "Entrar"),
              ),
              h(
                "form",
                { className: `account-form ${tab === "signup" ? "active" : ""}`, onSubmit: (event) => submitAccount(event, "signup") },
                h("div", { className: "form-grid two" }, h("label", null, "Nome", h("input", { name: "firstName", required: true, autoComplete: "given-name" })), h("label", null, "Sobrenome", h("input", { name: "lastName", required: true, autoComplete: "family-name" }))),
                h("label", null, "E-mail", h("input", { name: "signupEmail", type: "email", required: true, autoComplete: "email" })),
                h("label", null, "Senha", h("input", { name: "signupPassword", type: "password", required: true, minLength: 6, autoComplete: "new-password" })),
                h("label", { className: "checkline" }, h("input", { type: "checkbox", required: true }), h("span", null, "Aceito criar uma conta local de demonstracao.")),
                h("button", { className: "button primary full", type: "submit" }, "Criar conta"),
              ),
            ),
        h("p", { className: "form-status" }, status),
        h(OrderHistory, { orders }),
      ),
      h("aside", { className: "account-benefits" }, h("p", { className: "eyebrow" }, "Vantagens"), h("h2", null, "Sua experiencia fica mais completa."), h("ul", null, h("li", null, "Historico de pedidos salvo no navegador."), h("li", null, "Dados do cliente preenchidos automaticamente no checkout."), h("li", null, "Cupom VOLT10 e desconto Pix funcionando na simulacao."))),
    ),
  );
}

function OrderHistory({ orders }) {
  return h(
    "div",
    { className: "order-history" },
    h("h3", null, "Historico"),
    orders.length
      ? orders
          .slice()
          .reverse()
          .map((order) => h("article", { className: "history-item", key: order.id }, h("strong", null, order.id), h("span", null, `${new Date(order.date).toLocaleDateString("pt-BR")} - ${formatPrice(order.total)}`), h("small", null, `${order.status} via ${order.paymentLabel}`)))
      : h("p", { className: "empty-history" }, "Nenhum pedido salvo ainda."),
  );
}

function CheckoutPage({ state, actions }) {
  const { cartItems, session, cartCoupon, cartZip, shippingMethod } = state;
  const [payment, setPayment] = useState("card");
  const [step, setStep] = useState("customer");
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(null);
  const checkoutSteps = [
    { id: "customer", number: "1", title: "Cliente" },
    { id: "delivery", number: "2", title: "Entrega" },
    { id: "payment", number: "3", title: "Pagamento" },
    { id: "review", number: "4", title: "Revisao" },
  ];
  const stepIndex = checkoutSteps.findIndex((entry) => entry.id === step);

  const totals = useMemo(() => {
    return calculateCartTotals(cartItems, { coupon: cartCoupon, zip: cartZip, shippingMethod, payment });
  }, [cartItems, payment, cartCoupon, cartZip, shippingMethod]);

  function isValidCard(number) {
    const digits = number.replace(/\D/g, "");
    if (digits.length < 13 || digits.length > 19) return false;
    let sum = 0;
    let doubleDigit = false;
    for (let index = digits.length - 1; index >= 0; index -= 1) {
      let digit = Number(digits[index]);
      if (doubleDigit) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      doubleDigit = !doubleDigit;
    }
    return sum % 10 === 0;
  }

  function paymentLabel() {
    if (payment === "pix") return "Pix";
    if (payment === "boleto") return "Boleto";
    return "Cartao";
  }

  function createPaymentCode(orderId) {
    if (payment === "pix") return `PIX-VOLT-${orderId}-${Math.round(totals.total * 100)}`;
    if (payment === "boleto") return `34191.79001 01043.510047 ${orderId.replace(/\D/g, "").padEnd(10, "0")} 1 000${Math.round(totals.total * 100)}`;
    return "Pagamento aprovado pelo cartao.";
  }

  function validatePayment(data) {
    if (payment !== "card") return true;
    if (!isValidCard(String(data.get("card") || ""))) {
      setStatus("Confira o numero do cartao.");
      return false;
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(String(data.get("expiry") || "").trim())) {
      setStatus("Informe a validade no formato MM/AA.");
      return false;
    }
    if (!/^\d{3,4}$/.test(String(data.get("cvv") || "").trim())) {
      setStatus("Informe um CVV valido.");
      return false;
    }
    if (String(data.get("cardname") || "").trim().length < 3) {
      setStatus("Informe o nome impresso no cartao.");
      return false;
    }
    return true;
  }

  function requireFields(data, fields, stepId) {
    const missing = fields.find((field) => !String(data.get(field.name) || "").trim());
    if (!missing) return true;
    setStep(stepId);
    setStatus(`Preencha ${missing.label}.`);
    return false;
  }

  function validateCheckoutStep(form, stepId) {
    const data = new FormData(form);
    if (stepId === "customer") {
      if (!requireFields(data, [{ name: "name", label: "nome completo" }, { name: "email", label: "e-mail" }, { name: "phone", label: "telefone" }], "customer")) return false;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email")).trim())) {
        setStep("customer");
        setStatus("Informe um e-mail valido.");
        return false;
      }
    }
    if (stepId === "delivery") {
      if (!totals.zipValid) {
        setStep("delivery");
        setStatus("Informe um CEP valido para calcular entrega.");
        return false;
      }
      if (!requireFields(data, [{ name: "city", label: "cidade" }, { name: "address", label: "endereco" }, { name: "number", label: "numero" }], "delivery")) return false;
    }
    if (stepId === "payment") {
      if (!validatePayment(data)) {
        setStep("payment");
        return false;
      }
    }
    setStatus("");
    return true;
  }

  function nextStep(form) {
    if (!validateCheckoutStep(form, step)) return;
    setStep(checkoutSteps[Math.min(stepIndex + 1, checkoutSteps.length - 1)].id);
  }

  function previousStep() {
    setStatus("");
    setStep(checkoutSteps[Math.max(stepIndex - 1, 0)].id);
  }

  function submitCheckout(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!cartItems.length) {
      setStatus("Adicione produtos ao carrinho antes de finalizar.");
      return;
    }
    if (step !== "review") {
      nextStep(form);
      return;
    }
    if (!validateCheckoutStep(form, "customer") || !validateCheckoutStep(form, "delivery") || !validateCheckoutStep(form, "payment")) return;

    const orderId = `VOLT-${Date.now().toString().slice(-6)}`;
    const order = {
      id: orderId,
      date: new Date().toISOString(),
      userId: session?.userId || null,
      email: String(data.get("email")).trim().toLowerCase(),
      customer: String(data.get("name")).trim(),
      phone: String(data.get("phone")).trim(),
      address: {
        zip: String(data.get("zip")).trim(),
        city: String(data.get("city")).trim(),
        street: String(data.get("address")).trim(),
        number: String(data.get("number")).trim(),
        extra: String(data.get("extra")).trim(),
      },
      items: cartItems.map(({ product, quantity, size, color }) => ({ id: product.id, name: product.name, price: product.price, quantity, size, color, colorLabel: getColorName(color) })),
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      shippingLabel: totals.shippingLabel,
      shippingRegion: totals.shippingRegion,
      deliveryWindow: totals.deliveryWindow,
      discount: totals.discount,
      discountLabel: totals.discountLines.map((item) => item.label).join(" + "),
      discounts: totals.discountLines,
      coupon: normalizeCoupon(cartCoupon) || null,
      total: totals.total,
      paymentMethod: payment,
      paymentLabel: paymentLabel(),
      status: payment === "card" ? "Pagamento aprovado" : "Aguardando pagamento",
    };
    order.paymentCode = createPaymentCode(orderId);

    const orders = readStoredArray("voltOrders");
    orders.push(order);
    localStorage.setItem("voltOrders", JSON.stringify(orders));
    actions.clearCart();
    setSuccess(order);
    setStep("review");
    setStatus("");
  }

  return h(
    "main",
    { className: "page-shell" },
    h("section", { className: "page-hero" }, h("p", { className: "eyebrow" }, "Checkout React"), h("h1", null, "Finalize seu pedido"), h("p", null, "Pagamento, entrega e resumo do carrinho em uma experiencia de compra local e funcional.")),
    h("div", { className: "checkout-user" }, session ? [h("strong", { key: "name" }, session.name), h("span", { key: "email" }, ` ${session.email}`)] : [h("a", { key: "login", href: "#conta" }, "Entrar ou criar conta"), h("span", { key: "copy" }, " para salvar o pedido no seu historico.")]),
    h(
      "section",
      { className: "checkout-layout" },
      h(
        "form",
        { className: `checkout-form ${success ? "is-confirmed" : ""}`, noValidate: true, onSubmit: submitCheckout },
        h(CheckoutStepper, { steps: checkoutSteps, activeStep: step, setStep, disabled: Boolean(success) }),
        h(CheckoutFormFields, { activeStep: step, session, payment, paymentLabel: paymentLabel(), setPayment, coupon: cartCoupon, setCoupon: actions.setCartCoupon, zip: cartZip, setZip: actions.setCartZip, shippingMethod, setShippingMethod: actions.setShippingMethod, totals, cartItems, disabled: Boolean(success) }),
        success ? h(SuccessPanel, { order: success }) : null,
        h("p", { className: "form-status" }, status),
        h(
          "div",
          { className: "checkout-nav-actions" },
          stepIndex > 0 && !success ? h("button", { className: "button ghost", type: "button", onClick: previousStep }, "Voltar") : h("a", { className: "button ghost", href: "#produtos" }, "Continuar comprando"),
          h("button", { className: "button primary checkout-submit", type: "submit", disabled: Boolean(success) }, success ? "Pedido confirmado" : step === "review" ? "Confirmar pedido" : "Continuar"),
        ),
      ),
      h(OrderSummary, { cartItems, totals }),
    ),
  );
}

function CheckoutStepper({ steps, activeStep, setStep, disabled }) {
  const activeIndex = steps.findIndex((entry) => entry.id === activeStep);
  return h(
    "div",
    { className: "checkout-stepper", "aria-label": "Etapas do checkout" },
    steps.map((entry, index) =>
      h(
        "button",
        {
          key: entry.id,
          className: `${entry.id === activeStep ? "active" : ""} ${index < activeIndex ? "done" : ""}`,
          type: "button",
          disabled,
          onClick: () => setStep(entry.id),
        },
        h("span", null, entry.number),
        h("strong", null, entry.title),
      ),
    ),
  );
}

function CheckoutFormFields({ activeStep, session, payment, paymentLabel, setPayment, coupon, setCoupon, zip, setZip, shippingMethod, setShippingMethod, totals, cartItems, disabled }) {
  const paymentTabs = h(
    "div",
    { className: "payment-tabs" },
    ["card", "pix", "boleto"].map((item) =>
      h(
        "button",
        {
          key: item,
          type: "button",
          disabled,
          className: payment === item ? "active" : "",
          onClick: () => setPayment(item),
        },
        item === "card" ? "Cartao" : item === "pix" ? "Pix" : "Boleto",
      ),
    ),
  );

  const cardPanel = h(
    "div",
    { className: "payment-panel active" },
    h(
      "div",
      { className: "form-grid two" },
      h("label", { className: "wide" }, "Numero do cartao", h("input", { name: "card", inputMode: "numeric", placeholder: "4111 1111 1111 1111", disabled })),
      h("label", null, "Validade", h("input", { name: "expiry", placeholder: "MM/AA", disabled })),
      h("label", null, "CVV", h("input", { name: "cvv", inputMode: "numeric", disabled })),
      h("label", { className: "wide" }, "Nome impresso", h("input", { name: "cardname", disabled })),
    ),
  );

  const instantPanel = h(
    "div",
    { className: "payment-panel active payment-info" },
    h("strong", null, payment === "pix" ? "Pix com 10% OFF" : "Boleto bancario"),
    h("p", null, payment === "pix" ? "O codigo Pix aparece apos confirmar o pedido." : "A linha digitavel aparece apos confirmar o pedido."),
  );

  return [
    h(
      FormPanel,
      { key: "customer", stepId: "customer", activeStep, number: "1", title: "Cliente", copy: "Dados basicos para contato." },
      h(
        "div",
        { className: "form-grid two" },
        h("label", null, "Nome completo", h("input", { name: "name", required: true, defaultValue: session?.name || "", disabled })),
        h("label", null, "E-mail", h("input", { name: "email", type: "email", required: true, defaultValue: session?.email || "", disabled })),
      ),
      h("label", null, "Telefone", h("input", { name: "phone", required: true, placeholder: "(11) 99999-9999", disabled })),
    ),
    h(
      FormPanel,
      { key: "delivery", stepId: "delivery", activeStep, number: "2", title: "Entrega", copy: "Endereco usado somente nesta demonstracao." },
      h(ShippingEstimator, { zip, setZip, shippingMethod, setShippingMethod, totals, disabled }),
      h(
        "div",
        { className: "form-grid two" },
        h("label", null, "Cidade", h("input", { name: "city", required: true, disabled })),
        h("label", { className: "wide" }, "Endereco", h("input", { name: "address", required: true, disabled })),
        h("label", null, "Numero", h("input", { name: "number", required: true, disabled })),
        h("label", null, "Complemento", h("input", { name: "extra", disabled })),
      ),
    ),
    h(
      FormPanel,
      { key: "payment", stepId: "payment", activeStep, number: "3", title: "Pagamento", copy: "Simulacao local de cartao, Pix ou boleto." },
      paymentTabs,
      payment === "card" ? cardPanel : instantPanel,
      h(CartCouponBox, { coupon, setCoupon, totals, disabled }),
    ),
    h(
      FormPanel,
      { key: "review", stepId: "review", activeStep, number: "4", title: "Revisao", copy: "Confira valores, entrega e forma de pagamento antes de confirmar." },
      h(CheckoutReviewPanel, { cartItems, totals, paymentLabel }),
    ),
  ];
}

function FormPanel({ stepId, activeStep, number, title, copy, children }) {
  const active = stepId === activeStep;
  return h("section", { className: `form-panel checkout-step-panel ${active ? "active" : ""}`, "aria-hidden": !active }, h("div", { className: "panel-heading" }, h("span", null, number), h("div", null, h("h2", null, title), h("p", null, copy))), children);
}

function CheckoutReviewPanel({ cartItems, totals, paymentLabel }) {
  const itemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const couponText = totals.couponInfo.valid ? `${totals.couponInfo.code} - ${totals.couponInfo.message}` : "Nenhum cupom aplicado";
  return h(
    "div",
    { className: "checkout-review" },
    h(
      "div",
      { className: "review-grid" },
      h("article", null, h("span", null, "Itens"), h("strong", null, `${itemsCount} ${itemsCount === 1 ? "peca" : "pecas"}`), h("small", null, `${cartItems.length} modelo${cartItems.length === 1 ? "" : "s"} no pedido`)),
      h("article", null, h("span", null, "Entrega"), h("strong", null, totals.shippingLabel), h("small", null, totals.deliveryWindow ? `${totals.shippingRegion} - ${totals.deliveryWindow}` : "Calcule o CEP na etapa anterior")),
      h("article", null, h("span", null, "Pagamento"), h("strong", null, paymentLabel), h("small", null, paymentLabel === "Pix" ? "10% OFF aplicado no resumo" : "Pagamento simulado localmente")),
      h("article", null, h("span", null, "Cupom"), h("strong", null, totals.couponInfo.valid ? totals.couponInfo.code : "Sem cupom"), h("small", null, couponText)),
    ),
    h("p", { className: "review-note" }, "Ao confirmar, o pedido fica salvo no historico local da conta e o carrinho e limpo."),
  );
}

function OrderSummary({ cartItems, totals }) {
  return h(
    "aside",
    { className: "order-summary" },
    h("div", { className: "summary-head" }, h("p", { className: "eyebrow" }, "Resumo"), h("h2", null, "Pedido")),
    h(
      "div",
      { className: "summary-items" },
      cartItems.length
        ? cartItems.map((item) => h("div", { className: "summary-item", key: item.key }, h("img", { src: getProductImage(item.product, item.color), alt: `${item.product.name} - ${getColorName(item.color)}` }), h("div", null, h("h3", null, item.product.name), h("span", null, `${item.quantity} x ${formatPrice(item.product.price)}`), h("span", null, `Tamanho ${item.size}`), h("span", { className: "summary-option" }, h("span", { className: "mini-swatch", style: { "--swatch-color": item.color } }), `Cor ${getColorName(item.color)}`)), h("strong", null, formatPrice(item.product.price * item.quantity))))
        : h("p", { className: "empty-history" }, "Seu carrinho esta vazio."),
    ),
    h("div", { className: "summary-line" }, h("span", null, "Subtotal"), h("strong", null, formatPrice(totals.subtotal))),
    h("div", { className: "summary-line" }, h("span", null, totals.deliveryWindow ? `${totals.shippingLabel} - ${totals.deliveryWindow}` : "Frete"), h("strong", null, totals.shipping ? formatPrice(totals.shipping) : "Gratis")),
    totals.discountLines.map((item) => h("div", { className: "summary-line discount-line", key: item.label }, h("span", null, item.label), h("strong", null, `-${formatPrice(item.amount)}`))),
    h("div", { className: "summary-line total" }, h("span", null, "Total"), h("strong", null, formatPrice(totals.total))),
  );
}

function SuccessPanel({ order }) {
  return h("section", { className: "order-success" }, h("p", { className: "eyebrow" }, "Pedido criado"), h("h2", null, order.id), h("p", null, `${order.status}. Total ${formatPrice(order.total)} via ${order.paymentLabel}.`), h("code", null, order.paymentCode));
}

createRoot(document.getElementById("root")).render(h(App));
