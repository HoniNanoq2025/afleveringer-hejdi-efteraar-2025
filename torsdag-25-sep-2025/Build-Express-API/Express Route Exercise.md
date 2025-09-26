# Øvelse: Express-ruter med produkter 🌐

I denne opgave skal du bygge videre på din eksisterende Express-server og øve dig i at lave forskellige **GET og POST ruter** samt en simpel tekst-rute.

---

## Trin 1: Test eksisterende server
1. Start din server med:
```bash
node server.js
```
2. Åbn browseren eller Postman og tjek:
   - `GET /products` → skal returnere listen af produkter
   - `POST /products` → prøv at tilføje et nyt produkt (brug JSON i body)

---

## Trin 2: Lav nye ruter

### Opgave 1: Forside-route
- Lav en route `/` som sender en tekstbesked:
```
Velkommen til produkt-API'en!
```
- Test i browseren: `http://localhost:3000/`

### Opgave 2: Hent produkt efter ID
- Lav en route `/products/:id` (GET), der returnerer ét produkt baseret på id.
- Hvis produktet ikke findes, returner en fejlbesked.
- Eksempel: `/products/2` → returnerer `{ id: 2, navn: 'Product B', pris: 200 }`

### Opgave 3: Tilføj flere produkter på én gang *(ekstra)*
- Lav en POST-route `/products/bulk`.
- Tag imod et array af produkter i body og tilføj dem til `products`.
- Returner listen af de nye produkter.

---

## Trin 3: Test dine nye ruter
- Åbn browseren for GET-ruter:
  - `/`
  - `/products/:id` med forskellige ID’er
- Brug Postman eller et lignende værktøj til POST-ruter:
  - `/products/bulk` med JSON-body

---

## Tips
- Husk at bruge **`req.params`** til at hente `id` fra URL.
- Brug **`res.send()`** til tekst og **`res.json()`** til JSON-data.
- Test dine ruter løbende.

---

## Bonusopgaver
- Tilføj en DELETE-route `/products/:id` for at slette produkter.
- Tilføj en PATCH-route `/products/:id` for at opdatere pris eller navn på et produkt.

