// Créer une Map vide pour stocker les sessions des utilisateurs.
// Une Map fonctionne avec un système clé / valeur
// Clé = token de connexion
// Valeur = identifiant de l'utilisateur

const sessions = new Map();

// Fonction qui permet de créer une nouvelle session pour un utilisateur
// Elle reçoit en paramètre l'identifiant de cet utilisateur.
export function createSession(userId) {
  // Générer un identifiant unique pour la session 
  // crypto.randomUUID() génère un UUID (identifiant unique).
  // Ce token servira à reconnaitre l'utilisateur lors de ses prochaines requêtes.
  const token = crypto.randomUUID();

  // Enregistrer le token et l'identifiant de l'utilisateur dans la Map.
  // set() permet d'ajouter une paire clé / valeur.
  sessions.set(token, userId);

  // Retourner le token pour que le client puisse le récupérer et l'utiliser lors de ses prochaines requêtes
  return token;
}

// Fonction qui permet de retrouver l'identifiant d'un utilisateur à partir du token qu'il possède.
export function findUserIdByToken(token) {

  // get() recherche la valeur associée à la clé fournie.
  // Ici, on recherche l'utilisateur associé au token.
  // Si le token existe : retourne le userId.
  // Si le token n'existe pas : retourne undefined
  return sessions.get(token);
}