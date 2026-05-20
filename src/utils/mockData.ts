import { Article } from '../models/Article';
import { Opportunity } from '../models/Opportunity';
import { Term } from '../models/Term';
import { Notification } from '../models/Notification';

export const MOCK_NEWS: Article[] = [
  { id: 1, title: 'BVMAC : Nouvelle cotation d’obligations d’État', content: 'Le marché financier régional accueille une nouvelle émission obligataire du Cameroun pour un montant de 200 milliards FCFA.', category: 'News', isPremium: false, isSponsored: false, createAt: '2024-05-20' },
  { id: 2, title: 'Résultats annuels des banques de la zone CEMAC', content: 'Les principales institutions bancaires de la région affichent une croissance solide malgré un contexte économique mondial volatil.', category: 'News', isPremium: true, isSponsored: false, createAt: '2024-05-18' },
  { id: 3, title: 'Opportunité : IPO à venir dans le secteur agro-industriel', content: 'Une entreprise leader du secteur au Gabon s’apprête à faire son entrée à la BVMAC. Les détails de l’opération seront bientôt disponibles.', category: 'News', isPremium: false, isSponsored: true, createAt: '2024-05-15' },
];

export const MOCK_COURSES: Article[] = [
  { id: 101, title: 'Comprendre les obligations d’État', content: 'Découvrez comment fonctionnent les emprunts obligataires souverains et pourquoi ils constituent un placement sûr.', category: 'Education', isPremium: false, createAt: '' },
  { id: 102, title: 'Les bases de la BVMAC', content: 'Tout ce qu’il faut savoir pour commencer à investir sur le marché financier unifié de la zone CEMAC.', category: 'Education', isPremium: false, createAt: '' },
  { id: 103, title: 'Dividendes vs Plus-values', content: 'Apprenez les deux manières de gagner de l’argent grâce aux actions et comment choisir votre stratégie.', category: 'Education', isPremium: false, createAt: '' },
  { id: 104, title: 'Analyse fondamentale avancée', content: 'Module pour les investisseurs souhaitant approfondir leur compréhension des bilans financiers.', category: 'Education', isPremium: true, createAt: '' },
];

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: 1,
    title: 'Emprunt Obligataire État du Cameroun 2024',
    issuer: 'Ministère des Finances',
    rate: '6.25%',
    duration: '7 ans',
    type: 'Bond',
    description: 'Financement des projets d’infrastructure du budget de l’État.',
    subscriptionModality: 'Guichets des banques agréées',
    createAt: ''
  },
  {
    id: 2,
    title: 'Introduction en Bourse - Société X',
    issuer: 'Société X S.A.',
    rate: 'Variable',
    duration: 'Indéterminée',
    type: 'IPO',
    description: 'Ouverture du capital au grand public pour financer l’expansion régionale.',
    subscriptionModality: 'Sociétés de Bourse (SDB)',
    createAt: ''
  },
];

export const MOCK_TERMS: Term[] = [
  { id: 1, term: 'Action', definition: 'Titre de propriété représentatif d’une partie du capital d’une entreprise.', createAt: '' },
  { id: 2, term: 'Obligation', definition: 'Titre de créance émis par une entreprise ou un État pour emprunter des fonds.', createAt: '' },
  { id: 3, term: 'Dividende', definition: 'Part des bénéfices d’une société distribuée à ses actionnaires.', createAt: '' },
  { id: 4, term: 'BVMAC', definition: 'Bourse des Valeurs Mobilières de l’Afrique Centrale.', createAt: '' },
  { id: 5, term: 'COSUMAF', definition: 'Commission de Surveillance du Marché Financier de l’Afrique Centrale.', createAt: '' },
  { id: 6, term: 'Rendement', definition: 'Ratio entre le gain obtenu et le montant investi.', createAt: '' },
  { id: 7, term: 'IPO', definition: 'Introduction en Bourse (Initial Public Offering).', createAt: '' },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 1, title: 'Nouvelle Opportunité', message: 'L’emprunt obligataire État du Gabon 2024 est désormais ouvert à la souscription.', type: 'Opportunity', isRead: false, createAt: 'Il y a 10 min' },
  { id: 2, title: 'Alerte Marché', message: 'La BVMAC annonce une séance de cotation exceptionnelle pour le vendredi 24 mai.', type: 'Alert', isRead: true, createAt: 'Il y a 2 heures' },
  { id: 3, title: 'Info Légale', message: 'La COSUMAF a mis à jour le règlement général du marché financier régional.', type: 'Info', isRead: true, createAt: 'Hier' },
];
