/* =========================================
   BARBERÍA 41:20
   CONFIGURACIÓN GENERAL
========================================= */


/*
    IMPORTANTE:

    TODOS LOS DATOS EDITABLES SE ENCUENTRAN
    EN ESTA PRIMERA SECCIÓN.

    MODIFICA LOS VALORES SEGÚN LAS NECESIDADES
    DEL ESTABLECIMIENTO.
*/


const CONFIG = {


    // IDENTIDAD DEL ESTABLECIMIENTO

    businessName: "BARBERÍA 41:20",


    // WHATSAPP

    // México: 52 + número de 10 dígitos.

    whatsapp: "526632959379",


    // UBICACIÓN

    location: "Carretera Santa Fe, junto a Carnicerías AAA, Torreón, Coahuila, México.",


    // HORARIOS

    /*
        Formato de 24 horas.

        Ejemplo:
        "09:00" significa 9 de la mañana.
        "18:00" significa 6 de la tarde.

        Modifica estos horarios cuando sea necesario.
    */


    openingHours: {

        monday: {
            active: true,
            start: "09:00",
            end: "19:00"
        },

        tuesday: {
            active: true,
            start: "09:00",
            end: "19:00"
        },

        wednesday: {
            active: true,
            start: "09:00",
            end: "19:00"
        },

        thursday: {
            active: true,
            start: "09:00",
            end: "19:00"
        },

        friday: {
            active: true,
            start: "09:00",
            end: "19:00"
        },

        saturday: {
            active: true,
            start: "09:00",
            end: "17:00"
        },

        sunday: {
            active: false,
            start: "09:00",
            end: "17:00"
        }

    },


    // DURACIÓN DE LOS SERVICIOS

    defaultDuration: 30,


    // SERVICIOS

    /*
        active: true = servicio visible.

        active: false = servicio desactivado.

        Puedes modificar nombre, precio,
        descripción y duración.
    */


    services: [

        {

            id: "corte",

            name: "CORTE DE CABELLO PARA CABALLERO",

            description: "Un corte personalizado con atención a la forma, el estilo y los detalles de cada acabado.",

            price: 160,

            duration: 30,

            active: true

        },


        {

            id: "facial",

            name: "LIMPIEZA FACIAL",

            description: "Una opción complementaria enfocada en el cuidado y la limpieza de la piel.",

            price: 80,

            duration: 20,

            active: false

        },


        {

            id: "barba",

            name: "ARREGLO DE BARBA",

            description: "Definición y cuidado de barba para conseguir una apariencia limpia y equilibrada.",

            price: 120,

            duration: 20,

            active: false

        }

    ],


    // REDES SOCIALES

    /*
        No agregues enlaces hasta tener
        los perfiles oficiales.

        Ejemplo:

        instagram: "https://www.instagram.com/usuario/",
    */


    socialMedia: {

        instagram: "",

        facebook: "",

        tiktok: ""

    },


    // FOTOGRAFÍAS

    /*
        Aquí puedes reemplazar las imágenes
        de referencia por fotografías reales.

        Escribe una URL completa de la fotografía.
    */


    gallery: {

        hero: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2000&q=85",

        about: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1100&q=85",

        photo1: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1100&q=85",

        photo2: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=85",

        photo3: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=85"

    }

};


/* =========================================
   UTILIDADES
========================================= */


function getElement(id) {

    return document.getElementById(id);

}


function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        const entities = {

            "&": "&amp;",

            "<": "&lt;",

            ">": "&gt;",

            '"': "&quot;",

            "'": "&#039;"

        };

        return entities[character];

    });

}


function formatPrice(price) {

    return "$" + Number(price).toLocaleString("es-MX") + " MXN";

}


function showMessage(message, type) {

    const element = getElement("formMessage");

    if (!element) return;

    element.textContent = message;

    element.className = "form-message " + type;

}


/* =========================================
   VALIDACIÓN DE CONFIGURACIÓN
========================================= */


function validateConfiguration() {

    const number = String(CONFIG.whatsapp).replace(/\D/g, "");

    if (!/^\d{10,15}$/.test(number)) {

        console.error("El número de WhatsApp no tiene un formato válido.");

        return false;

    }

    return true;

}


/* =========================================
   WHATSAPP CENTRALIZADO
========================================= */


