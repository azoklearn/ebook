// Smooth scroll to offer section
function scrollToOffer() {
    const offerSection = document.getElementById('offer');
    if (offerSection) {
        offerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Toggle FAQ items
function toggleFaq(element) {
    const answer = element.nextElementSibling;
    const isActive = element.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-question').forEach(q => {
        q.classList.remove('active');
        q.nextElementSibling.classList.remove('active');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
        element.classList.add('active');
        answer.classList.add('active');
    }
}

// Handle purchase form submission with Mollie
async function handlePurchase(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    
    // Store purchase info in sessionStorage
    sessionStorage.setItem('purchaseName', name);
    sessionStorage.setItem('purchaseEmail', email);
    
    // Afficher un message de chargement
    const submitButton = event.target.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Redirection vers le paiement...';
    
    try {
        // Option 1 : Utiliser un Payment Link Mollie (méthode simple)
        if (MOLLIE_CONFIG.paymentLink && MOLLIE_CONFIG.paymentLink !== 'https://paymentlink.mollie.com/payment/XXXXXXXXXX') {
            // Ajouter les paramètres au lien de paiement
            const paymentUrl = new URL(MOLLIE_CONFIG.paymentLink);
            paymentUrl.searchParams.set('email', email);
            paymentUrl.searchParams.set('name', name);
            
            // Rediriger vers Mollie
            window.location.href = paymentUrl.toString();
            return;
        }
        
        // Option 2 : Utiliser l'API Mollie (nécessite un backend)
        if (MOLLIE_CONFIG.apiEndpoint) {
            const redirectUrl = window.location.origin + '/thank-you.html';
            const response = await fetch(MOLLIE_CONFIG.apiEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    amount: MOLLIE_CONFIG.amount,
                    currency: MOLLIE_CONFIG.currency,
                    description: MOLLIE_CONFIG.description,
                    redirectUrl: redirectUrl,
                    metadata: {
                        name: name,
                        email: email
                    }
                })
            });
            
            const data = await response.json();
            
            if (data.checkoutUrl) {
                // Rediriger vers la page de paiement Mollie
                window.location.href = data.checkoutUrl;
            } else {
                throw new Error('Erreur lors de la création du paiement');
            }
            return;
        }
        
        // Si aucune configuration n'est définie, afficher un message d'erreur
        throw new Error('Configuration Mollie manquante. Veuillez configurer votre lien de paiement dans config.js');
        
    } catch (error) {
        console.error('Erreur lors du paiement:', error);
        alert('Une erreur est survenue. Veuillez réessayer ou contacter le support.');
        submitButton.disabled = false;
        submitButton.textContent = originalText;
    }
}

// Add scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Show first section immediately
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
    }
    
    // Initialize scroll animations for other sections
    initScrollAnimations();
    
    // Add smooth reveal for elements
    const animatedElements = document.querySelectorAll('.problem-item, .benefit-card, .testimonial');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    });
    
    const elementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(el => elementObserver.observe(el));
});

// Form validation enhancement
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('purchaseForm');
    if (form) {
        const inputs = form.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.value.trim() === '') {
                    this.style.borderColor = '#ff0000';
                } else {
                    this.style.borderColor = '#000000';
                }
            });
            
            input.addEventListener('input', function() {
                if (this.value.trim() !== '') {
                    this.style.borderColor = '#000000';
                }
            });
        });
    }
});

