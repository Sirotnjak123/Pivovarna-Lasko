# Testni scenarij 1: Pregled domače strani in prijava na e-novice

- **ID testa:** `TS-01`
- **Naslov:** Prijava na e-novice v nogi domače strani
- **Avtor:** Nikola Mršić (`@Sirotnjak123`)

## Namen
Preveriti, ali se začetna stran (`index.html`) pravilno prikaže ter ali obrazec za prijavo na e-novice v nogi strani sprejme veljaven e-poštni naslov, izpiše potrditveno sporočilo in počisti vnosno polje.

## Predpogoji
- Spletna aplikacija je odprta v brskalniku na začetni strani (`index.html` lokalno ali na `https://sirotnjak123.github.io/Pivovarna-Lasko/`).
- Omogočen je JavaScript v brskalniku.
- Testni podatek za e-poštni naslov: `test@lasko.si`.

## Koraki za izvedbo testa
1. Odprite začetno stran spletne aplikacije (`index.html`) in se pomaknite na dno strani do noge (`footer`), kjer se nahaja obrazec **Prijava na novice**.
2. Kliknite v vnosno polje z oznako `vas.naslov@primer.si` in vpišite testni e-poštni naslov `test@lasko.si`.
3. Kliknite rumeni gumb **Prijava** desno od vnosnega polja.
4. Opazujte besedilo, ki se izpiše neposredno pod obrazcem za prijavo na novice.

## Pričakovani rezultat
- Stran se ne ponovno naloži (deluje JavaScript dogodek `submit`).
- Pod obrazcem v nogi se izpiše potrditveno sporočilo: `Uspešna prijava na novice za naslov: test@lasko.si`.
- Vnosno polje za e-pošto se po kliku samodejno izprazni.
