# KLM ocena uporabnosti: Filtriranje in iskanje piv (`TS-02`)

- **Avtor:** Jure Pintar (`@jurepintar2007`)
- **Povezani testni scenarij:** [scenarij-2-katalog-filtriranje.md](../testni-scenariji/scenarij-2-katalog-filtriranje.md)
- **Uporabljene vrednosti operatorjev:** `K` = 0,28 s, `P` = 1,10 s, `BB` (klik) = 0,20 s, `H` = 0,40 s, `M` = 1,35 s, `R` = izmerjen odziv (0,20 s za nalaganje strani, 0,05 s za JS filtriranje).

## Tabela KLM analize

| Korak | Opis koraka | Operatorji | Izračun časa | Čas (s) |
| :---: | :--- | :--- | :--- | :---: |
| 1 | Klik na **2. Katalog** v navigacijski vrstici in nalaganje strani `katalog.html` | `M + P + BB + R` | 1,35 + 1,10 + 0,20 + 0,20 | **2,85 s** |
| 2 | Izbira in klik gumba **Temno** v vrstici za filtriranje | `M + P + BB + R` | 1,35 + 1,10 + 0,20 + 0,05 | **2,70 s** |
| 3 | Klik gumba **Vsi izdelki** za ponastavitev filtra | `M + P + BB + R` | 1,35 + 1,10 + 0,20 + 0,05 | **2,70 s** |
| 4 | Klik v iskalno polje **Išči:**, premik roke na tipkovnico in vnos `dark` (4 znaki) | `P + BB + H + M + 4K + R` | 1,10 + 0,20 + 0,40 + 1,35 + 4 × 0,28 + 0,05 | **4,22 s** |

## Skupni predvideni čas
**Skupni čas izvedbe scenarija `TS-02`:** **12,47 s**

## Komentar in predlog izboljšave
- **Kateri del vzame največ časa:** Največ časa vzame **4. korak (4,22 s – 34 % celotnega časa)** zaradi preklopa roke med miško in tipkovnico (`H`), miselne priprave in tipkanja iskalnega niza.
- **Predlog izboljšave:** Ob odprtju strani `katalog.html` bi lahko iskalno polje samodejno dobilo fokus (`autofocus`) ali podprlo bližnjico (npr. tipko `/`), hkrati pa bi pri vpisu v iskalnik lahko samodejno ponastavili aktivno kategorijo na *Vsi izdelki*, da uporabniku ne bi bilo treba najprej ročno klikniti 3. koraka (prihranek 2,70 s).
