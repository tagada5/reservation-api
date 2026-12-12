// Importer Express.
// Express permet de créer un serveur web et de gérer les requêtes HTTP.
import express from "express";

// Importer les routes liées à l'authentification.
import authRoutes from "./routes/auth.routes.js";

// Importer les routes liées aux créneaux.
import slotsRoutes from "./routes/slots.routes.js";

// Créer une application Express.
// app représente notre application serveur.
const app = express();

// Ajouter un middleware qui permet à Express de comprendre les données envoyées au format JSON dans le corps des requêtes.
// Exemple :
// {
//   "email": "test@gmail.com",
//   "password": "123456"
// }
// Grâce à express.json(), on peut récupérer ces données avec req.body.
app.use(express.json());

// Associer les routes d'authentification au chemin /auth.
// Toutes les routes de authRoutes commenceront par /auth.
app.use("/auth", authRoutes);

// Associer les routes des créneaux au chemin /slots.
// Toutes les routes de slotsRoutes commenceront par /slots.
app.use("/slots", slotsRoutes);

// Exporter l'application pour pouvoir l'utiliser dans index.js.
export default app;