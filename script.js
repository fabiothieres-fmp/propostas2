/*
  CONFIGURAÇÃO PLUG AND PLAY

  Para trocar a campanha:
  1. Mude campanhaAtiva para true ou false.
  2. Altere o bloco campanha.
  3. Troque os produtos ou imagens se precisar.

  Quando não tiver data comemorativa:
  campanhaAtiva: false
*/

const WHATSAPP_NUMBER = "5548998279941";
const INSTAGRAM_URL = "https://www.instagram.com/donnacestasfloripa/";

const SITE_CONFIG = {
  campanhaAtiva: false,

  campanha: {
    tag: "Dia dos Namorados 2026",
    titulo: "O presente perfeito para surpreender quem você ama.",
    texto:
      "Cestas românticas, personalizadas e preparadas com carinho para transformar o Dia dos Namorados em um momento inesquecível.",
    imagem: "assets/cesta-17.jpg",
    preco: "Sob consulta",
    botao: "Encomendar pelo WhatsApp",
    mensagemWhatsapp:
      "Olá! Quero encomendar uma cesta especial para o Dia dos Namorados.",
    produtosTitulo: "Especiais Dia dos Namorados",
    produtosSubtitulo:
      "Escolha uma opção da vitrine e fale direto no WhatsApp com uma mensagem pronta.",
    destaques: [
      ["12 de junho", "Campanha especial"],
      ["Personalizada", "Cartão e embalagem"],
      ["Entrega", "Consulte horários"]
    ]
  },

  loja: {
    tag: "Donna Cestas",
    titulo: "Cestas artesanais para momentos especiais.",
    texto:
      "Presentes personalizados para aniversários, datas comemorativas, empresas e momentos únicos.",
    imagem: "assets/cesta-13.jpg",
    preco: null,
    botao: "Falar no WhatsApp",
    mensagemWhatsapp:
      "Olá! Gostaria de conhecer as opções de cestas da Donna Cestas.",
    produtosTitulo: "Conheça nossas cestas",
    produtosSubtitulo:
      "Opções personalizadas para presentear em diferentes momentos.",
    destaques: [
      ["Sob medida", "Monte sua cesta"],
      ["Cartão incluso", "Mensagem especial"],
      ["Presente único", "Feito com carinho"]
    ]
  }
};

const PRODUCTS = [
  {
    nome: "Cesta Romântica Especial",
    categoria: "Dia dos Namorados",
    etiqueta: "Dia dos Namorados",
    selo: "Encomenda",
    descricao: "Uma opção elegante para surpreender com carinho, sabor e uma mensagem especial.",
    preco: "Sob consulta",
    imagem: "assets/cesta-17.jpg",
    mensagem:
      "Olá! Tenho interesse na Cesta Romântica Especial para o Dia dos Namorados."
  },
  {
    nome: "Box Presente Afetivo",
    categoria: "Dia dos Namorados",
    etiqueta: "Dia dos Namorados",
    selo: "Personalizada",
    descricao: "Ideal para quem quer um presente delicado, bonito e cheio de significado.",
    preco: "Sob consulta",
    imagem: "assets/cesta-26.jpg",
    mensagem:
      "Olá! Gostaria de saber mais sobre o Box Presente Afetivo para o Dia dos Namorados."
  },
  {
    nome: "Cesta Café da Manhã",
    categoria: "Café da manhã",
    etiqueta: "Café da manhã",
    selo: "Mais pedida",
    descricao: "Perfeita para começar o dia com uma surpresa especial e personalizada.",
    preco: "Sob consulta",
    imagem: "assets/cesta-13.jpg",
    mensagem:
      "Olá! Quero informações sobre a Cesta Café da Manhã."
  },
  {
    nome: "Cesta Premium",
    categoria: "Premium",
    etiqueta: "Premium",
    selo: "Especial",
    descricao: "Uma composição mais completa para presentes marcantes e datas importantes.",
    preco: "Sob consulta",
    imagem: "assets/cesta-15.jpg",
    mensagem:
      "Olá! Gostaria de montar uma Cesta Premium."
  },
  {
    nome: "Cesta Personalizada",
    categoria: "Personalizadas",
    etiqueta: "Personalizada",
    selo: "Sob medida",
    descricao: "Monte uma cesta de acordo com o gosto da pessoa presenteada.",
    preco: "Sob consulta",
    imagem: "assets/cesta-06.jpg",
    mensagem:
      "Olá! Quero montar uma cesta personalizada."
  },
  {
    nome: "Cesta Infantil",
    categoria: "Personalizadas",
    etiqueta: "Infantil",
    selo: "Com carinho",
    descricao: "Opção delicada para presentear crianças com itens escolhidos com cuidado.",
    preco: "Sob consulta",
    imagem: "assets/cesta-12.jpg",
    mensagem:
      "Olá! Gostaria de saber mais sobre as cestas infantis personalizadas."
  },
  {
    nome: "Cesta Corporativa",
    categoria: "Corporativas",
    etiqueta: "Corporativa",
    selo: "Empresas",
    descricao: "Boa escolha para clientes, colaboradores, ações especiais e kits de agradecimento.",
    preco: "Sob consulta",
    imagem: "assets/cesta-07.jpg",
    mensagem:
      "Olá! Quero informações sobre cestas corporativas."
  },
  {
    nome: "Cesta Data Comemorativa",
    categoria: "Datas comemorativas",
    etiqueta: "Comemorativa",
    selo: "Temática",
    descricao: "Para Dia das Mães, Natal, Páscoa, aniversários e outras ocasiões especiais.",
    preco: "Sob consulta",
    imagem: "assets/cesta-19.jpg",
    mensagem:
      "Olá! Gostaria de saber quais cestas para datas comemorativas estão disponíveis."
  }
];

