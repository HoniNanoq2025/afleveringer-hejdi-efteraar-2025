# Express Øvelser for Elever

Her er nogle simple og lærerige øvelser, som eleverne kan lege med for at forstå Express.js, routes, JSON, POST/GET, query params og state.

---

## Øvelse 1: Guestbook (GET/POST)

**Formål:** Eleverne lærer at hente og tilføje data.

```js
let messages = [];

// GET: hent alle beskeder
app.get("/guestbook", (req, res) => {
  res.json(messages);
});

// POST: tilføj en besked
app.post("/guestbook", (req, res) => {
  const { name, message } = req.body;
  if (!name || !message) {
    return res.status(400).json({ error: "Navn og besked kræves" });
  }
  messages.push({ name, message });
  res.status(201).json({ success: true });
});
```

**Test:** Postman eller frontend-form. Hent med GET og tilføj med POST.

---

## Øvelse 2: Query Param Hilsen

**Formål:** Eleverne lærer at arbejde med query params.

```js
// GET: hils en person
app.get("/greet", (req, res) => {
  const name = req.query.name || "Gæst";
  res.send(`Hej, ${name}!`);
});
```

**Test:** `http://localhost:3000/greet?name=Anna` → “Hej, Anna!”

---

## Øvelse 3: Route Param Produkt

**Formål:** Eleverne lærer at arbejde med route params.

```js
// Dummy data
let products = [
  { id: 1, navn: "Product A", pris: 100 },
  { id: 2, navn: "Product B", pris: 200 },
];

// GET: hent et produkt baseret på ID
app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ error: "Produkt ikke fundet" });
  res.json(product);
});
```

**Test:** `http://localhost:3000/products/1`

---

## Øvelse 4: Counter

**Formål:** Eleverne lærer state i serveren.

```js
let count = 0;

app.get("/counter", (req, res) => {
  count++;
  res.json({ count });
});
```

**Test:** Refresh i browseren → tælleren stiger.

---

## Øvelse 5: Filtrer produkter med query param

**Formål:** Eleverne lærer at filtrere data baseret på query params.

```js
// GET: filtrer produkter under en given pris
app.get("/products/filter", (req, res) => {
  const maxPrice = parseInt(req.query.maxPrice) || 1000;
  const filtered = products.filter(p => p.pris <= maxPrice);
  res.json(filtered);
});
```

**Test:** `http://localhost:3000/products/filter?maxPrice=150` → viser produkter ≤ 150 kr.

---

## Øvelse 6: Simpel API for elever

**Formål:** Eleverne lærer at returnere JSON-data.

```js
app.get("/api/data", (req, res) => {
  res.json({ name: "Elev", age: 15 });
});
```

**Test:** `http://localhost:3000/api/data`

---

### Tips til eleverne

* Brug Postman eller fetch i frontend til at teste GET/POST.
* Prøv at kombinere flere øvelser, f.eks. guestbook med query params.
* Brug CORS-middleware hvis frontend og backend kører på forskellige porte.
