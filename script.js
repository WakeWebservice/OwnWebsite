// --- Scrollytelling Logik ---

document.addEventListener('DOMContentLoaded', () => {
    // 1. Alle nötigen Scrollytelling-Elemente auswählen
    const textSteps = document.querySelectorAll('.step');
    const visualPhases = document.querySelectorAll('.visual-phase');

    // 2. Den Intersection Observer für das Scrollytelling einrichten
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const phase = entry.target.dataset.phase;
                activateVisualPhase(phase);
            }
        });
    }, {
        rootMargin: '-50% 0px -50% 0px', // Löst aus, wenn der Step die vertikale Mitte erreicht
        threshold: 0
    });

    // 3. Jedem Text-Abschnitt sagen, dass er beobachtet werden soll
    textSteps.forEach(step => {
        observer.observe(step);
    });

    // 4. Funktion, die die visuellen Phasen umschaltet
    function activateVisualPhase(phase) {
        visualPhases.forEach(visual => {
            if (visual.id === `phase-${phase}`) {
                visual.classList.add('active');
            } else {
                visual.classList.remove('active');
            }
        });
    }
});

// --- Kontaktformular-Logik ---

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');
    const formError = document.getElementById('form-error');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Verhindert das Neuladen der Seite

            const formData = new FormData(this);
            const action = this.action;

            fetch(action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    // Erfolgreich gesendet
                    formSuccess.style.display = 'block';
                    formError.style.display = 'none';
                    contactForm.reset(); // Setzt das Formular zurück
                } else {
                    // Fehler beim Senden
                    formError.style.display = 'block';
                    formSuccess.style.display = 'none';
                }
            }).catch(error => {
                // Netzwerkfehler o.ä.
                console.error('Form submission error:', error);
                formError.style.display = 'block';
                formSuccess.style.display = 'none';
            });
        });
    }
});