const $ = (selector) => document.querySelector(selector);

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function applyCampaign() {
  const data = SITE_CONFIG.campanhaAtiva ? SITE_CONFIG.campanha : SITE_CONFIG.loja;

  $("#campaignTag").textContent = data.tag;
  $("#campaignTitle").textContent = data.titulo;
  $("#campaignText").textContent = data.texto;
  $("#campaignImage").src = data.imagem;
  $("#campaignImage").alt = data.titulo;
  $("#productsTitle").textContent = data.produtosTitulo;
  $("#productsSubtitle").textContent = data.produtosSubtitulo;

  const mainLinks = [
    "#heroWhatsapp",
    "#promoWhatsapp",
    "#finalWhatsapp",
    "#floatWhatsapp",
    "#headerWhatsapp"
  ];

  mainLinks.forEach((selector) => {
    const link = $(selector);
    if (link) link.href = whatsappLink(data.mensagemWhatsapp);
  });

  $("#heroWhatsapp").textContent = data.botao;

  if (data.preco) {
    $("#campaignPrice").textContent = data.preco;
    $("#priceBadge").classList.remove("hidden");
  } else {
    $("#priceBadge").classList.add("hidden");
  }

  $("#campaignHighlights").innerHTML = data.destaques
    .map(([title, subtitle]) => `
      <div>
        <strong>${title}</strong>
        <span>${subtitle}</span>
      </div>
    `)
    .join("");
}

function getCategories() {
  return ["Todos", ...new Set(PRODUCTS.map((product) => product.categoria))];
}

function renderCategories() {
  const tabs = $("#categoryTabs");
  tabs.innerHTML = getCategories()
    .map((category, index) => `
      <button class="${index === 0 ? "active" : ""}" data-category="${category}">
        ${category}
      </button>
    `)
    .join("");

  tabs.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      tabs.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProducts(button.dataset.category);
    });
  });
}

function renderProducts(category = "Todos", search = "") {
  const grid = $("#productsGrid");
  const searchTerm = search.trim().toLowerCase();

  const filtered = PRODUCTS.filter((product) => {
    const matchCategory = category === "Todos" || product.categoria === category;
    const matchSearch =
      !searchTerm ||
      product.nome.toLowerCase().includes(searchTerm) ||
      product.categoria.toLowerCase().includes(searchTerm) ||
      product.descricao.toLowerCase().includes(searchTerm);

    return matchCategory && matchSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>Nenhuma cesta encontrada</h3>
        <p>Tente buscar por outro termo ou fale direto pelo WhatsApp.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map((product) => `
      <article class="product-card">
        <div class="product-image">
          <img src="${product.imagem}" alt="${product.nome}">
          <div class="product-tags">
            <span>${product.etiqueta}</span>
            <span>${product.selo}</span>
          </div>
        </div>

        <div class="product-content">
          <h3>${product.nome}</h3>
          <p class="product-description">${product.descricao}</p>
          <a
            class="product-button"
            href="${whatsappLink(product.mensagem)}"
            target="_blank"
            rel="noopener"
          >
            Pedir no WhatsApp
          </a>
        </div>
      </article>
    `)
    .join("");
}

function setupMenu() {
  const button = $("#menuButton");
  const nav = $("#nav");

  button.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

function setupSearch() {
  const form = $("#searchForm");
  const input = $("#searchInput");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    document.querySelectorAll("#categoryTabs button").forEach((button, index) => {
      button.classList.toggle("active", index === 0);
    });

    renderProducts("Todos", input.value);
    document.querySelector("#produtos").scrollIntoView({ behavior: "smooth" });
  });
}

applyCampaign();
renderCategories();
renderProducts();
setupMenu();
setupSearch();

const instagramLinks = document.querySelectorAll("[data-instagram]");

instagramLinks.forEach((link) => {
  link.href = INSTAGRAM_URL;
});

const socialToggle = document.querySelector("#socialToggle");
const socialOptions = document.querySelector("#socialOptions");

socialToggle.addEventListener("click", () => {
  socialOptions.classList.toggle("open");
  socialToggle.classList.toggle("active");
});