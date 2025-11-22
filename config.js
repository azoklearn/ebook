// Configuration Mollie
// Remplacez cette URL par votre lien de paiement Mollie
// Pour créer un lien de paiement : https://my.mollie.com/dashboard/payment-links

const MOLLIE_CONFIG = {
    // Option 1 : Utiliser un Payment Link (recommandé pour site statique)
    // Créez un Payment Link dans votre dashboard Mollie et collez l'URL ici
    paymentLink: 'https://paymentlink.mollie.com/payment/XXXXXXXXXX',
    
    // Option 2 : Utiliser l'API Mollie (nécessite un backend)
    // Pour utiliser l'API, vous devez créer un endpoint backend qui crée le paiement
    // Voir la documentation : https://docs.mollie.com/reference/v2/payments-api/create-payment
    apiEndpoint: '', // Exemple : 'https://votre-backend.com/api/create-payment'
    
    // Prix du produit
    amount: 19.99,
    currency: 'EUR',
    
    // Description du produit
    description: 'Ebook - Créez Votre Site Web Sans Code'
};

