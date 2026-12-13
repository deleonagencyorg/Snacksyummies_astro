/**
 * Barrier para centralizar todos los assets que se utilizan en la aplicación
 * Las dimensiones y estilos se definen en los componentes donde se utilizan
 */

// Base URL del bucket de S3
const S3_BASE_URL = 'https://snack.yummiespromociones.com/snacksyummies';

// Interfaz básica para assets
export interface Asset {
  url: string;
  alt?: string;
}

export const generalAssets = {
  locationIcon: `${S3_BASE_URL}/iconmap.svg`,
  phoneIcon: `${S3_BASE_URL}/iconphone.svg`,
  emailIcon: `${S3_BASE_URL}/iconemail.svg`,
  timeIcon: `${S3_BASE_URL}/iconsizes.svg`,
  coronaIcon: `${S3_BASE_URL}/corona.webp`,
};

// Interfaz para enlaces de redes sociales
export interface SocialLink {
  name: string;
  url: string;
  iconUrl: string; // Asumimos que siempre habrá un iconUrl basado en el Header
  alt?: string; // Opcional, para accesibilidad
}

// Logos
export const logos = {
  principal: {
    url: `${S3_BASE_URL}/Logo_SnacksYummies.svg`,
    alt: 'Snacks Yummies'
  },
  yummiPops: {
    url: 'https://snack.yummiespromociones.com/SnacksyummiesAssets/Yummi-pops-3.webp',
    alt: 'YummiPops'
  },
  operacionSonrisa: {
    url: `${S3_BASE_URL}/operacion-sonrisa-logo.svg`,
    alt: 'Operación Sonrisa Honduras'
  }
};


// Chips flotantes del Home, en el orden en que se colocan en la página
export const HOME_CHIP_IMAGES = [
  `${S3_BASE_URL}/taqueritos-chip1.webp`,
  `${S3_BASE_URL}/taqueritos-chip2.webp`,
  `${S3_BASE_URL}/zibas-chip3.webp`,
  `${S3_BASE_URL}/zambos-chip4.webp`,
  `${S3_BASE_URL}/ranchitas-chip1.webp`,
  `${S3_BASE_URL}/yummimix-chip1.webp`,
];

// Enlaces de Redes Sociales
// Asegúrate de que las URLs de los iconos sean correctas y existan en tu S3_BASE_URL o donde los alojes.
export const socialMediaIconUrls = {
  facebook: `${S3_BASE_URL}/icons8-facebook.svg`,
  instagram: `${S3_BASE_URL}/icons8-instagram.svg`,
  tiktok: `${S3_BASE_URL}/icons8-tiktok.svg`,
};
  // Añade más redes si es necesario