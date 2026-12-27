/**
 * NORTHSIDE — Configuración centralizada del negocio
 *
 * Editá este archivo para actualizar el número de WhatsApp, la dirección exacta,
 * los horarios, las redes sociales y la lista de servicios/precios sin tocar el HTML.
 */

window.NORTHSIDE_CONFIG = {
  businessName: 'NORTHSIDE',
  city: 'Mar del Plata, Argentina',

  // Formato internacional solo dígitos: 549 + código de área (223 para MDP) + número.
  // REEMPLAZAR por el número real de WhatsApp del local.
  whatsappNumber: '5492230000000',
  phoneDisplay: '+54 9 223 000-0000',

  // Dirección de referencia editable
  addressShort: 'Zona Güemes · Mar del Plata',
  addressLine1: 'Calle de ejemplo 1234, Zona Güemes',
  addressLine2: 'Mar del Plata, Buenos Aires',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Zona+Guemes+Mar+del+Plata+Argentina',

  // Instagram editable
  instagramHandle: '@northside.mdp',
  instagramUrl: 'https://www.instagram.com/',

  // Horarios
  hoursSummary: 'Mar a Sáb · 10:00 – 20:30',
  hoursSchedule: [
    { day: 'Martes a Viernes', time: '10:00 – 20:30' },
    { day: 'Sábados', time: '09:30 – 20:00' },
    { day: 'Domingos y Lunes', time: 'Cerrado' },
  ],

  // Servicios y precios referenciales (ARS)
  services: [
    {
      id: 'corte-clasico',
      category: 'cabello',
      name: 'Corte Clásico',
      duration: '40 min',
      price: '$14.000',
      description: 'Corte a tijera y/o máquina con asesoramiento según tus facciones, lavado suave y terminación natural.',
    },
    {
      id: 'corte-fade',
      category: 'cabello',
      name: 'Corte Fade / Degradé',
      duration: '45 min',
      price: '$15.500',
      description: 'Low, mid o high fade con transiciones limpias, contorno prolijo a navaja y peinado con producto mate.',
    },
    {
      id: 'corte-tijera',
      category: 'cabello',
      name: 'Corte Editorial a Tijera',
      duration: '50 min',
      price: '$17.000',
      description: 'Trabajo artesanal de textura y caída para cabellos medios o largos, pensado para mantener la forma semanas.',
    },
    {
      id: 'arreglo-barba',
      category: 'barba',
      name: 'Arreglo & Perfilado de Barba',
      duration: '30 min',
      price: '$11.000',
      description: 'Diseño y rebaje simétrico, líneas definidas a navaja, aceite hidratante y bálsamo calmante.',
    },
    {
      id: 'ritual-afeitado',
      category: 'barba',
      name: 'Afeitado con Toalla Caliente',
      duration: '35 min',
      price: '$12.500',
      description: 'Ritual clásico con toallas calientes aromáticas, espuma densa aplicada con brocha y cierre con toalla fría.',
    },
    {
      id: 'combo-northside',
      category: 'combos',
      name: 'Corte + Barba Completo',
      duration: '65 min',
      price: '$23.000',
      description: 'Nuestro servicio insignia: corte a elección más arreglo y perfilado de barba con terminación a navaja.',
    },
    {
      id: 'combo-ritual',
      category: 'combos',
      name: 'Corte + Ritual Toalla Caliente',
      duration: '75 min',
      price: '$25.500',
      description: 'Experiencia integral de corte personalizado y afeitado o perfilado con toallas calientes.',
    },
  ],

  // Fotografías de la galería (usadas en el lightbox)
  gallery: [
    { src: 'assets/images/gallery-beard.jpg', caption: 'Perfilado y diseño de barba' },
    { src: 'assets/images/gallery-fade.jpg', caption: 'Acabado taper fade moderno' },
    { src: 'assets/images/gallery-towel.jpg', caption: 'Ritual de toalla caliente' },
    { src: 'assets/images/gallery-lounge.jpg', caption: 'Sala de espera minimalista' },
    { src: 'assets/images/gallery-station.jpg', caption: 'Estaciones de barbería' },
  ],
};
