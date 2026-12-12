// Créer un tableau contenant les différents créneaux horaires.
// Chaque créneau est représenté par un objet.
const slots = [
  // id : identifiant unique du créneau
  // début : heure de début.
  // fin : heure de fin.
  // reservedBy : identifiant de l'utilisateur qui a réservé.
  // null signifie que personne n'a encore réservé.
  { id: 1, debut: "09:00", fin: "10:00", reservedBy: null },
  { id: 2, debut: "10:00", fin: "11:00", reservedBy: null },
  { id: 3, debut: "11:00", fin: "12:00", reservedBy: null },
  { id: 4, debut: "14:00", fin: "15:00", reservedBy: null },
  { id: 5, debut: "15:00", fin: "16:00", reservedBy: null }
];

// Fonction qui permet de récupérer tous les créneaux
export function getAllSlots() {
  // Retourner le tableau complet des créneaux
  return slots;
}

// Fonction qui permet de rechercher un créneau par son identifiant
export function findSlotById(id) {
  // find() parcourt le tableau et retourne le premier élément qui respecte la condition indiquée.
  // Ici, on cherche le créneau dont l'identifiant correspond à id.
  // === signifie que les deux valeurs doivent être égales et avoir le même type.
  // Si le créneau existe : retourne son objet. Sinon : retourne undefined.
  return slots.find(slot => slot.id === id);
}

// Fonction qui permet de réserver un créneau pour un utilisateur.
export function reserveSlot(slot, userId) {
  // Modifier la propriété reservedBy du créneau.
  // On associe le créneau à l'identifiant de l'utilisateur.
  // Avant réservation : reservedBy = null.
  // Après réservation : reservedBy = userId.
  slot.reservedBy = userId;

  // Retourner le créneau après sa modification.
  return slot;
}