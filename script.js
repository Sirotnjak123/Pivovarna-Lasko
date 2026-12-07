// Interaktivnost spletne strani Pivovarne Laško

document.addEventListener("DOMContentLoaded", function () {
  // 1. Filtriranje in iskanje v katalogu (katalog.html)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("iskanje-piv");
  const beerCards = document.querySelectorAll(".beer-card[data-kategorija]");
  const noResultsMsg = document.getElementById("ni-zadetkov");

  let activeCategory = "vsi";

  function applyFilter() {
    if (!beerCards.length) return;
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    beerCards.forEach(function (card) {
      const cat = card.getAttribute("data-kategorija");
      const text = card.textContent.toLowerCase();
      const matchesCat = activeCategory === "vsi" || cat === activeCategory;
      const matchesSearch = query === "" || text.includes(query);

      if (matchesCat && matchesSearch) {
        card.style.display = "flex";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (noResultsMsg) {
      noResultsMsg.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-filter");
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilter);
  }

  // 2. Obrazec za rezervacijo ogleda in kontakt (kontakt.html)
  const contactForm = document.getElementById("rezervacija-obrazec");
  const contactStatus = document.getElementById("rezervacija-status");

  if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const ime = document.getElementById("ime").value.trim();
      const vrsta = document.getElementById("vrsta-ogleda").value;
      const datum = document.getElementById("datum").value;

      contactStatus.textContent =
        "Hvala, " + ime + "! Vaše povpraševanje za (" + vrsta + ") dne " + datum + " je bilo uspešno zabeleženo.";
      contactStatus.style.display = "block";
      contactForm.reset();
    });
  }

  // 3. Prijava na e-novice v nogi strani
  const newsletterForm = document.querySelector(".newsletter-form");
  const newsletterStatus = document.getElementById("prijava-status");

  if (newsletterForm && newsletterStatus) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const emailField = newsletterForm.querySelector("input[type='email']");
      newsletterStatus.textContent =
        "Uspešna prijava na novice za naslov: " + emailField.value.trim();
      newsletterForm.reset();
    });
  }
});
