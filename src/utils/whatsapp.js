const phoneNumber = "14434091038";
const defaultMessage =
  "Hi, I'd like help with the services Sheya Solutions LLC offers.";

export const whatsappLink = (message = defaultMessage) =>
  `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_URL = whatsappLink();