function getWhatsAppURL(message = "") {

    const number = String(CONFIG.whatsapp).replace(/\D/g, "");

    return "https://wa.me/" + number +
        (message ? "?text=" + encodeURIComponent(message) : "");

}


function configureWhatsAppButtons() {

    const buttons = [

        "contactWhatsapp",

        "footerWhatsapp",

        "floatingWhatsapp"

    ];


    buttons.forEach(function(id) {

        const button = getElement(id);

        if (!button) return;

        button.href = getWhatsAppURL();

        button.target = "_blank";

        button.rel = "noopener noreferrer";

    });

}


/* =========================================
   RENDERIZADO DE SERVICIOS
========================================= */


function renderServices() {

    const container = getElement("servicesList");

    const select = getElement("service");


    if (!container || !select) return;


    const activeServices = CONFIG.services.filter(function(service) {

        return service.active === true;

    });


    container.innerHTML = "";


    select.innerHTML = `
        <option value="">Selecciona un servicio</option>
    `;


    if (activeServices.length === 0) {

        container.innerHTML = `
            <p>No hay servicios disponibles actualmente.</p>
        `;

        return;

    }


    activeServices.forEach(function(service, index) {


        const number = String(index + 1).padStart(2, "0");


        const item = document.createElement("article");

        item.className = "service-item reveal";


        item.innerHTML = `

            <span class="service-number">
                ${number}
            </span>

            <div class="service-information">

                <h3>
                    ${escapeHTML(service.name)}
                </h3>

                <p>
                    ${escapeHTML(service.description)}
                </p>

            </div>

            <span class="service-price">
                ${formatPrice(service.price)}
            </span>

        `;


        container.appendChild(item);


        const option = document.createElement("option");

        option.value = service.id;

        option.textContent =
            service.name + " — " + formatPrice(service.price);


        select.appendChild(option);

    });


}


/* =========================================
   HORARIOS Y FECHAS
========================================= */


const DAYS = [

    "sunday",

    "monday",

    "tuesday",

    "wednesday",

    "thursday",

    "friday",

    "saturday"

];


function formatTime(hour, minute) {

    return String(hour).padStart(2, "0") +
        ":" +
        String(minute).padStart(2, "0");

}


function getAvailableSchedule(dateValue, serviceId) {


    const date = new Date(dateValue + "T12:00:00");


    if (Number.isNaN(date.getTime())) {

        return [];

    }


    const dayName = DAYS[date.getDay()];

    const dayConfig = CONFIG.openingHours[dayName];


    if (!dayConfig || !dayConfig.active) {

        return [];

    }


    const service = CONFIG.services.find(function(item) {

        return item.id === serviceId && item.active;

    });


    if (!service) {

        return [];

    }


    const startParts = dayConfig.start.split(":").map(Number);

    const endParts = dayConfig.end.split(":").map(Number);


    const startMinutes = startParts[0] * 60 + startParts[1];

    const endMinutes = endParts[0] * 60 + endParts[1];


    const duration = Number(service.duration) || CONFIG.defaultDuration;


    const interval = 30;

    const result = [];


    for (

        let current = startMinutes;

        current + duration <= endMinutes;

        current += interval

    ) {


        const hour = Math.floor(current / 60);

        const minute = current % 60;


        result.push(formatTime(hour, minute));

    }


    return result;

}


function updateSchedule() {


    const dateInput = getElement("date");

    const serviceSelect = getElement("service");

    const timeSelect = getElement("time");


    if (!dateInput || !serviceSelect || !timeSelect) return;


    const dateValue = dateInput.value;

    const serviceId = serviceSelect.value;


    timeSelect.innerHTML = `
        <option value="">Selecciona una hora</option>
    `;


    if (!dateValue || !serviceId) {

        timeSelect.disabled = true;

        return;

    }


    const date = new Date(dateValue + "T12:00:00");

    const today = new Date();

    today.setHours(0, 0, 0, 0);


    if (date < today) {

        timeSelect.disabled = true;

        showMessage("No puedes seleccionar una fecha anterior a hoy.", "error");

        return;

    }


    const availableHours = getAvailableSchedule(dateValue, serviceId);


    timeSelect.disabled = false;


    if (availableHours.length === 0) {

        timeSelect.innerHTML = `
            <option value="">No hay horarios configurados</option>
        `;

        return;

    }


    availableHours.forEach(function(hour) {

        const option = document.createElement("option");

        option.value = hour;

        option.textContent = hour;


        timeSelect.appendChild(option);

    });

}


