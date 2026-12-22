# Testni scenarij 2: Filtriranje in iskanje piv v katalogu

- **ID testa:** `TS-02`
- **Naslov:** Filtriranje izdelkov po vrsti in iskanje po imenu v katalogu
- **Avtor:** Jure Pintar (`@jurepintar2007`)

## Namen
Preveriti, ali uporabnik na podstrani kataloga (`katalog.html`) lahko filtrira piva po kategorijah (npr. *Temno*, *Vsi izdelki*) ter ali iskalno polje v realnem času prikaže samo ustrezne kartice izdelkov.

## Predpogoji
- Spletna aplikacija je odprta v brskalniku na začetni strani (`index.html` ali prek GitHub Pages).
- Omogočen je JavaScript v brskalniku.
- Testni iskalni niz: `dark`.

## Koraki za izvedbo testa
1. V zgornji navigacijski vrstici kliknite na gumb **2. Katalog**, da odprete stran `katalog.html`.
2. V zgornji vrstici *Filtriraj po vrsti* kliknite gumb **Temno** in preverite prikazane kartice izdelkov.
3. Kliknite gumb **Vsi izdelki**, da ponastavite filter in znova prikažete vseh 6 piv.
4. Kliknite v iskalno polje poleg oznake **Išči:** in vtipkajte besedo `dark`.

## Pričakovani rezultat
- Po 1. koraku se odpre stran `katalog.html` z vsemi 6 karticami izdelkov.
- Po 2. koraku gumb **Temno** postane aktiven (temno zelen), na strani pa ostane vidna izključno kartica **Laško Dark**.
- Po 3. koraku se ponovno prikaže vseh 6 izdelkov (*Laško Zlatorog*, *Laško Club*, *Laško Dark*, *Laško Nefiltrirano*, *Laško Radler Grenivka*, *Laško 0,0 %*).
- Po 4. koraku se seznam sproti zoži in prikaže samo kartico **Laško Dark**.
