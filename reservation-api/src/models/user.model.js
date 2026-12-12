// Créer un tableau vide qui contiendra tous les utilisateurs inscrits.
const users = [];

// Fonction qui recherche un utilisateur à partir de son email.
export function findUserByEmail(email) {

  // find() parcourt le tableau users.
  // On cherche l'utilisateur dont l'adresse email correspond à celle reçue.
  return users.find(user => user.email === email);
}

// Fonction qui permet de créer un nouvel utilisateur.
export function createUser(email, password) {

  // Créer un objet représentant le nouvel utilisateur.
  // id : identifiant unique généré automatiquement.
  // email : adresse email de l'utilisateur.
  // password : mot de passe de l'utilisateur.
  const user = { id: crypto.randomUUID(), email, password };

  // Ajouter le nouvel utilisateur dans le tableau users.
  // push() ajoute un élément à la fin du tableau.
  users.push(user);
  // Retourner l'objet utilisateur créé.
  return user;
}