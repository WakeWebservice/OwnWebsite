// Warten, bis das gesamte HTML-Dokument geladen ist
document.addEventListener('DOMContentLoaded', function() {

    // --- Beispiel 1: Sanftes Einblenden von Elementen beim Scrollen ---
    
    // Eine Funktion, die prüft, ob ein Element im sichtbaren Bereich ist
    const isElementInViewport = (el) => {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    };

    // Alle Elemente auswählen, die animiert werden sollen
    const scrollElements = document.querySelectorAll('.service-item, .portfolio-item, .testimonials blockquote');

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (isElementInViewport(el)) {
                // Hier könnte eine CSS-Klasse hinzugefügt werden, z.B. el.classList.add('visible');
                // In der CSS-Datei würde man dann die Animation für .visible definieren.
                // Beispiel: .service-item { opacity: 0; transform: translateY(20px); transition: 1s; }
                //          .service-item.visible { opacity: 1; transform: translateY(0); }
                console.log('Element ist sichtbar:', el.className);
            }
        });
    };

    // Event-Listener für das Scrollen hinzufügen
    window.addEventListener('scroll', handleScrollAnimation);


    // --- Beispiel 2: Cursor-Effekt (sehr vereinfacht) ---
    
    // Einen eigenen Cursor erstellen
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    // Dem Cursor der Mausbewegung folgen lassen
    document.addEventListener('mousemove', e => {
        cursor.setAttribute('style', `top: ${e.pageY}px; left: ${e.pageX}px;`);
    });

    // Stil für den Cursor in CSS hinzufügen:
    // .custom-cursor { 
    //   width: 20px; height: 20px; border: 1px solid var(--accent-color);
    //   border-radius: 50%; position: absolute; pointer-events: none; 
    //   transform: translate(-50%, -50%); transition: all 0.1s linear;
    // }


    // --- Platzhalter für 3D-Integration (z.B. mit Three.js) ---
    // Ein Entwickler würde hier den Code für die 3D-Szene einfügen,
    // die Kamera, das Licht und das 3D-Modell laden und animieren.
    // Dies ist ein sehr komplexer Schritt, der eine spezialisierte Bibliothek erfordert.

});