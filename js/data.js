/* =====================================================
   CONTENIDO DEL PORTAFOLIO
   Editá este archivo para sumar novedades, proyectos o certificados.
   No hace falta tocar index.html ni main.js.
   ===================================================== */

/* ---------- BITÁCORA: para sumar una novedad, agregá un objeto arriba de todo.
   Con proyecto:"id" aparece el botón "Ver caso de estudio" (el id es el del proyecto en PROYECTOS) ---------- */
const BITACORA = [
  { fecha:"Dic 2026", tipo:"Formación", titulo:"Terminé de cursar la Tecnicatura", texto:"Tecnicatura Universitaria en Programación, UTN: todas las materias cursadas. Algunas ya están aprobadas y otras esperan la nota final." },
  { fecha:"Nov 2026", tipo:"Formación", titulo:"Trabajo Final Integrador aprobado", proyecto:"polaris", texto:"POLARIS, el proyecto que presentamos en la FAPPE, quedó aprobado como nuestro Trabajo Final Integrador (TFI) de la carrera." },
  { fecha:"7 nov 2026", tipo:"Evento", titulo:"Presentamos POLARIS en la FAPPE", proyecto:"polaris", texto:"Feria de proyectos de la UTN Tucumán. Mostramos la maqueta funcionando, con sensores, luces y el sistema en vivo. Somos un equipo de 4: 3 estudiantes de Programación y 1 de Ingeniería Electrónica." },
  { fecha:"Nov 2026", tipo:"Proyecto", titulo:"Indira Style, panel de control", proyecto:"indira", texto:"Sistema interno para una tienda de ropa de Tucumán (cliente real): stock, ventas, señas, caja diaria, clientas, estadísticas y calendario comercial. Entregado en 2 semanas, con la carga inicial de todo el stock, instalación y manual de usuario." },
  { fecha:"Oct 2026", tipo:"Proyecto", titulo:"ARsuma, red de puntos de Tucumán", proyecto:"arsuma", texto:"Desarrollé ARsuma, una red de puntos y premios para comercios de Tucumán, impulsada por la Federación Económica de Tucumán.", estado:"now" },
  { fecha:"2026", tipo:"Proyecto", titulo:"Foja", proyecto:"foja", texto:"Sistema de gestión para estudios jurídicos (antes Legal Management System) con ASP.NET Core Web API, Entity Framework Core, PostgreSQL y React + Vite." },
  { fecha:"2026", tipo:"Proyecto", titulo:"Reed renovado", proyecto:"reed", texto:"Nueva versión de Reed: tienda online de ropa con pago por Mercado Pago, un diseñador de remeras con vista previa y precio al instante, y un panel para productos, stock y pedidos." },
  { fecha:"2025", tipo:"Formación", titulo:"Carrera DevOps", cert:"aws", texto:"Academia Desafío Latam · 80 horas. Infraestructura en la nube con AWS, CI/CD y automatización. Aprobada con certificado." },
  { fecha:"2024", tipo:"Proyecto", titulo:"Morandi & Asociados", proyecto:"morandi", texto:"Landing para un estudio jurídico, en tres idiomas, con consultas que llegan directo por WhatsApp o mail." },
  { fecha:"2024", tipo:"Proyecto", titulo:"Piaceres", proyecto:"piaceres", texto:"Sitio para un restaurante con carta online, filtro por sucursal según la ubicación y pago con Mercado Pago." },
  { fecha:"2024", tipo:"Formación", titulo:"Entré a la Tecnicatura", texto:"Tecnicatura Universitaria en Programación, UTN: Python, C#, SQL, JavaScript, React y más." },
  { fecha:"2023", tipo:"Formación", titulo:"Formulación y Gestión de Proyectos", cert:"gestion", texto:"Curso de la Universidad Tecnológica Nacional, aprobado con certificado: cómo plantear, planificar y gestionar un proyecto." },
  { fecha:"2023", tipo:"Proyecto", titulo:"Reed", proyecto:"reed", texto:"Catálogo de productos dinámico con registro, inicio de sesión y seguridad basada en tokens." },
  { fecha:"2023", tipo:"Formación", titulo:"Full Stack Web Developer", cert:"fullstack", texto:"Curso de 7 meses de la Universidad Tecnológica Nacional, aprobado con certificación. Proyectos en React, Node.js, Express y MongoDB, más diseño en Figma." }
];

