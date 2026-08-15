// Datos globales del sitio, disponibles en todas las plantillas como {{ site.* }}
//
// IMPORTANTE — antes de publicar en producción, reemplaza los valores marcados
// como TODO por los datos reales (dominio propio, redes sociales reales,
// Publisher ID de AdSense, email de contacto real, datos legales reales).
const redes = {
  instagram: "#",
  tiktok: "#",
  facebook: "#",
};

export default {
  nombre: "Ritmo Latino Guide",
  eslogan: "La guía independiente de música y ocio nocturno latino en Canarias",
  descripcion:
    "Guías, historia y consejos sobre salsa, bachata, reguetón y la cultura de ocio nocturno latino en Gran Canaria y el resto de Canarias.",
  idioma: "es",
  region: "Canarias, España",

  // TODO: sustituye por el dominio real una vez comprado/desplegado.
  url: "https://www.ritmolatinoguide.example",

  // TODO: crea estas cuentas y sustituye los enlaces "#" en nav/footer.
  redes,
  // Solo incluye en sameAs las redes que ya tengan una URL real (no "#").
  redesSameAs: Object.values(redes).filter((u) => u && u !== "#"),

  // TODO: rellena con tu email real de contacto (o usa el formulario de /contacto/).
  emailContacto: "hola@ritmolatinoguide.example",

  // TODO: pega aquí tu Publisher ID real de Google AdSense cuando te aprueben la cuenta.
  // Formato: "ca-pub-XXXXXXXXXXXXXXXX"
  adsensePublisherId: "",
  // Se deriva automáticamente para usar en ads.txt (formato "pub-XXXX", sin "ca-").
  get adsensePublisherIdShort() {
    return this.adsensePublisherId.replace(/^ca-/, "");
  },

  // Datos para las páginas legales — TODO: sustituye por tu titularidad real
  // (persona física, autónomo o sociedad) antes de publicar.
  legal: {
    titular: "[NOMBRE DEL TITULAR PENDIENTE]",
    identificacionFiscal: "[NIF/CIF PENDIENTE]",
    emailProteccionDatos: "privacidad@ritmolatinoguide.example",
  },

  autor: {
    nombre: "Redacción Ritmo Latino Guide",
    descripcion:
      "Equipo editorial aficionado a la música y el baile latino, sin afiliación con ninguna discoteca o sala concreta.",
  },
};
