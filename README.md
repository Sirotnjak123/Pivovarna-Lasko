# Pivovarna Laško – Spletna aplikacija

Predstavitvena spletna aplikacija za podjetje **Pivovarna Laško**, izdelana v okviru skupinskega projekta pri predmetu **Komuniciranje in delo v skupinah (KIDS)** na FERI UM. Aplikacija združuje predstavitev zgodovine pivovarne, interaktivni katalog izdelkov ter spletni obrazec za rezervacijo vodenega ogleda.

🔗 **Objavljena spletna stran (GitHub Pages):** https://sirotnjak123.github.io/Pivovarna-Lasko/

---

## Navodila za namestitev in zagon

Aplikacija je statična (HTML5, CSS3, JavaScript) in ne potrebuje dodatnega spletnega strežnika ali podatkovne baze.

1. Klonirajte repozitorij na svoj računalnik:
   ```bash
   git clone https://github.com/Sirotnjak123/Pivovarna-Lasko.git
   ```
2. Premaknite se v mapo projekta:
   ```bash
   cd Pivovarna-Lasko
   ```
3. Odprite začetno stran `index.html` v poljubnem sodobnem spletnem brskalniku (z dvoklikom ali iz ukazne vrstice: `start index.html` na Windows, `open index.html` na macOS oziroma `xdg-open index.html` na Linuxu).

---

## Glavne funkcionalnosti

- **Začetna stran (`index.html`):** Predstavitev pivovarne od leta 1825, izbor treh priljubljenih piv, pregledni časovni trak zgodovine in prijava na e-novice v nogi strani.
- **Katalog piv (`katalog.html`):** Prikaz 6 izdelkov Pivovarne Laško s sprotnim filtriranjem po kategorijah (*Vsi izdelki*, *Svetlo*, *Temno*, *Radler*, *Brezalk.*) in iskanjem po imenu (`script.js`).
- **Kontakt in rezervacija ogleda (`kontakt.html`):** Obrazec za rezervacijo vodenega ogleda pivovarne s potrditvenim sporočilom ob oddaji, shematski zemljevid lokacije in kontaktni podatki.
- **Samodejna objava (CI/CD):** GitHub Action (`.github/workflows/deploy.yml`) ob vsaki spremembi na veji `main` samodejno objavi novo različico na GitHub Pages.

## Znane pomanjkljivosti

- Obrazca za rezervacijo ogleda in prijavo na e-novice delujeta le na strani odjemalca (v JavaScriptu); podatki se ne shranjujejo v podatkovno bazo in se ne pošiljajo na strežnik.
- Napredne funkcionalnosti spletne trgovine iz začetnega seznama (`FUNKCIONALNOSTI.md`), kot so uporabniški računi, prijava, košarica in administracija zaloge, v tej statični različici niso implementirane.
- Zemljevid na kontaktni strani je statična vektorska grafika (`.svg`) in ne interaktivni Google Zemljevid.

---

## Testiranje in ocena uporabnosti

- 📂 **Testni scenariji:** [testni-scenariji](./testni-scenariji)
- 📊 **Ocene uporabnosti z metodo KLM:** [klm](./klm)
- 📄 **Dokumentacija projekta (LaTeX & PDF):** [docs](./docs)

---

## Člani skupine

- **Vodja skupine:** Nikola Mršić (`@Sirotnjak123`)
- **Član:** Jure Pintar (`@jurepintar2007`)
- **Član:** Ožbej (`@ozbejk`)
