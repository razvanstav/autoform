# Ghișeul AUR – ghiseulaur.ro (MVP Peretu)

Aplicație web completă și funcțională construită pentru **Ghișeul AUR Peretu**, oferind asistență administrativă gratuită pentru cetățeni și un ghișeu digital securizat pentru operator.

---

## 🏛️ Arhitectură și Structură

Platforma are două componente complet distincte:

### 1. Zona Publică (Pentru Cetățeni)
- **Zero birocrație**: Cetățeanul **NU** își creează cont și **NU** are de completat formulare online de acasă.
- **Ghiduri administrative pas cu pas**:
  1. *Dosar APIA – teren proprietate*
  2. *Dosar APIA – teren luat în arendă*
  3. *Certificat fiscal de la Primărie*
  4. *Adeverință din Registrul Agricol*
  5. *Extras / problemă de Carte Funciară*
- **Checklist interactiv**: Posibilitate de bifare a actelor pregătite și tipărire listă.
- **Contor live**: Afișează numărul de cetățeni ajutați și formulare generate.

### 2. Ghișeul Digital (Doar pentru Operatorul din sediu)
- **Autentificare securizată** (`/operator/login`): Rute protejate automat prin middleware.
- **Panou de lucru rapid**: Acces la 5 formulare administrative standardizate.
- **Buton rapid**: `+ CETĂȚEAN AJUTAT` (incrementează contorul de asistență fizică).
- **Flux complet**: Completare date → Verificare preview → Generare document PDF A4 oficial → Print / Download.
- **GDPR by Design**: Datele personale (CNP, serie CI etc.) sunt procesate exclusiv în memorie pentru asamblarea PDF-ului și nu sunt salvate în baza de date.

---

## 🔑 Credențiale Operator (Demo MVP)

- **URL Autentificare**: `http://localhost:3000/operator/login`
- **Utilizator**: `admin`
- **Parolă**: `GhiseuAUR!2026#Peretu`

*(Configurate în `.env.local` și procesate exclusiv server-side).*

---

## 🚀 Rulare și Dezvoltare Locală

### 1. Instalare dependințe
```bash
npm install
```

### 2. Rulare în modul de dezvoltare
```bash
npm run dev
```

### 3. Verificare TypeScript și Linting
```bash
npm run typecheck
npm run lint
```

### 4. Build de Producție
```bash
npm run build
npm run start
```

---

## 🗄️ Bază de Date & Producție (PostgreSQL)

- **Mod Local / Zero-Config**: Aplicația rulează direct cu persistență automată a statisticilor agregate în `data/stats.json`.
- **Mod Producție PostgreSQL**: Setați variabila de mediu `DATABASE_URL` în `.env.local` sau în panoul de hosting:
  ```env
  DATABASE_URL="postgresql://user:password@host:5432/ghiseul_aur"
  ```

---

## 📄 Formulare Implementate pentru Operator

1. **CG-01**: Cerere generală către Primărie
2. **CF-02**: Cerere certificat de atestare fiscală
3. **RA-03**: Cerere adeverință Registru Agricol
4. **PET-04**: Petiție / Sesizare cetățenească (O.G. 27/2002)
5. **L544-05**: Solicitare informații de interes public (Legea 544/2001)

Fiecare formular generează un fișier PDF în format oficial A4 cu antet, secțiuni clare, clauză de răspundere și zonă de semnare.
