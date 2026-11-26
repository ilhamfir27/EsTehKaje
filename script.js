const products = {
  jasmine: {
    name: "Jasmine Tea",
    price: 4000,
    icon: "🌼"
  },
  blueberry: {
    name: "Blueberry Tea",
    price: 5000,
    icon: "🫐"
  },
  lychee: {
    name: "Lychee Tea",
    price: 5000,
    icon: "🍈"
  },
  peach: {
    name: "Peach Tea",
    price: 5000,
    icon: "🍑"
  }
};

const rupiah = value =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);


// MENAMPILKAN MENU
function renderMenu() {
  const menuGrid = document.getElementById("menuGrid");

  menuGrid.innerHTML = Object.entries(products).map(([id, product]) => `
    <article class="menu-card">

      <div class="menu-photo">
        <span aria-hidden="true">${product.icon}</span>
      </div>

      <div class="menu-info">
        <h3>${product.name}</h3>

        <p>
          Teh segar dengan cita rasa
          ${product.name.toLowerCase()}.
        </p>

        <div class="menu-bottom">
          <strong>${rupiah(product.price)}</strong>
        </div>
      </div>

    </article>
  `).join("");
}


// MENU NAVIGASI HP
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navMenu").classList.toggle("active");
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navMenu").classList.remove("active");
  });
});


// MENJALANKAN WEBSITE
renderMenu();