/* =========================================
   FECHA MÍNIMA
========================================= */


function configureDateInput() {

    const input = getElement("date");

    if (!input) return;


    const today = new Date();


    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");


    input.min = `${year}-${month}-${day}`;

}


/* =========================================
   FORMATO DE FECHA
========================================= */


function formatDate(dateValue) {

    const date = new Date(dateValue + "T12:00:00");


    return new Intl.DateTimeFormat("es-MX", {

        weekday: "long",

        year: "numeric",

        month: "long",

        day: "numeric"

    }).format(date);

}


/* =========================================
   SOLICITUD DE RESERVACIÓN
========================================= */


function handleBooking(event) {


    event.preventDefault();


    const form = getElement("bookingForm");


    if (!form) return;


    if (!form.reportValidity()) {

        return;

    }


    const serviceId = getElement("service").value;

    const date = getElement("date").value;

    const time = getElement("time").value;

    const name = getElement("clientName").value.trim();

    const phone = getElement("phone").value.trim();

    const notes = getElement("notes").value.trim();


    const service = CONFIG.services.find(function(item) {

        return item.id === serviceId && item.active;

    });


    if (!service) {

        showMessage("Selecciona un servicio válido.", "error");

        return;

    }


    if (name.length < 2) {

        showMessage("Introduce un nombre válido.", "error");

        return;

    }


    const phoneDigits = phone.replace(/\D/g, "");


    if (phoneDigits.length < 10 || phoneDigits.length > 15) {

        showMessage("Introduce un número telefónico válido.", "error");

        return;

    }


    const selectedHours = getAvailableSchedule(date, serviceId);


    if (!selectedHours.includes(time)) {

        showMessage("El horario seleccionado no es válido.", "error");

        return;

    }


    if (!validateConfiguration()) {

        showMessage("El número de WhatsApp necesita configuración.", "error");

        return;

    }


    const formattedDate = formatDate(date);


    const message = `SOLICITUD DE CITA - ${CONFIG.businessName}

Hola, me gustaría solicitar una cita.

DATOS DEL CLIENTE

Nombre: ${name}

Teléfono: ${phone}

SERVICIO SOLICITADO

Servicio: ${service.name}

Precio de referencia: ${formatPrice(service.price)}

Fecha deseada: ${formattedDate}

Horario deseado: ${time} hrs.

OBSERVACIONES

${notes || "Sin observaciones adicionales."}

IMPORTANTE:

Esta es una solicitud de cita y queda pendiente de confirmación por parte de BARBERÍA 41:20.

Quedo atento a su confirmación.

Gracias.`;


    const whatsappURL = getWhatsAppURL(message);


    showMessage(

        "Abriendo WhatsApp con tu solicitud. Recuerda enviar el mensaje para completar el proceso.",

        "success"

    );


    window.open(whatsappURL, "_blank", "noopener,noreferrer");


}


/* =========================================
   MENÚ MÓVIL
========================================= */


function configureMobileMenu() {


    const toggle = getElement("menuToggle");

    const navigation = getElement("navigation");


    if (!toggle || !navigation) return;


    function closeMenu() {

        navigation.classList.remove("open");

        toggle.classList.remove("active");

        toggle.setAttribute("aria-expanded", "false");

        toggle.setAttribute("aria-label", "Abrir menú");

        document.body.classList.remove("menu-open");

    }


    toggle.addEventListener("click", function() {


        const isOpen = navigation.classList.toggle("open");


        toggle.classList.toggle("active", isOpen);


        toggle.setAttribute("aria-expanded", String(isOpen));


        toggle.setAttribute(

            "aria-label",

            isOpen ? "Cerrar menú" : "Abrir menú"

        );


        document.body.classList.toggle("menu-open", isOpen);


    });


    navigation.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", closeMenu);

    });


    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            closeMenu();

        }

    });


    window.addEventListener("resize", function() {

        if (window.innerWidth > 768) {

            closeMenu();

        }

    });


}


