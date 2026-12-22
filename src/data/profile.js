// Fuente única de verdad para contacto y enlaces (datos verificados).
// Los enlaces pendientes de confirmar se dejan en null y la UI los oculta.

export const profile = {
  name: 'Wilberth Adair Martínez Puc',
  location: 'Chetumal, Quintana Roo, México',
  email: 'wilberthmtzpuc@gmail.com',
  academicEmail: 'L24390081@chetumal.tecnm.mx',
  phone: '+52 983 190 28 58',
  whatsapp: 'https://wa.me/529831902858',
  github: 'https://github.com/Wilberth08-maker',
  linkedin: 'https://www.linkedin.com/in/wilberth-adair-mart%C3%ADnez-puc-78b111386',
  // CV actual: enfocado en desarrollo de software (frontend). Reemplazar el PDF cuando haya uno de ingeniería.
  cv: '/cv/wilberth-martinez-puc-cv-desarrollo.pdf',
}

export const whatsappAsesorias =
  'https://wa.me/529831902858?text=Hola%20Wilberth%2C%20vi%20tu%20flyer%20de%20asesor%C3%ADas%20de%20Matem%C3%A1ticas%20y%20F%C3%ADsica%20y%20me%20gustar%C3%ADa%20pedir%20informes.'

const gh = (repo) => `https://github.com/Wilberth08-maker/${repo}`

export const links = {
  permealabApp: 'https://permealab.vercel.app/',
  permealabRepo: gh('PermeaLab'),
  simulador: null, // En desarrollo · lanzamiento próximo en Steam (sin enlace público aún)
  simuladorVideo: null, // Video promocional: URL de YouTube o '/video/simulador.mp4' (en public/)
  ingeterra: {
    youtube: 'https://www.youtube.com/@IngeTerra',
    tiktok: 'https://www.tiktok.com/@ingeterra',
    instagram: 'https://www.instagram.com/ing_terra',
  },
  bajarequeCartel: '/docs/bajareque-cartel.pdf', // cartel 60×90 cm (PDF, metadatos limpios)
  intbauVideo: 'https://www.youtube.com/watch?v=nTsUx2Z7N6Q', // video oficial del proyecto (no es del autor)
  chatgptApp: 'https://clone-chat-gpt-beta.vercel.app/',
  chatgptFront: gh('cloneChatGPT'),
  chatgptBack: gh('backend-clone-chagGPT'),
  airbnbApp: 'https://clon-airbnb-tau.vercel.app/',
  airbnb: gh('Modulo-4.-Introduccion-a-React'),
  trelloApi: gh('API'),
}
