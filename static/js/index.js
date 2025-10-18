

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const overlay = document.getElementById("overlay");

// Función para abrir/cerrar menú
function toggleMenu() {
    const isActive = navMenu.classList.toggle("active");
    hamburger.classList.toggle("active", isActive);
    overlay.classList.toggle("active", isActive);

    // Bloquear scroll cuando el menú esté abierto
    if (isActive) {
        document.body.style.overflow = "hidden";
    } else {
        document.body.style.overflow = "auto";
    }
}

// Abrir/cerrar con hamburguesa o overlay
hamburger.addEventListener("click", toggleMenu);
overlay.addEventListener("click", toggleMenu);

// Cerrar menú al hacer clic en un enlace
navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        if (navMenu.classList.contains("active")) {
            toggleMenu();
        }
    });
});




const elements = document.querySelectorAll('.animate-center, .slide-left, .slide-top, .slide-bottom, .title-pop');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible');
        }
    });
}, {
    threshold: 0.1 // Se activa cuando 10% del elemento es visible
});

elements.forEach(el => observer.observe(el));






const scrollBtn = document.getElementById('scrollToTop');

// Mostrar botón al hacer scroll hacia abajo
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) { // Se muestra después de 300px de scroll
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
});

// Scroll suave hacia arriba al hacer clic
scrollBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});



//copiar en el portapapeles
function copiarAlPortapapeles(texto) {
    navigator.clipboard.writeText(texto).then(() => {
        mostrarToast('Enlace copiado!');
    }).catch(err => {
        console.error('Error al copiar: ', err);
        mostrarToast('Error al copiar');
    });
}

function mostrarToast(mensaje) {
    const toast = document.getElementById('toast');
    toast.textContent = mensaje;
    toast.classList.add('show');

    // Ocultar después de 2.5 segundos
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
