const express = require("express");
const cors = require("cors"); // importér CORS-modul for at undgå Cross-Origin fejl

const app = express();

app.use(express.json());

app.use(cors());

// ----- DATA -------

let messages = []; // tomt array
let postCount = 0;
let count = 0;
let products = [
  { id: 1, navn: "Produkt A", pris: 100 },
  { id: 2, navn: "Produkt B", pris: 200 },
  { id: 3, navn: "Produkt C", pris: 150 },
];

// ----- ROUTES -------

// FORSIDE
app.get("/", (req, res) => {
  res.send("Velkommen til Hejdi's messy API");
});

// GUEST BOOK
// GET endpoint: hent alle beskeder
app.get("/guestbook", (req, res) => {
  res.json(messages);
});

// POST endpoint: tilføj besked
app.post("/guestbook", (req, res) => {
  const { name, message } = req.body;
  if (!name || !message) {
    return res.status(400).json({ error: "Navn og besked kræves" });
  }
  messages.push({ name, message });
  postCount++;
  res.status(201).json({ success: true, postCount });
});

// GREET
//GET endpoint
app.get("/greet", (req, res) => {
  if (messages.length === 0) {
    return res.send("Hej Gæst!");
  }

  const lastMessage = messages[messages.length - 1]; // Tager sidste objekt i arrayet
  res.send(`Hej ${lastMessage.name}!`);
});

// COUNTER
app.get("/counter", (req, res) => {
  count++;
  res.json({ count });
});

// PRODUCTS
//GET endpoint
app.get("/products/filter", (req, res) => {
  const maxPrice = parseInt(req.query.maxPrice) || 1000;
  const filtered = products.filter((p) => p.pris <= maxPrice);
  res.json(filtered);
});

//GET endpoint
app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id); // Konverér id til tal
  const product = products.find((p) => p.id === id); // Find produkt med ønsket id
  if (!product) return res.status(404).json({ error: "Produkt findes ikke" }); // Hvis produkt ikke findes, returnér 404-fejlbesked
  res.json(product); // Sender JSON renspons med det specifikke produkt
});

//GET endpoint
app.get("/products", (req, res) => {
  res.json(products); //Sender JSON respons med produktlisten
});

//POST endpoint
app.post("/products", (req, res) => {
  const newProduct = req.body; // Hent data fra request body
  if (!newProduct.navn || !newProduct.pris) {
    // Tjek for gyldige data; hvis noget mangler giver det 400-fejl
    return res.status(400).json({ error: "Navn og pris kræves" });
  }
  newProduct.id = products.length + 1; // Tildel nyt id
  products.push(newProduct); // Tilføj produkt til listen
  res.status(201).json(newProduct); // Send JSON response med det nye produkt
});

// API
//GET endpoint
app.get("/api/data", (req, res) => {
  res.json({ studentName: "Elev", age: 15 });
});

// PORT
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveren kører på http://localhost:${PORT}`);
});
