$(document).ready(function () {

    // Cerrar la alerta estática superior
    $('.close-alert').on('click', function() {
        $(this).parent('.alert').fadeOut(300);
    });

    // LÓGICA DE TABS (PESTAÑAS)
    $('.pyw-tab-btn').on('click', function () {
        $('.pyw-tab-btn').removeClass('active');
        $(this).addClass('active');

        $('.pyw-tab-content').removeClass('active');
        const target = $(this).data('target');
        $('#' + target).addClass('active');
    });

    // LÓGICA DE TARJETAS 3D
    const cards = document.querySelectorAll('.pyw-card-3d');
    cards.forEach(card => {
        card.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const angleY = (x - centerX) / 25;
            const angleX = (centerY - y) / 25;
            this.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // BOTÓN GOOGLE MAPS
    const btnGoogleMaps = document.getElementById('btnGoogleMaps');
    const destinoPyW = "4QW6+X7P, 39 Av. Sureste, Managua";

    btnGoogleMaps.addEventListener('click', () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                function (position) {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    const urlRuta = `https://www.google.com/maps/dir/${lat},${lng}/${encodeURIComponent(destinoPyW)}`;
                    window.open(urlRuta, '_blank');
                },
                function (error) {
                    alert("Se abrirá el mapa mostrando directamente la ubicación de PyW Motorepuestos.");
                    const urlBusqueda = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destinoPyW)}`;
                    window.open(urlBusqueda, '_blank');
                }
            );
        } else {
            const urlBusqueda = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destinoPyW)}`;
            window.open(urlBusqueda, '_blank');
        }
    });

    // ANIMACIÓN DEL BOT
    setInterval(function () {
        $('#botImg').toggleClass('pyw-bot-floating');
    }, 1500);

    // Mensaje de bienvenida del bot
    setTimeout(() => {
        $('#botBubble').fadeIn(400);
        setTimeout(() => {
            $('#botBubble').fadeOut(400);
        }, 6000);
    }, 1500);

    // Abrir/Cerrar menú del bot
    $('#botImg').on('click', function (e) {
        e.stopPropagation();
        $('#botMenu').toggleClass('active');
        $('#botBubble').fadeOut(200);
    });

    // Cerrar menú si se hace clic afuera
    $(document).on('click', function (e) {
        if (!$(e.target).closest('.pyw-bot-container').length) {
            $('#botMenu').removeClass('active');
        }
    });
});