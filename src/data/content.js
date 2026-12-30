import carouselHair from "../assets/div.load-iframe-1ea296115ba1bf69c9fd58953a7491be3173bd9f0e10005d8a9c4f386f7e7b7108e4de85b65857a63b42191aab2ebfc00e6fad484.png";
import carouselMassage from "../assets/div.load-iframe-1ea296115ba1bf69c9fd58953a7491be3173bd9f0e10005d8a9c4f386f7e7b7108e4de85b65857a63b42191aab2ebfc00e6fa (1).png";
import carouselEyewear from "../assets/div.load-iframe-1ea296115ba1bf69c9fd58953a7491be3173bd9f0e10005d8a9c4f386f7e7b7108e4de85b65857a63b42191aab2ebfc00e6fa (2).png";
import carouselCar from "../assets/div.load-iframe-1ea296115ba1bf69c9fd58953a7491be3173bd9f0e10005d8a9c4f386f7e7b7108e4de85b65857a63b42191aab2ebfc00e6fa (3).png";
import stripe from "../assets/Item_margin.png";
import square from "../assets/Item.png";
import zapier from "../assets/Item (1).png";
import paypal from "../assets/Item_margin (1).png";
import google from "../assets/Item_margin (2).png";

export const slides = [
  {
    image: carouselHair,
    price: "10:15 AM",
    label: "Corte de cabelo",
    color: "#4e7e9a",
  },
  {
    image: carouselMassage,
    price: "12:30 PM",
    label: "Massagem",
    color: "#3f4d74",
  },
  {
    image: carouselEyewear,
    price: "2:00 PM",
    label: "Consulta",
    color: "#547792",
  },
  {
    image: carouselCar,
    price: "4:30 PM",
    label: "Ajuste de lentes",
    color: "#272d3a",
  },
];

export const segments = [
  { title: "Education and Tutoring", image: carouselHair },
  { title: "Financial, Public and Legal Services", image: carouselMassage },
  { title: "Pet Care and Grooming", image: carouselEyewear },
  { title: "Automotive and Maintenance", image: carouselCar },
];

export const benefits = [
  [
    "Manage everything",
    "Sync calendars, control staff permissions, and work on the go with our mobile app.",
  ],
  [
    "Accept online payments",
    "Use trusted payment processors, invoices, and multiple payment options like tips and deposits.",
  ],
  [
    "Increase revenue",
    "With gift certificates, packages, memberships, or group classes. Upsell with add-ons.",
  ],
  [
    "Feel confident",
    "Knowing client information is private with built-in HIPAA compliance.",
  ],
  [
    "Reduce no-shows",
    "By sending automated email or SMS notifications and vaulting credit cards to enforce late fees.",
  ],
  [
    "Impress clients",
    "By offering virtual appointments. Send personalized intake forms and store client details.",
  ],
  [
    "Get booked",
    "Through social media, email, or your website. Build a beautiful web presence with Squarespace.",
  ],
  [
    "Customize everything",
    "To match your brand experience and limit how and when clients book.",
  ],
];

export const integrations = [
  { name: "Stripe", image: stripe, bg: "#635bff", fg: "#fff" },
  { name: "Square", image: square, bg: "#f1f5fa", fg: "#16202a" },
  { name: "Zapier", image: zapier, bg: "#101010", fg: "#fff" },
  { name: "PayPal", image: paypal, bg: "#ffd84d", fg: "#263b77" },
  { name: "Google Analytics", image: google, bg: "#f5f7fa", fg: "#4285f4" },
];

export const footerColumns = [
  {
    title: "Produto",
    links: ["Agendamento", "Pagamentos", "Marca", "Integrações"],
  },
  { title: "Suporte", links: ["Central de ajuda", "Contato", "Status"] },
  { title: "Empresa", links: ["Sobre", "Carreiras", "Blog"] },
];
