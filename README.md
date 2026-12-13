# Päivän pähkäilyt 2.0

## Projektin kuvaus

Päivän pähkäilyt on Reactilla ja TypeScriptillä toteutettu
pelisovellus, joka sisältää erilaisia pieniä aivopähkinöitä.

Sovellus on jatkokehitetty Sovellusohjelmointi 1
-opintojaksolla toteutetusta harjoitustyöstä.

Sovellusohjelmointi 2 -opintojaksolla sovellukseen
lisättiin palvelinsovellus, tietokanta, REST API,
tietovisatulosten tallentaminen ja pelihistoria.

## Toiminnallisuudet

- Sanapyramidi
- Tietovisa
- Logiikkapeli
- Sananetsintä
- Tietovisakysymysten hakeminen tietokannasta
- Tietovisatulosten tallentaminen nimimerkillä
- Pelihistoria
- Pelitulosten suodattaminen nimimerkillä
- Pelitulosten tilastointi

## Käytetyt teknologiat

### Frontend

- React
- TypeScript
- Material UI
- React Router
- Vite

### Backend

- Node.js
- Express
- TypeScript
- Prisma ORM
- MariaDB
- XAMPP

### Kehitystyökalut

- Visual Studio Code
- Git ja GitHub
- Postman
- phpMyAdmin

## Sovelluksen rakenne

- src/components: käyttöliittymän komponentit
- src/pages: sovelluksen sivut
- src/data: alkuperäiset pelitehtävät
- src/utils: aputoiminnot
- server/index.ts: Express-palvelinsovellus
- server/lib: tietokantayhteys
- server/prisma: tietomallit, migraatiot ja seed-tiedosto

## REST API

| Metodi | Osoite | Kuvaus |
|--------|--------|--------|
| GET | /api | Palvelimen toiminnan tarkistus |
| GET | /api/test | Tietokantayhteyden tarkistus |
| GET | /api/questions | Tietovisakysymysten hakeminen |
| POST | /api/results | Pelituloksen tallentaminen |
| GET | /api/results | Tallennettujen pelitulosten hakeminen |

### Esimerkki pelituloksen tallentamisesta

POST /api/results

```json
{
    "playerName": "Testipelaaja",
    "score": 8,
    "maxScore": 10
}
```

Onnistuneesta tallennuksesta palautetaan HTTP 201.
Virheellisistä pelituloksen tiedoista palautetaan HTTP 400.

## Tietokanta

Sovelluksessa käytetään MariaDB-tietokantaa ja Prisma ORM:ää.

Tietokanta sisältää kaksi tietomallia:

### QuizQuestion

- id
- question
- options
- correctAnswer

### GameResult

- id
- playerName
- score
- maxScore
- playedAt

## Sovelluksen asentaminen ja käynnistäminen

### 1. Kloonaa repositorio

```bash
git clone https://github.com/gelki-xamk/soveltava_harjoitustyo_2.git
cd soveltava_harjoitustyo_2
```

### 2. Asenna frontendin riippuvuudet

```bash
npm install
```

### 3. Asenna backendin riippuvuudet

```bash
cd server
npm install
```

### 4. Valmistele tietokanta

Käynnistä XAMPP ja MySQL.

Luo phpMyAdminissa tietokanta:

paivan_pahkailyt

Luo server-kansioon .env-tiedosto
.env.example-tiedoston mallin mukaisesti.

```env
DATABASE_URL="mysql://root@localhost:3306/paivan_pahkailyt"
```

Suorita Prisma-komennot server-kansiossa:

```bash
npx prisma migrate deploy --config prisma7.config.ts
npx prisma generate --config prisma7.config.ts
npx prisma db seed --config prisma7.config.ts
```

### 5. Käynnistä backend

Suorita server-kansiossa:

```bash
npm run dev
```

Palvelin toimii osoitteessa:

http://localhost:3102

### 6. Käynnistä frontend

Avaa toinen terminaali projektin pääkansioon.

```bash
npm run dev
```

Sovellus toimii osoitteessa:

http://localhost:5173

## Testaus

REST API:n toimintaa on testattu Postmanilla.
Tietojen tallentuminen on tarkistettu phpMyAdminissa.

Käyttöliittymän toiminnallisuuksia on testattu selaimessa.

## Projektinhallinta

Projektin tekniset vaatimukset on jaettu kuuteen
GitHub-issueen. Kehitystyön eteneminen on dokumentoitu
GitHubin issueiden ja commit-historian avulla.

## Tekoälyn hyödyntäminen

ChatGPT:tä on hyödynnetty projektin suunnittelussa,
ohjelmoinnissa ja virheiden selvittämisessä.

Tekoälyn avulla toteutetut koodiosuudet on merkitty
lähdekoodin kommentteihin ja commit-viesteihin.