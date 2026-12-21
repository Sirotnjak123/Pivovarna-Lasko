# KLM ocena uporabnosti: Prijava na e-novice (`TS-01`)

- **Avtor:** Nikola Mršić (`@Sirotnjak123`)
- **Povezani testni scenarij:** [scenarij-1-navigacija-novice.md](../testni-scenariji/scenarij-1-navigacija-novice.md)
- **Uporabljene vrednosti operatorjev:** `K` = 0,28 s, `P` = 1,10 s, `BB` (klik) = 0,20 s, `H` = 0,40 s, `M` = 1,35 s, `R` = izmerjen odziv brskalnika (0,05 s).

## Tabela KLM analize

| Korak | Opis koraka | Operatorji | Izračun časa | Čas (s) |
| :---: | :--- | :--- | :--- | :---: |
| 1 | Miselna priprava, premik miške na polje za e-pošto v nogi strani in klik | `M + P + BB` | 1,35 + 1,10 + 0,20 | **2,65 s** |
| 2 | Premik roke na tipkovnico in vnos e-poštnega naslova `test@lasko.si` (13 znakov) | `H + M + 13K` | 0,40 + 1,35 + 13 × 0,28 | **5,39 s** |
| 3 | Premik roke nazaj na miško, premik na gumb **Prijava** in klik | `H + P + BB` | 0,40 + 1,10 + 0,20 | **1,70 s** |
| 4 | Odziv sistema (izpis potrditvenega sporočila pod obrazcem) | `R` | 0,05 | **0,05 s** |

## Skupni predvideni čas
**Skupni čas izvedbe scenarija `TS-01`:** **9,79 s**

## Komentar in predlog izboljšave
- **Kateri del vzame največ časa:** Največ časa vzame **2. korak (5,39 s – 55 % celotnega časa)**, saj mora uporabnik prestaviti roko z miške na tipkovnico in ročno natipkati celoten e-poštni naslov. Dodatno izgubo časa predstavlja tudi vračanje roke na miško v 3. koraku za klik na gumb *Prijava*.
- **Predlog izboljšave:** Vnosnemu polju za e-pošto lahko dodamo atribut `autocomplete="email"` za samodejno izpolnjevanje iz brskalnika ter jasno nakažemo možnost potrditve s tipko `Enter` (s čimer se odpravita operatorja `H` in `P` v 3. koraku, čas pa se skrajša za 1,5 s).
