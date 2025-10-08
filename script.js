// --- FINALE VERSION: Interaktives Scroll-Band mit dynamischer Richtung ---

const initScroller = () => {
    // 1. Elemente auswählen
    const scroller = document.querySelector('.scroller');
    if (!scroller) return;

    const scrollerInner = scroller.querySelector('.scroller-inner');
    const scrollerContent = Array.from(scrollerInner.children);

    // 2. Inhalte für die Endlos-Schleife duplizieren
    scrollerContent.forEach(item => {
        const duplicatedItem = item.cloneNode(true);
        duplicatedItem.setAttribute('aria-hidden', true);
        scrollerInner.appendChild(duplicatedItem);
    });

    // 3. Variablen für die Steuerung definieren
    let isDragging = false;
    let startX;
    let scrollLeft;
    let velocity = 0;
    let animationFrameId;

    // NEU: Variable, die die Scroll-Richtung speichert (-1 für links, 1 für rechts)
    let scrollDirection = -1;

    // Physik-Konstanten für das Momentum
    const friction = 0.95;
    const velocityThreshold = 0.5;

    let lastMouseX;

    // 4. Funktion für das Momentum nach dem Loslassen
    function startMomentum() {
        cancelAnimationFrame(animationFrameId);
        function momentumLoop() {
            scroller.scrollLeft -= velocity;
            velocity *= friction;

            // Sorgt für den nahtlosen Übergang der Endlos-Schleife
            if (scroller.scrollLeft >= scrollerInner.scrollWidth / 2) {
                scroller.scrollLeft = 0;
            }
            if (scroller.scrollLeft <= 0) {
                scroller.scrollLeft = scrollerInner.scrollWidth / 2;
            }
            
            if (Math.abs(velocity) > velocityThreshold) {
                animationFrameId = requestAnimationFrame(momentumLoop);
            }
        }
        momentumLoop();
    }
    
    // 5. GEÄNDERT: Automatische Scroll-Funktion liest jetzt die Richtung aus
    function autoScroll() {
       // Bewegt sich basierend auf der gespeicherten Richtung
       scroller.scrollLeft += 0.5 * scrollDirection;

       // Passt die Endlos-Logik an die aktuelle Richtung an
       if (scrollDirection === -1 && scroller.scrollLeft <= 0) {
           scroller.scrollLeft = scrollerInner.scrollWidth / 2;
       } else if (scrollDirection === 1 && scroller.scrollLeft >= scrollerInner.scrollWidth / 2) {
           scroller.scrollLeft = 0;
       }
       animationFrameId = requestAnimationFrame(autoScroll);
    }

    // 6. Event-Listener für die Maus-Interaktionen

    scroller.addEventListener('mousedown', (e) => {
        isDragging = true;
        scroller.classList.add('active');
        startX = e.pageX - scroller.offsetLeft;
        scrollLeft = scroller.scrollLeft;
        cancelAnimationFrame(animationFrameId);
        lastMouseX = e.pageX;
        velocity = 0;
    });

    window.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        scroller.classList.remove('active');

        // NEU: Speichert die letzte Drag-Richtung basierend auf der Wurf-Geschwindigkeit
        // Eine kleine Toleranz, um bei einem Klick ohne Drag die Richtung nicht zu ändern
        if (velocity > velocityThreshold) {
            scrollDirection = -1; // Nach rechts geworfen -> weiter nach rechts scrollen
        } else if (velocity < -velocityThreshold) {
            scrollDirection = 1; // Nach links geworfen -> weiter nach links scrollen
        }

        startMomentum();
    });

    scroller.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - scroller.offsetLeft;
        const walk = (x - startX);
        scroller.scrollLeft = scrollLeft - walk;
        velocity = e.pageX - lastMouseX;
        lastMouseX = e.pageX;
    });

    scroller.addEventListener('mouseenter', () => {
        cancelAnimationFrame(animationFrameId);
    });
    
    scroller.addEventListener('mouseleave', () => {
        if (!isDragging) {
             autoScroll();
        }
    });

    // 7. Die automatische Animation initial starten
    autoScroll();
};

document.addEventListener('DOMContentLoaded', initScroller);