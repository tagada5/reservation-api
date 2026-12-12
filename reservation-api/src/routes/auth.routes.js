// Importer Router depuis Express.
// Router permet de créer un ensemble de routes indépendantes.
import { Router } from "express";

// Importer les fonctions register et login depuis le contrôleur.
// register : gérer l'inscription.
// login : gérer la connexion.
import { register, login } from "../controllers/auth.controller.js";

// Créer une instance de Router.
const router = Router();

// Définir une route POST pour l'inscription.
// Lorsque le client envoie une requête POST vers /register,
// Express exécute la fonction register.
router.post("/register", register);

// Définir une route POST pour la connexion.
// Lorsque le client envoie une requête POST vers /login,
// Express exécute la fonction login.
router.post("/login", login);

// Exporter le routeur pour pouvoir l'utiliser dans app.js.
export default router;