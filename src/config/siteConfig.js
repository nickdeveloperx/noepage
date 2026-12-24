/*
  Configuración central del sitio.
  Edita este archivo para cambiar datos de contacto, WhatsApp,
  enlaces de Canva y textos globales sin tocar los componentes.
*/

export const siteConfig = {
  name: "tiendas blue",
  tagline: "Agencia digital integral",
  description:
    "Diseñamos, desarrollamos y conectamos soluciones digitales para empresas que buscan crecer, automatizar procesos y destacar en el entorno digital.",

  contact: {
    email: "soporte@tiendasblue.com",
    phone: "+51 986 069 517",
    whatsapp: {
      // Número en formato internacional, sin "+" ni espacios.
      number: "51986069517",
      message:
        "Hola, vengo desde su sitio web y me gustaría recibir información sobre sus servicios.",
    },
    location: "Ciudad de Lima, Perú — Atención remota en toda Latinoamérica",
  },

  canva: {
    /*
      Para mostrar un diseño de Canva:
      1. En Canva, abre el diseño y pulsa "Compartir" → "Más" → "Insertar".
      2. Copia el enlace de inserción (embed link).
      3. Pégalo en uno de los bloques de abajo.
      Los bloques sin enlace no se muestran en la página.
    */
    enabled: true,
    heading: "Nuestras piezas creativas",
    subheading:
      "Presentaciones y piezas promocionales diseñadas por nuestro equipo creativo.",
    items: [
      {
        id: "promocionales",
        title: "Piezas promocionales",
        description:
          "Selección de piezas gráficas para campañas en redes sociales.",
        embedUrl: "",
      },
      {
        id: "presentacion",
        title: "Presentación corporativa",
        description:
          "Presentación con nuestra propuesta de valor y forma de trabajo.",
        embedUrl: "",
      },
    ],
  },
};

export const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp.number}?text=${encodeURIComponent(
  siteConfig.contact.whatsapp.message,
)}`;
