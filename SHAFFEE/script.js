function searchProducts() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const items = document.querySelectorAll(".listProduct .item");

  items.forEach(item => {
    const title = item.querySelector("h2").textContent.toLowerCase();
    item.style.display = title.includes(input) ? "flex" : "none";
  });
}

const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.navbar-menu');

    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });