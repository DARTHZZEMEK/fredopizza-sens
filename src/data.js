// Démonstration non officielle. Prix indicatifs, à confirmer avec l'établissement.
export const BUSINESS = {
  "slug": "fredopizza-sens",
  "storageKey": "fredopizza-sens_cart_v1",
  "name": "Fredopizza",
  "shortName": "Fredopizza",
  "neighborhood": "Sens, France",
  "tagline": "Pizzas à emporter dans les villages autour de Sens, du lundi au vendredi.",
  "heroImage": "/images/hero-loja.webp",
  "heroAlt": "Fredopizza",
  "address": "Sens",
  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Fredopizza%20Sens",
  "hoursText": "Horaires à confirmer",
  "openLabel": "Démo",
  "closedLabel": "Démo",
  "ratingLabel": "Voir sur Google Maps",
  "whatsapp": "5511977044976",
  "orderTypes": [
    {
      "id": "retirada",
      "label": "À emporter"
    }
  ],
  "payments": [
    "Carte bancaire",
    "Espèces"
  ],
  "paymentSummary": "Carte bancaire et espèces (à confirmer)",
  "highlights": [
    "Pizzas façonnées à la main",
    "Commandez sur WhatsApp",
    "CB dès 5 € et espèces"
  ],
  "upgradeOffer": null,
  "primaryCta": {
    "categoryId": "tomate",
    "label": "Base tomate"
  },
  "secondaryCta": {
    "categoryId": "creme",
    "label": "Base crème"
  },
  "searchPlaceholder": "Chercher dans la carte...",
  "footerSubtext": "Proposition de carte en ligne, pas encore activée.",
  "tutorialSteps": [
    {
      "id": "0",
      "iconName": "smartphone",
      "badge": "1 · Un seul lien",
      "title": "La carte s’ouvre sur le téléphone",
      "desc": "Aucune application : le client ouvre le lien ou scanne le QR code et voit photos et prix.",
      "tip": "Fonctionne depuis Google Maps, Instagram et WhatsApp."
    },
    {
      "id": "1",
      "iconName": "trending",
      "badge": "2 · Suggestions",
      "title": "Une boisson proposée avant l’envoi",
      "desc": "En relisant sa commande, le client ajoute une boisson d’un geste.",
      "tip": "Moins d’allers-retours."
    },
    {
      "id": "2",
      "iconName": "message",
      "badge": "3 · Commande sur WhatsApp",
      "title": "Tout arrive bien organisé",
      "desc": "Articles, quantités, retrait et paiement dans un seul message."
    },
    {
      "id": "3",
      "iconName": "zap",
      "badge": "4 · Sans commission",
      "title": "Les commandes sont à vous",
      "desc": "Fredopizza reçoit les commandes en direct, sans commission.",
      "tip": "Essayez de composer une commande."
    }
  ]
}

export const CATEGORIES = [
  {
    "id": "tomate",
    "name": "Base tomate",
    "subtitle": "Tarifs d’octobre 2026"
  },
  {
    "id": "creme",
    "name": "Base crème",
    "subtitle": "Tarifs d’octobre 2026"
  },
  {
    "id": "boissons",
    "name": "Enfant et boissons",
    "subtitle": "Pour compléter"
  }
]

export const FEATURED_IDS = [
  "reine",
  "franccomtoise",
  "chevremiel",
  "burrata"
]
export const CROSS_SELL_DRINK_IDS = [
  "cola",
  "eau"
]

export const ITEMS = [
  {
    "id": "margherita",
    "category": "tomate",
    "name": "La Margherita",
    "price": 11.0,
    "image": "/images/margherita.webp",
    "desc": "Sauce tomate, mozza, olives noires.",
    "options": []
  },
  {
    "id": "reine",
    "category": "tomate",
    "name": "La Reine",
    "price": 12.5,
    "image": "/images/reine.webp",
    "desc": "Sauce tomate, mozza, champignons frais, jambon.",
    "options": []
  },
  {
    "id": "vegetarienne",
    "category": "tomate",
    "name": "La Végétarienne",
    "price": 13.5,
    "image": "/images/vegetarienne.webp",
    "desc": "Sauce tomate, mozza, poivrons, champignons frais, pommes de terre, oignons rouges, olives noires.",
    "options": []
  },
  {
    "id": "spianata",
    "category": "tomate",
    "name": "La Spianata",
    "price": 13.5,
    "image": "/images/spianata.webp",
    "desc": "Sauce tomate, mozza, oignons rouges, poivrons, spianata.",
    "options": []
  },
  {
    "id": "bolognaise",
    "category": "tomate",
    "name": "La Bolognaise",
    "price": 14.0,
    "image": "/images/bolognaise.webp",
    "desc": "Sauce tomate, mozza, bœuf haché, oignons rouges, poivrons, origan.",
    "options": []
  },
  {
    "id": "orientale",
    "category": "tomate",
    "name": "L’Orientale",
    "price": 14.0,
    "image": "/images/orientale.webp",
    "desc": "Sauce tomate, mozza, merguez, poivrons, oignons rouges, œuf, olives noires, origan.",
    "options": []
  },
  {
    "id": "pepperoni",
    "category": "tomate",
    "name": "La Pepperoni",
    "price": 14.0,
    "image": "/images/pepperoni.webp",
    "desc": "Sauce tomate, mozza, pepperoni, olives noires.",
    "options": []
  },
  {
    "id": "happy",
    "category": "tomate",
    "name": "La Happy",
    "price": 15.5,
    "image": "/images/happy.webp",
    "desc": "Sauce tomate, mozza, merguez, spianata, lardons, jambon, oignons rouges, olives noires.",
    "options": []
  },
  {
    "id": "franccomtoise",
    "category": "tomate",
    "name": "La Franc-comtoise",
    "price": 16.0,
    "image": "/images/franccomtoise.webp",
    "desc": "Sauce tomate, mozza, pommes de terre, bacon, lardons fumés, morbier AOP.",
    "options": [],
    "tag": "Nouveau"
  },
  {
    "id": "burrata",
    "category": "tomate",
    "name": "La Burrata",
    "price": 16.0,
    "image": "/images/burrata.webp",
    "desc": "Sauce tomate, mozza, poivrons, spianata, champignons frais, burrata, olives, jeunes pousses, crème balsamique.",
    "options": []
  },
  {
    "id": "cannibale",
    "category": "tomate",
    "name": "La Cannibale",
    "price": 16.0,
    "image": "/images/cannibale.webp",
    "desc": "Sauce tomate, mozza, poulet, bœuf haché, merguez, lardons, oignons rouges, sauce barbecue.",
    "options": []
  },
  {
    "id": "flammekueche",
    "category": "creme",
    "name": "La Flammekueche",
    "price": 12.5,
    "image": "/images/flammekueche.webp",
    "desc": "Crème, mozza, lardons, oignons rouges.",
    "options": []
  },
  {
    "id": "chevremiel",
    "category": "creme",
    "name": "La Chèvre miel",
    "price": 13.5,
    "image": "/images/chevremiel.webp",
    "desc": "Crème, mozza, chèvre, miel, olives noires.",
    "options": []
  },
  {
    "id": "thon",
    "category": "creme",
    "name": "La Thon",
    "price": 13.5,
    "image": "/images/thon.webp",
    "desc": "Crème, mozza, champignons frais, thon, oignons rouges, origan, olives noires.",
    "options": []
  },
  {
    "id": "carbonara",
    "category": "creme",
    "name": "La Carbonara",
    "price": 14.0,
    "image": "/images/carbonara.webp",
    "desc": "Crème, mozza, jambon, lardons, oignons, grana padano, jaune d’œuf.",
    "options": []
  },
  {
    "id": "fromages",
    "category": "creme",
    "name": "La 4 Fromages",
    "price": 14.5,
    "image": "/images/fromages.webp",
    "desc": "Crème, mozza, chèvre, morbier AOP, grana padano, olives noires.",
    "options": []
  },
  {
    "id": "fermiere",
    "category": "creme",
    "name": "La Fermière",
    "price": 15.0,
    "image": "/images/fermiere.webp",
    "desc": "Crème, mozza, poulet, curry, chèvre, oignons rouges.",
    "options": []
  },
  {
    "id": "savoyarde",
    "category": "creme",
    "name": "La Savoyarde",
    "price": 16.0,
    "image": "/images/savoyarde.webp",
    "desc": "Crème, mozza, pommes de terre, oignons rouges, lardons, fromage à tartiflette.",
    "options": []
  },
  {
    "id": "raclette",
    "category": "creme",
    "name": "La Raclette",
    "price": 16.0,
    "image": "/images/raclette.webp",
    "desc": "Crème, mozza, pommes de terre, jambon, spianata, lardons, morbier AOP, herbes de Provence.",
    "options": []
  },
  {
    "id": "enfant",
    "category": "boissons",
    "name": "Pizza enfant",
    "price": 6.0,
    "image": "/images/enfant.webp",
    "desc": "Sauce tomate, mozza, jambon.",
    "options": []
  },
  {
    "id": "cola",
    "category": "boissons",
    "name": "Soda 33 cl",
    "price": 2.0,
    "image": "/images/cola.webp",
    "desc": "Coca, Oasis, Ice Tea ou Orangina (à préciser en remarque).",
    "options": []
  },
  {
    "id": "eau",
    "category": "boissons",
    "name": "Eau 50 cl",
    "price": 1.0,
    "image": "/images/eau.webp",
    "desc": "Bouteille fraîche.",
    "options": []
  }
]

const eur = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
export function formatEUR(v) {
  return eur.format(v)
}

export function isOpenNow() {
  return true
}
