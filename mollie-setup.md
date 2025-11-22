# Configuration Mollie - Guide d'installation

## Méthode 1 : Payment Links (Recommandé pour site statique)

### Étapes :

1. **Créer un compte Mollie**
   - Allez sur https://www.mollie.com/fr
   - Créez un compte gratuit

2. **Créer un Payment Link**
   - Connectez-vous à votre dashboard : https://my.mollie.com/dashboard
   - Allez dans "Payment Links" (Liens de paiement)
   - Cliquez sur "Créer un lien de paiement"
   - Configurez :
     - **Montant** : 19.99 EUR
     - **Description** : Ebook - Créez Votre Site Web Sans Code
     - **URL de redirection** : `https://votre-domaine.com/thank-you.html`
   - Copiez le lien généré

3. **Configurer le site**
   - Ouvrez le fichier `config.js`
   - Remplacez `paymentLink` par votre lien Mollie :
   ```javascript
   paymentLink: 'https://paymentlink.mollie.com/payment/VOTRE_LIEN_ICI',
   ```

4. **Tester en mode test**
   - Dans votre dashboard Mollie, activez le mode test
   - Utilisez les cartes de test : https://docs.mollie.com/payments/testing

## Méthode 2 : API Mollie (Nécessite un backend)

Si vous préférez utiliser l'API Mollie directement, vous devez créer un endpoint backend.

### Exemple avec Node.js/Express :

```javascript
const express = require('express');
const fetch = require('node-fetch');
const app = express();

app.use(express.json());

app.post('/api/create-payment', async (req, res) => {
  try {
    const response = await fetch('https://api.mollie.com/v2/payments', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.MOLLIE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: {
          currency: 'EUR',
          value: '19.99'
        },
        description: 'Ebook - Créez Votre Site Web Sans Code',
        redirectUrl: `${req.body.redirectUrl}`,
        metadata: req.body.metadata
      })
    });
    
    const data = await response.json();
    res.json({ checkoutUrl: data._links.checkout.href });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000);
```

Puis dans `config.js`, définissez :
```javascript
apiEndpoint: 'https://votre-backend.com/api/create-payment',
```

## Webhooks (Optionnel)

Pour être notifié des paiements réussis, configurez un webhook dans votre dashboard Mollie pointant vers votre serveur.

## Support

- Documentation Mollie : https://docs.mollie.com
- Support : https://help.mollie.com

