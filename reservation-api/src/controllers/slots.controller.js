// Importer les fonctions nécessaires depuis le modèle slot.model.js
// getAllSlots : récupérer tous les créneaux.
// findSlotById : rechercher un créneau par son identifiant.
// reserveSlot : effectuer une réservation
import { getAllSlots, findSlotById, reserveSlot } from "../models/slot.model.js";

// Fonction qui permet de récupérer et d'afficher la liste des créneaux.
export function listSlots(req, res) {

  // Appeler getAllSlots() pour récupérer tous les créneaux enregistrés.
  // map() permet de parcourir chaque créneau et de créer
  // un nouvel objet contenant uniquement les informations souhaitées.
  const result = getAllSlots().map(slot => ({
    // Récupérer l'identifiant du créneau
    id: slot.id,
    // Récupérer l'heure de début du créneau
    debut: slot.debut,
    // Récupérer l'heure de fin du créneau
    fin: slot.fin,

    // vérifier si le créneau est disponible.
    // reservedBy contient l'identifiant de la personne qui a réservé.
    // Si reservedBy == null, personne n'a encore réservé le créneau.
    // On retourne donc True (disponible).
    // Sinon, on retourne False (déjà réservé).
    disponible: slot.reservedBy === null
  }));

  // Retourner une réponse HTTP 200 (OK)
  // avec la liste des créneaux au format JSON.
  return res.status(200).json(result);
}

// Fonction qui permet à un utilisateur de réserver un créneau.
export function reserve(req, res) {
  // Récupérer l'identifiant du créneau depuis les paramètres de l'URL.
  // req.params.id contient la valeur passée dans l'URL.
  // Number() transforme cette valeur en nombre.
  const id = Number(req.params.id);
  // Rechercher le créneau correspondant à cet identifiant.
  const slot = findSlotById(id);

  // Vérifier si le créneau existe.
  // Si slot est null ou undefined, le créneau est introuvable.
  if (!slot) {
    // Retourner une erreur HTTP 404 (Not Found).
    return res.status(404).json({ message: "Créneau introuvable" });
  }

  // Vérifier si le créneau a déjà été réservé.
  // reservedBy !== null signifie qu'un utilisateur possède déjà une réservation pour ce créneau.
  if (slot.reservedBy !== null) {

    // Retourner une erreur HTTP 409 (Conflict)
    // car le créneau est déjà réservé.
    return res.status(409).json({ message: "Créneau déjà réservé" });
  }

  // Si le créneau existe et qu'il est disponible.
  // effectuer la réservation.
  // reservedSlot() reçoit deux arguments : 
  // 1. slot : le créneau que l'on souhaite réserver.
  // 2. req.userId : l'identifiant de l'utilisateur connecté.
  // La fonction associe donc ce créneau à cet utilisateur.
  reserveSlot(slot, req.userId);

  // Retourner une réponse HTTP 201 (Created)
  // pour indiquer que la réservation a été effectuée avec succès.
  // On renvoie les informations du créneau réservé.
  return res.status(201).json({
    id: slot.id,
    debut: slot.debut,
    fin: slot.fin,
    // Le créneau vient d'être réservé : il n'est donc plus disponible.
    disponible: false
  });
}