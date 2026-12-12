// Importer Router depuis Express.
import { Router } from "express";

// Importer les fonctions du contrôleur des créneaux.
// listSlots : afficher les créneaux.
// reserve : réserver un créneau.
import { listSlots, reserve } from "../controllers/slots.controller.js";

// Importer le middleware qui vérifie l'authentification.
// Il permet de protéger les routes.
import { requireAuth } from "../middlewares/auth.middleware.js";

// Créer une instance de Router.
const router = Router();

// Appliquer le middleware requireAuth à toutes les routes définies dans ce routeur.

// Cela signifie que chaque requête doit posséder un token valide.
// Si le token est invalide, l'accès est refusé.
// Si le token est valide, next() permet de continuer.
router.use(requireAuth);

// Définir une route GET pour consulter tous les créneaux.
// La fonction listSlots sera exécutée après la vérification du token.
router.get("/", listSlots);

// Définir une route POST pour réserver un créneau.
// :id est un paramètre dynamique.
// Exemple : /slots/3/reservation
// Dans ce cas, req.params.id vaut "3".

// La fonction reserve sera exécutée après requireAuth.
router.post("/:id/reservation", reserve);

// Exporter le routeur.
export default router;