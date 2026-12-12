// Importer la fonction qui permet de retrouver l'identifiant d'un utilisateur à partir de son token de session.
import { findUserIdByToken } from "../models/session.model.js";

// Middleware qui vérifie si l'utilisateur est authentifié avant de lui permettre d'accéder à une route protégée.
// req : contient les informations de la requête.
// res : permet d'envoyer une réponse au client.
// next : permet de passer au middleware ou à la fonction suivante.
export function requireAuth(req, res, next) {

  // Récupérer l'en-tête Authorization envoyé par le client,
  // Cet en-tête contient normalement le token de connexion.
  const header = req.headers["authorization"];

  // Vérifier deux conditions : 
  // 1. L'en-tête Authorization est absent.
  // 2. L'en-tête ne commence pas par "Bearer"
  if (!header || !header.startsWith("Bearer ")) {
    // Retourner une erreur HTTP 401 (Unauthorized).
    // Cela signifie que l'utilisateur n'est pas authentifié.
    return res.status(401).json({ message: "Jeton manquant" });
  }

  // Extraire le token de l'en-tête Authorization. 
  // slice(7) supprime les 7 premiers caractères de la chaine
  const token = header.slice(7);
  // Rechercher l'identifiant de l'utilisateur associé à ce token.
  // Si le token existe et est valide, la fonction retourne son userId.
  // Sinon, elle retourne une valeur null
  const userId = findUserIdByToken(token);

  // Vérifier si un utilisateur a été retrouvé.
  // Si userId est null ou undefined, le token n'est pas valide.
  if (!userId) {
    // Retourner une erreur HTTP 401 (Unauthorized).
    return res.status(401).json({ message: "Jeton invalide" });
  }

  // Ajouter l'identifiant de l'utilisateur à l'objet req.
  // Cela permet aux fonctions suivantes d'accéder facilement à l'identifiant de l'utilisateur connecté avec req.userId
  req.userId = userId;
  // Appeler next() pour autoriser la pousuite de la requête.
  // Le middleware a terminé ses vérifiations. 
  // Express passe alors à la fonction ou au middleware suivant.
  next();
}