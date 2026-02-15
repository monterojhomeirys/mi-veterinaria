// Validación del Formulario y Simulación de Envío
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const modalElement = document.getElementById('modalConfirmacion');
    const modalConfirmacion = new bootstrap.Modal(modalElement);

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Obtener valores
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const mensaje = document.getElementById('mensaje').value;

        // Validación básica de Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Por favor, ingresa un correo electrónico válido.');
            return;
        }

        // Crear el enlace mailto
        const subject = `Consulta Veterinaria de ${nombre}`;
        const body = `Hola, mi nombre es ${nombre}. Mi mensaje es: ${mensaje}. Mi correo de contacto es: ${email}`;
        const mailtoUrl = `mailto:info@vetcare.com.do?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        // Abrir el cliente de correo
        window.location.href = mailtoUrl;

        // Detectar cuando el usuario vuelve o cuando se "dispara" el evento de salida
        // Simulamos la apertura y mostramos el modal
        setTimeout(() => {
            modalConfirmacion.show();
            contactForm.reset();
        }, 1000);
    });

    // Efecto Smooth Scroll (Bootstrap ya lo hace, pero reforzamos para todos los links)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
});