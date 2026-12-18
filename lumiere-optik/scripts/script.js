// LUMIERE OPTIK - Urun Koleksiyonu ve Etkilesim Kodlari
const products = [
  {
    id: 1,
    name: "Aurelia Classic",
    category: "optik",
    material: "Asetat",
    shape: "Yuvarlak",
    price: "4.250 TL",
    description: "İtalyan el yapımı asetattan üretilen, günlük kullanıma uygun hafif ve zarif yuvarlak çerçeve.",
    colors: ["#2C2C2C", "#8B5A2B", "#D2B48C"],
    image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Vespera Titanium",
    category: "optik",
    material: "Titanyum",
    shape: "Kare",
    price: "6.800 TL",
    description: "Ultra hafif saf titanyum gövde ve minimalist çizgilerle keskin, modern bir görünüm.",
    colors: ["#1A1A1A", "#B8860B", "#708090"],
    image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Solstice Sun",
    category: "gunes",
    material: "Asetat",
    shape: "Kedi Gözü",
    price: "5.400 TL",
    description: "UV400 korumalı polarize camları ve iddialı kedi gözü formuyla zamansız bir güneş gözlüğü.",
    colors: ["#000000", "#5C4033"],
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Nocturne Blue",
    category: "mavi-isik",
    material: "Metal",
    shape: "Altıgen",
    price: "3.900 TL",
    description: "Ekran başında uzun saatler geçirenler için mavi ışık filtreli, geometrik tasarımlı çerçeve.",
    colors: ["#C0C0C0", "#D4AF37"],
    image: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Mirage Aviator",
    category: "gunes",
    material: "Titanyum",
    shape: "Damla",
    price: "6.100 TL",
    description: "Klasik pilot stilinin modern ve ince titanyum çerçeveyle yeniden yorumlanmış hali.",
    colors: ["#D4AF37", "#36454F"],
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Lumina Edge",
    category: "mavi-isik",
    material: "Asetat",
    shape: "Dikdörtgen",
    price: "4.100 TL",
    description: "Yansıma önleyici kaplamalı camları ve şık dikdörtgen kesimiyle ofis ve günlük stil için ideal.",
    colors: ["#2F4F4F", "#8B4513", "#000000"],
    image: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80"
  }
];

const faceShapeRecommendations = {
  yuvarlak: {
    title: "Yuvarlak Yüz Tipi İçin Öneriler",
    desc: "Yüz hatlarınızı dengelemek ve daha uzun göstermek için köşeli, kare veya dikdörtgen çerçeveler tercih etmelisiniz.",
    recommended: ["Kare", "Dikdörtgen", "Kedi Gözü"]
  },
  kare: {
    title: "Kare Yüz Tipi İçin Öneriler",
    desc: "Keskin çene ve alın hatlarınızı yumuşatmak için yuvarlak, oval veya damla (aviator) formlu çerçeveler idealdir.",
    recommended: ["Yuvarlak", "Damla", "Altıgen"]
  },
  oval: {
    title: "Oval Yüz Tipi İçin Öneriler",
    desc: "Dengeli yüz hatlarınız sayesinde neredeyse tüm çerçeve modelleri size yakışır. Yüzünüzün en geniş kısmıyla orantılı çerçeveler seçebilirsiniz.",
    recommended: ["Yuvarlak", "Kare", "Kedi Gözü", "Dikdörtgen"]
  },
  kalp: {
    title: "Kalp Yüz Tipi İçin Öneriler",
    desc: "Geniş alnınızı ve dar çenenizi dengelemek için alt kısmı daha hafif, ince metal veya yuvarlak hatlı çerçeveler seçin.",
    recommended: ["Yuvarlak", "Damla", "Altıgen"]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const productGrid = document.getElementById("product-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const modal = document.getElementById("product-modal");
  const closeModalBtn = document.getElementById("close-modal");
  const faceShapeButtons = document.querySelectorAll(".face-shape-btn");
  const recommendationResult = document.getElementById("recommendation-result");

  function renderProducts(filter = "tumu") {
    if (!productGrid) return;
    const filtered = filter === "tumu"
      ? products
      : products.filter((item) => item.category === filter);

    productGrid.innerHTML = filtered
      .map((product) => `
        <div class="product-card">
          <div class="product-image-wrap">
            <img src="${product.image}" alt="${product.name}">
            <span class="product-badge">${product.material}</span>
          </div>
          <div class="product-info">
            <h3>${product.name}</h3>
            <p class="product-shape">${product.shape} Form</p>
            <div class="product-footer">
              <span class="product-price">${product.price}</span>
              <button class="btn-detail" type="button" data-id="${product.id}">İncele</button>
            </div>
          </div>
        </div>
      `)
      .join("");
  }

  function openModal(id) {
    const product = products.find((p) => p.id === id);
    if (!product || !modal) return;

    document.getElementById("modal-img").src = product.image;
    document.getElementById("modal-title").textContent = product.name;
    document.getElementById("modal-price").textContent = product.price;
    document.getElementById("modal-material").textContent = product.material;
    document.getElementById("modal-shape").textContent = product.shape;
    document.getElementById("modal-desc").textContent = product.description;

    const colorsContainer = document.getElementById("modal-colors");
    if (colorsContainer) {
      colorsContainer.innerHTML = product.colors
        .map((c) => `<span class="color-dot" style="background-color: ${c};"></span>`)
        .join("");
    }

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (productGrid) {
    productGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-detail");
      if (!btn) return;
      openModal(Number(btn.dataset.id));
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.dataset.filter || "tumu");
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  faceShapeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      faceShapeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const data = faceShapeRecommendations[btn.dataset.shape];
      if (!data || !recommendationResult) return;

      const tags = data.recommended.map((r) => `<span class="rec-tag">${r}</span>`).join("");
      recommendationResult.innerHTML = `
        <h4>${data.title}</h4>
        <p>${data.desc}</p>
        <div class="rec-tags">${tags}</div>
      `;
    });
  });

  renderProducts("tumu");
});
