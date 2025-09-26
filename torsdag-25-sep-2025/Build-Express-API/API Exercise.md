# Opgave: Byg et simpelt Express API

## Mål
- Lære at opsætte en Express-server i Node.js.
- Forstå hvordan man laver GET- og POST-endpoints.

## Opgavebeskrivelse
1. Opret et Node.js-projekt og installer Express.
2. Opret en serverfil `server.js`.
3. Lav et array med nogle dummy-data (fx beskeder eller produkter).
4. Implementer følgende endpoints:
   - **GET /messages** → Returnerer alle beskeder som JSON.
   - **POST /messages** → Tilføjer en ny besked til arrayet. Body skal indeholde et `text`-felt.
5. Serveren skal køre på port 3000, og du skal kunne teste den med browser, Postman eller cURL.

## Ekstra
- Tilføj et DELETE-endpoint til at slette en besked.
- Tilføj filtrering eller søgning med query parameters.

