// Importer la fonction qui permet de rechercher l'utilisateur
// a partir de son adresse mail et celle qui permet de créer un utilisateur.
import { findUserByEmail, createUser } from "../models/user.model.js";

// Importer la fonction qui permet de créer une session utilisateur.
import { createSession } from "../models/session.model.js";

// Fonction qui gère l'inscription d'un nouvel utilisateur.
export function register(req, res) {

  // Recupérer l'email et le mot de passe envoyés par le client
  // dans le corps de la requête HTTP (req.body)
  const { email, password } = req.body;

  // Vérifier que les deux champs sont renseignés.
  // Si l'un des deux est absent, retourner une erreur HTTP 400.
  if (!email || !password) {
    return res.status(400).json({ message: "Email et mot de passe obligatoires" });
  }

  // Vérifier que l'email et le mot de passe sont bien des chaines de caracteres.
  // typeof permet de connaitre le type d'une variable.
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Email et mot de passe doivent être du texte" });
  }

  // Vérifier que l'adresse mail contient le caractère @
  // Si ce n'est pas le cas, l'adresse mail est considérée comme invalide.
  if (!email.includes("@")) {
    return res.status(400).json({ message: "Email invalide" });
  }

  // Vérifier que le mot de passe contient au moins 4 caractères.
  // length permet de connaitre la longueur d'une chaine.
  if (password.length < 4) {
    return res.status(400).json({ message: "Mot de passe trop court (4 caractères minimum)" });
  }

  // Rechercher si un utilisateur possède déjà cette adresse email.
  // Si un utilisateur existe, empêcher la création d'un doublon.
  if (findUserByEmail(email)) {
    return res.status(409).json({ message: "Email déjà utilisé" });
  }

  // Si toutes les vérifications sont réussies, 
  // créer un nouvel utilisateur avec son email et son mot de passe.
  const user = createUser(email, password);
  // Retourner une réponse HTTP 201 (Created)
  // pour indiquer que l'utilisateur a été créée avec succès
  // on renvoie uniquement son identifiant et son email.
  return res.status(201).json({ id: user.id, email: user.email });
}

// Fonction qui gère la connexion d'un utilisateur
export function login(req, res) {
  // Récupérer l'email et le mot de passe envoyés par le client.
  const { email, password } = req.body;

  // Vérifier que les deux champs sont renseignés.
  // Si un champ est manquant, retourner une erreur 400.
  if (!email || !password) {
    return res.status(400).json({ message: "Email et mot de passe obligatoires" });
  }

  // Rechercher dans la base de données (ou le stockage utilisé)
  // l'utilisateur correspondant à l'adresse mail fournie.
  const user = findUserByEmail(email);

  // Vérifier deux conditions :
  // 1. L'utilisateur n'existe pas.
  // 2. Le mot de passe fourni ne correspond pas à celui enregistré. 
  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Identifiants incorrects" });
  }

  // Si les identifiants sont corrects, 
  // créer une nouvelle session associée à l'identifiant de l'utilisateur.
  // Cette fonction génère un token permettant d'identifier la session.
  const token = createSession(user.id);

  // Retourner une réponse HTTP 200 (OK)
  // Accompagnée du token de connexion.
  // Le client pourra utiliser ce token pour les prochaines requêtes.
  return res.status(200).json({ token });
}