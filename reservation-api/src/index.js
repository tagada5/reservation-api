// Importer l'application Express configurée dans app.js.
import app from "./app.js";

// Définir le numéro du port sur lequel le serveur va écouter.
const PORT = 3000;

// Démarrer le serveur et attendre les requêtes sur le port 3000.
app.listen(PORT, () => {

  // Afficher un message dans le terminal lorsque le serveur démarre.
  // Les backticks permettent d'insérer une variable avec ${}.
  console.log(`Server running at http://localhost:${PORT}`);
});