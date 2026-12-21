// Fuente única de verdad para contacto y enlaces (datos verificados).
// Los enlaces pendientes de confirmar se dejan en null y la UI los oculta.

export const profile = {
  name: 'Wilberth Adair Martínez Puc',
  location: 'Chetumal, Quintana Roo, México',
  email: 'wilberthmtzpuc@gmail.com',
  phone: '+52 983 190 28 58',
  whatsapp: 'https://wa.me/529831902858',
  github: 'https://github.com/Wilberth08-maker',
}

export const whatsappAsesorias =
  'https://wa.me/529831902858?text=Hola%20Wilberth%2C%20vi%20tu%20flyer%20de%20asesor%C3%ADas%20de%20Matem%C3%A1ticas%20y%20F%C3%ADsica%20y%20me%20gustar%C3%ADa%20pedir%20informes.'

const gh = (repo) => `https://github.com/Wilberth08-maker/${repo}`

export const links = {
  permealab: null, // TODO: URL de la app en Vercel (pendiente de confirmar)
  simulador: null, // TODO: repo/demo del Simulador 3D (pendiente)
  ingeterra: { youtube: null, tiktok: null, instagram: null }, // TODO
  chatgptFront: gh('cloneChatGPT'),
  chatgptBack: gh('backend-clone-chagGPT'),
  airbnb: gh('Modulo-4.-Introduccion-a-React'),
  trelloFront: gh('Modulo-3.-Desarrollo-avanzado-en-JavaScript'),
  trelloApi: gh('API'),
}