/* =========================================
   HEADER AL DESPLAZARSE
========================================= */


function configureHeader() {


    const header = getElement("header");

    if (!header) return;


    function updateHeader() {

        header.classList.toggle("scrolled", window.scrollY > 30);

    }


    window.addEventListener("scroll", updateHeader, {

        passive: true

    });


    updateHeader();

}


/* =========================================
   ANIMACIONES DE APARICIÓN
========================================= */


function configureRevealAnimations() {


    const elements = document.querySelectorAll(

        ".intro, .section-heading, .service-item, .about-image, .about-content, .gallery-item, .booking-intro, .booking-form, .location-content, .location-visual, .contact"

    );


    elements.forEach(function(element) {

        element.classList.add("reveal");

    });


    if (!("IntersectionObserver" in window)) {

        elements.forEach(function(element) {

            element.classList.add("visible");

        });

        return;

    }


    const observer = new IntersectionObserver(function(entries) {


        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });


    }, {

        threshold: 0.12

    });


    elements.forEach(function(element) {

        observer.observe(element);

    });

}


/* =========================================
   REDES SOCIALES
========================================= */


function configureSocialMedia() {


    const container = getElement("socialLinks");

    if (!container) return;


    container.innerHTML = "";


    const networks = [

        {

            name: "INSTAGRAM",

            url: CONFIG.socialMedia.instagram

        },

        {

            name: "FACEBOOK",

            url: CONFIG.socialMedia.facebook

        },

        {

            name: "TIKTOK",

            url: CONFIG.socialMedia.tiktok

        }

    ];


    let activeCount = 0;


    networks.forEach(function(network) {


        if (!network.url) return;


        try {

            const parsedURL = new URL(network.url);


            if (

                parsedURL.protocol !== "https:" &&

                parsedURL.protocol !== "http:"

            ) {

                return;

            }


            const link = document.createElement("a");


            link.href = parsedURL.href;

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            link.textContent = network.name + " ↗";


            container.appendChild(link);


            activeCount++;


        } catch (error) {

            console.warn("Enlace social inválido:", network.name);

        }

    });


    if (activeCount === 0) {

        const placeholder = document.createElement("span");

        placeholder.textContent = "PRÓXIMAMENTE";

        container.appendChild(placeholder);

    }

}


/* =========================================
   ACTUALIZAR FOTOGRAFÍAS
========================================= */


function configureImages() {


    const hero = document.querySelector(".hero-background img");

    const about = document.querySelector(".about-image img");


    if (hero && CONFIG.gallery.hero) {

        hero.src = CONFIG.gallery.hero;

    }


    if (about && CONFIG.gallery.about) {

        about.src = CONFIG.gallery.about;

    }


    const galleryImages = document.querySelectorAll(".gallery-item img");


    const photoKeys = [

        "photo1",

        "photo2",

        "photo3"

    ];


    galleryImages.forEach(function(image, index) {


        const key = photoKeys[index];

        const source = CONFIG.gallery[key];


        if (source) {

            image.src = source;

        }

    });

}


/* =========================================
   AÑO AUTOMÁTICO
========================================= */


function configureYear() {


    const year = getElement("currentYear");


    if (year) {

        year.textContent = new Date().getFullYear();

    }

}


/* =========================================
   EVENTOS DEL FORMULARIO
========================================= */


function configureBookingForm() {


    const form = getElement("bookingForm");

    const date = getElement("date");

    const service = getElement("service");


    if (!form || !date || !service) return;


    form.addEventListener("submit", handleBooking);


    date.addEventListener("change", updateSchedule);


    service.addEventListener("change", updateSchedule);


}


/* =========================================
   INICIALIZACIÓN GENERAL
========================================= */


function initializeWebsite() {


    try {


        configureDateInput();


        renderServices();


        configureWhatsAppButtons();


        configureMobileMenu();


        configureHeader();


        configureBookingForm();


        configureSocialMedia();


        configureImages();


        configureYear();


        configureRevealAnimations();


        console.log(

            "BARBERÍA 41:20 | Página inicializada correctamente."

        );


    } catch (error) {


        console.error(

            "Se produjo un error al inicializar la página:",

            error

        );


    }

}


/* =========================================
   INICIO
========================================= */


document.addEventListener("DOMContentLoaded", initializeWebsite);
