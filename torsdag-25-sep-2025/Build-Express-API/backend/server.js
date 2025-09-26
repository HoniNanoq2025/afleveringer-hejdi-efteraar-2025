const express = require("express");
const cors = require("cors"); // importér CORS-modul for at undgå Cross-Origin fejl

const app = express();

app.use(express.json());

app.use(cors());

let movies = [
  {
    id: 1,
    title: "Harry Potter and the Deathly Hallows: Part 2",
    startYear: 2011,
    character: "Professor Minerva McGonagall",
  },
  { id: 2, title: "Hook", startYear: 1991, character: "Granny Wendy" },
];

//GET endpoint: Forside-router
app.get("/", (req, res) => {
  res.send("Velkommen til produkt-API-en!");
});

//GET endpoint: henter en film baseret på id
app.get("/movies/:id", (req, res) => {
  const movieId = parseInt(req.params.id); // Konvertér id til tal
  const movie = movies.find((m) => m.id === movieId); // Find filmen med det ønskede id

  // Hvis filmen ikke findes, returnér fejlbesked
  if (!movie) {
    return res.status(404).json({ error: "Film ikke fundet" });
  }

  res.json(movie); // Returnér filmen som JSON
});

//GET endpoint: henter alle film
app.get("/movies", (req, res) => {
  let results = movies; // Starter med alle film som standard resultat

  //Tjekker om der er søgt efter en specifik titel
  if (req.query.title) {
    results = results.filter((m) =>
      // Filtrerer film baseret på title (case-sensitiv søgning)
      m.title.toLowerCase().includes(req.query.title.toLowerCase())
    );
  }

  // Tjekker om der er søgt efter et specifikt år
  if (req.query.year) {
    // Konverterer år-parameter fra string til nummer
    const year = parseInt(req.query.year, 10); // 10 = parse som decimal tal
    results = results.filter((m) => m.startYear === year); // Filtrer film baseret på startYear
  }
  res.json(results); // Sender JSON respons med filmlisten
});

// POST endpoint: tilføjer flere film på én gang
app.post("/movies/bulk", (req, res) => {
  const newMovies = req.body; // Hent array af film fra request body

  // Tjek om arrayet er tomt
  if (newMovies.length === 0) {
    return res.status(400).json({ error: "Array kan ikke være tomt" });
  }

  const addedMovies = []; // Array til at gemme de tilføjede film

  // Gennemgå hver film i arrayet
  for (const movieData of newMovies) {
    // Tjek om filmen har en title
    if (!movieData.title) {
      return res.status(400).json({
        error: "Alle film skal have en title",
        failedMovie: movieData,
      });
    }

    // Opret ny film med auto-genereret id
    const newMovie = {
      ...movieData, // Spread alle egenskaber fra movieData
      id: movies.length + 1, // Tildel nyt id baseret på nuværende længde
    };

    movies.push(newMovie); // Tilføj film til hovedlisten
    addedMovies.push(newMovie); // Tilføj til listen af tilføjede film
  }

  // Returnér de tilføjede film
  res.status(201).json({
    message: `${addedMovies.length} film tilføjet`,
    movies: addedMovies,
  });
});

// POST endpoint: tilføj en enkelt film
app.post("/movies", (req, res) => {
  const newMovie = req.body; // hent data fra request body
  if (!newMovie.title) {
    return res.status(400).json({ error: "Title required" });
  }
  newMovie.id = movies.length + 1; // Tildel nyt id
  movies.push(newMovie); //Tilføj film til listen
  res.status(201).json(newMovie);
});

// PATCH endpoint: opdaterer title eller year på en eksisterende film
app.patch("/movies/:id", (req, res) => {
  const movieId = parseInt(req.params.id); // Konvertér id til tal
  const movie = movies.find((m) => m.id === movieId); // Find filmen med det ønskede id

  //Hvis filmen ikke findes, returnér fejlbesked
  if (!movie) {
    return res.status(404).json({ error: "Film ikke fundet" });
  }

  const updates = req.body; // Hent opdateringer fra request body

  // Tjek om der er sendt nogle opdateringer
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ error: "Ingen opdateringer sendt" });
  }

  // Opdatér title hvis den er inkluderet
  if (updates.title !== undefined) {
    if (typeof updates.title !== "string" || updates.title.trim() === "") {
      return res
        .status(400)
        .json({ error: "Title skal være en gyldig tekststreng" });
    }
    movie.title = updates.title;
  }

  // Opdatér startYear hvis det er inkluderet
  if (updates.startYear !== undefined) {
    const year = parseInt(updates.startYear, 10);
    if (isNaN(year) || year < 1920 || year > new Date().getFullYear() + 10) {
      return res
        .status(400)
        .json({ error: "startYear skal være et gyldigt årstal" });
    }
    movie.startYear = year;
  }

  // Opdatér character hvis den er inkluderet
  if (updates.character !== undefined) {
    if (
      typeof updates.character !== "string" ||
      updates.character.trim() === ""
    ) {
      return res
        .status(400)
        .json({ error: "Character skal være en gyldig tekststreng" });
    }
    movie.character = updates.character;
  }

  // Returnér den opdaterede film
  res.json({ message: "Film opdateret", movie: movie });
});

// DELETE endpoint: slet en film fra listen
app.delete("/movies/:id", (req, res) => {
  const movieId = parseInt(req.params.id); // Konverter id til tal
  const movieIndex = movies.findIndex((movie) => movie.id === movieId);
  // eksempel: hvis movieId = 2, så returnerer findIndex() tallet 1
  // Fordi filmen med id 2 er på position 1 i arrayet

  // Hvis findIndex() returnerer -1, så er der ingen film i arrayet, der har det ønskede id
  if (movieIndex === -1) {
    return res.status(404).json({ error: "Film ikke fundet" });
  }

  const deletedMovie = movies.splice(movieIndex, 1)[0]; // Fjern filmen fra listen
  res.json({ message: "Filmen slettet", movie: deletedMovie });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveren kører på http://localhost:${PORT}`);
});
