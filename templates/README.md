# Șabloane Formulare PDF Personalizate (Templates)

În acest folder poți adăuga fișierele PDF originale / tipizate oficiale pentru fiecare formular.

Dacă un fișier PDF există în acest folder (ex: `cerere-generala-primarie.pdf`), generatorul va folosi **direct acel PDF** și va completa automat câmpurile (AcroForm) cu datele introduse de operator.

Dacă nu există un fișier PDF în acest folder pentru un formular, sistemul folosește **automat generatorul intern A4 oficial** (curat, fără referințe sau link-uri web).

---

## 📁 Denumirea fișierelor PDF

Denumește fișierele PDF după `slug`-ul formularului sau `shortCode`:
1. `cerere-generala-primarie.pdf` (pentru Cerere generală către Primărie)
2. `cerere-certificat-fiscal.pdf` (pentru Cerere certificat fiscal)
3. `cerere-adeverinta-registru-agricol.pdf` (pentru Cerere adeverință Registru Agricol)
4. `petitie-sesizare.pdf` (pentru Petiție / Sesizare)
5. `solicitare-informatii-publice.pdf` (pentru Solicitare Legea 544/2001)

---

## 🏷️ Numele câmpurilor recunoscute automat (Placeholders)

Dacă folosești un editor PDF (ex: Adobe Acrobat, PDF-XChange, LibreOffice Draw, Form Builder online) pentru a crea câmpuri de text editabile în PDF-ul tău, folosește următoarele nume de câmpuri:

### Date Solicitant (Cetățean)
- `nume` : Numele de familie
- `prenume` : Prenumele
- `nume_complet` : Numele și prenumele combinate
- `cnp` : Codul Numeric Personal (13 cifre)
- `ci_seria` : Seria cărții de identitate
- `ci_numar` : Numărul cărții de identitate
- `judet` : Județul (ex: Teleorman)
- `localitate` : Localitatea (ex: Peretu)
- `adresa` : Adresa completă (stradă, nr.)
- `telefon` : Numărul de telefon
- `email` : Adresa de e-mail

### Date Specifice Solicitării
- `destinatar` : Către instituția / funcția (ex: Domnului Primar...)
- `obiect_solicitare` : Obiectul cererii
- `continut_cerere` : Textul cererii / descrierea
- `acte_anexate` : Documentele anexate
- `scop_solicitare` : Scopul pentru certificat fiscal
- `detalii_bunuri` : Mențiuni bunuri/proprietăți
- `scop_adeverinta` : Destinația adeverinței (APIA, etc.)
- `an_referinta` : Anul agricol (ex: 2026)
- `suprafata_sau_animale` : Terenuri / efective animale
- `obiect_petitie` : Subiectul petiției
- `locatie_problema` : Locația sesizată
- `continut_petitie` : Descrierea petiției
- `solicitare_raspuns` : Modalitatea de răspuns
- `informatii_solicitate` : Informațiile cerute pe Legea 544
- `format_comunicare` : Formatul de comunicare (electronic / hârtie)

### Câmpuri Sistem
- `data_curenta` / `data` : Data generării cererii (ex: 10.02.2026)