/* ---------- CERTIFICADOS: las imágenes van en img/certificados ---------- */
const CERTS = {
  fullstack: { titulo:"Full Stack Web Developer", org:"UTN · Facultad Regional Tucumán · 96 hs cátedra", anio:"2023",
    paginas:["Certificado","Programa"], imgs:["img/certificados/fullstack-1.jpg", "img/certificados/fullstack-2.jpg"] },
  aws: { titulo:"Carrera DevOps", org:"Academia Desafío Latam · 80 horas", anio:"2025",
    paginas:["Certificado"], imgs:["img/certificados/aws-1.jpg"] },
  gestion: { titulo:"Formulación y Gestión de Proyectos", org:"Universidad Tecnológica Nacional · Secretaría de Relaciones Internacionales y Vinculación Tecnológica", anio:"2023",
    paginas:["Certificado"], imgs:["img/certificados/gestion-1.jpg"] }
};

const PROYECTOS = [
  { id:"arsuma", titulo:"ARsuma", destacado:true, link:"https://www.arsuma.com.ar/",
    imgs:["img/proyectos/arsuma-1.jpg", "img/proyectos/arsuma-2.jpg", "img/proyectos/arsuma-3.jpg", "img/proyectos/arsuma-4.jpg"],
    texto:"Red de puntos y premios para comercios de Tucumán, impulsada por la Federación Económica de Tucumán. Los clientes suman puntos con QR y canjean premios; cada comercio tiene su panel y la Federación ve las métricas de toda la red, con alertas y sugerencias de qué hacer.",
    stack:["Puntos con QR","Multi-comercio","Panel de la red","Informes en Excel"] },
  { id:"indira", titulo:"Indira Style · Panel de control", caso:true, imgs:["img/proyectos/indira-1.jpg", "img/proyectos/indira-2.jpg"],
    texto:"Sistema interno para una tienda de ropa de Tucumán, hecho para un cliente real. Stock con código por prenda e importación desde Excel, caja registradora con pagos combinados, señas, caja diaria con cierre y comprobantes en PDF, fichas de clientas, estadísticas con sugerencias de reposición y un calendario de fechas comerciales. Funciona en la computadora del local, sin pagar servidor, con usuarios y permisos, registro de actividad y respaldos automáticos en Google Drive.",
    stack:["React","Node.js","SQLite","Excel · PDF"] },
  { id:"polaris", titulo:"POLARIS", caso:true,
    img:"img/fappe/equipo.jpg", link:"https://github.com/lucianojfernandez11/polaris",
    texto:"Estacionamiento inteligente con ESP32: sensores que detectan cada auto, luces LED que muestran las plazas libres, un tótem con QR en la entrada y un panel con tarifas, socios y recaudación. Proyecto en equipo de 4 integrantes (3 de Programación y 1 de Ingeniería Electrónica), aprobado como Trabajo Final Integrador.",
    stack:["ESP32","ASP.NET Core","React","Three.js"] },
  { id:"foja", titulo:"Foja", caso:true, imgs:["img/proyectos/foja-1.jpg","img/proyectos/foja-2.jpg"], link:"https://foja-juridica.netlify.app/",
    texto:"Sistema de gestión para estudios jurídicos: clientes, casos, seguimiento de tareas y login con tokens. Frontend y backend propios.", stack:["ASP.NET Core","EF Core","PostgreSQL","React"] },
  { id:"morandi", titulo:"Morandi & Asociados", caso:true, img:"img/proyectos/morandi-1.jpg", link:"https://morandi-asoc.vercel.app/",
    texto:"Landing page para estudios jurídicos: áreas de práctica, equipo, preguntas frecuentes y un formulario que arma la consulta y la envía por WhatsApp o mail. Disponible en español, inglés y portugués.", stack:["React","TypeScript","Tailwind CSS","Vite"] },
  { id:"reed", titulo:"Reed", img:"img/proyectos/reed-2026.jpg", link:"https://reed-project-gilt.vercel.app/",
    texto:"Tienda online de ropa unisex con pago por Mercado Pago o transferencia, envío por zonas y seguimiento del pedido. Tiene un diseñador de remeras donde ves la prenda con tu diseño (de Reed, propio o creado con IA) y el precio al instante, packs para revendedores y un panel para manejar productos, stock y pedidos.",
    stack:["React","Express","MongoDB","Mercado Pago"] },
  { id:"piaceres", titulo:"Piaceres", img:"img/proyectos/piaceres-2.jpg", link:"https://piaceres-resto.vercel.app/",
    texto:"Sitio para un restaurante con carta completa por categorías y buscador, filtro por sucursal según tu ubicación y pedidos para delivery, retiro o en el salón, con pago integrado por Mercado Pago.", stack:["Carta online","Filtro por sucursal","Pedidos","Mercado Pago"] }
];
