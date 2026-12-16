export interface NavItem { label: string; anchor: string; }
export interface ProgramItem { time: string; label: string; }
export interface ProgramDay { id: string; dayLabel: string; title: string; subtitle: string; items: ProgramItem[]; }
export interface Activity { title: string; image: string; alt: string; gallery?: { image: string; alt: string }[]; }
export interface Artist { name: string; origin: string; description: string; image: string; alt: string; }
export interface PriceItem { label: string; price: string; }
export interface SocialLink { label: string; handle: string; url: string; icon: "instagram" | "facebook" | "mail"; }

export interface SiteContent {
  brand: { name: string; tagline: string; badge: string; logo: string; logoAlt: string; };
  nav: NavItem[];
  hero: { line1: string; line2: string; line2Accent: string; description: string; description2: string; date: string; location: string; ctaPrimary: { label: string; anchor: string }; ctaSecondary: { label: string; anchor: string }; tagline: string; backgroundImage: string; backgroundAlt: string; };
  festival: { label: string; title: string; titleAccent: string; intro1: string; intro2: string; visionTitle: string; visionText: string; valuesTitle: string; values: string[]; image: string; imageAlt: string; };
  programme: { label: string; title: string; days: ProgramDay[]; };
  activites: { label: string; title: string; items: Activity[]; };
  artistes: { label: string; title: string; intro1: string; intro2: string; items: Artist[]; };
  infos: { label: string; title: string; dates: string; lieu: string; lieuNote: string; horaires: string; prices: PriceItem[]; note: string; };
  contact: { label: string; title: string; intro1: string; intro2: string; email: string; socials: SocialLink[]; closing: string; };
  footer: { copyright: string; disclaimer: string; };
}

export const CONTENT: SiteContent = {
  brand: {
    name: "URBAN'Z",
    tagline: "SEE YOU AT URBAN’Z!",
    badge: "Site officiel",
    logo: "images/logo.png",
    logoAlt: "Logo URBAN'Z",
  },
  nav: [
    { label: "ACCUEIL", anchor: "accueil" },
    { label: "LE FESTIVAL", anchor: "festival" },
    { label: "PROGRAMME", anchor: "programme" },
    { label: "ACTIVITÉS", anchor: "activites" },
    { label: "ARTISTES", anchor: "artistes" },
    { label: "INFOS PRATIQUES", anchor: "infos" },
    { label: "CONTACT", anchor: "contact" },
  ],
  hero: {
    line1: "BREAK THE LIMITS.",
    line2: "FEEL THE ",
    line2Accent: "CULTURE.",
    description: "URBAN'Z est un festival dédié à la street dance et à la culture urbaine.",
    description2: "Pendant trois jours, danseurs, artistes, passionnés et curieux se retrouvent pour partager leur énergie, découvrir de nouvelles disciplines et exprimer leur créativité.",
    date: "11 — 13 AOÛT 2027",
    location: "LA MARSA, TUNIS",
    ctaPrimary: { label: "DÉCOUVRIR LE PROGRAMME", anchor: "programme" },
    ctaSecondary: { label: "REJOINDRE LE MOUVEMENT", anchor: "contact" },
    tagline: "JOIN THE MOVEMENT.",
    backgroundImage: "images/hero.jpg",
    backgroundAlt: "Danseurs de street dance au festival URBAN'Z",
  },
  festival: {
    label: "LE FESTIVAL",
    title: "MORE THAN A FESTIVAL.",
    titleAccent: "IT'S A MOVEMENT.",
    intro1: "URBAN'Z est un espace de rencontre et d'expression autour de la culture urbaine.",
    intro2: "À travers la danse, le graffiti, la musique et les performances artistiques, le festival encourage les jeunes à dépasser leurs limites, à affirmer leur identité et à partager leur passion.",
    visionTitle: "Notre vision",
    visionText: "Créer un espace ouvert où chacun peut s'exprimer librement, découvrir de nouvelles formes d'art et trouver sa place.",
    valuesTitle: "Nos valeurs",
    values: ["Liberté d'expression", "Dépassement de soi", "Créativité", "Partage et solidarité", "Authenticité"],
    image: "images/festival.jpg",
    imageAlt: "Ambiance et culture urbaine au festival URBAN'Z",
  },
  programme: {
    label: "PROGRAMME",
    title: "THREE DAYS. THREE EXPERIENCES.",
    days: [
      {
        id: "day1",
        dayLabel: "DAY 01",
        title: "DISCOVER THE STREET",
        subtitle: "Découverte et ouverture",
        items: [
          { time: "14h00 – 15h00", label: "Accueil et ouverture du festival" },
          { time: "15h00 – 16h00", label: "Visite des espaces et présentation du programme" },
          { time: "16h00 – 17h30", label: "Workshops découverte : Hip-hop, Breaking, Popping, Freestyle" },
          { time: "17h30 – 18h30", label: "Démonstrations de danse" },
          { time: "18h30 – 19h30", label: "Performance live de graffiti / street art" },
          { time: "19h30 – 20h30", label: "DJ set et animation musicale" },
          { time: "20h30 – 22h00", label: "Opening show" },
        ],
      },
      {
        id: "day2",
        dayLabel: "DAY 02",
        title: "JOIN THE MOVEMENT",
        subtitle: "Participation et création",
        items: [
          { time: "14h00 – 14h30", label: "Accueil et DJ set" },
          { time: "14h30 – 16h00", label: "Dance workshops : débutants et confirmés" },
          { time: "16h00 – 17h00", label: "Workshop graffiti, customisation et streetwear" },
          { time: "17h00 – 18h00", label: "Open stage : jeunes talents" },
          { time: "18h00 – 18h45", label: "Dance challenge ouvert au public" },
          { time: "18h45 – 19h30", label: "Beatbox, freestyle et performances musicales" },
          { time: "19h30 – 20h30", label: "Showcase / concert d'un artiste invité" },
          { time: "20h30 – 22h00", label: "Crew battle et animations du public" },
        ],
      },
      {
        id: "day3",
        dayLabel: "DAY 03",
        title: "OWN THE STAGE",
        subtitle: "Compétition et finale",
        items: [
          { time: "14h00 – 15h00", label: "Accueil et inscriptions aux dernières activités" },
          { time: "15h00 – 16h00", label: "Finales des battles débutants et amateurs" },
          { time: "16h00 – 17h00", label: "Performances des danseurs invités" },
          { time: "17h00 – 18h30", label: "Grande finale du battle" },
          { time: "18h30 – 19h00", label: "Vote du public et délibération du jury" },
          { time: "19h00 – 20h00", label: "Performance collective" },
          { time: "20h00 – 20h45", label: "Remise des prix" },
          { time: "20h45 – 22h00", label: "DJ set et cérémonie de clôture" },
        ],
      },
    ],
  },
  activites: {
    label: "ACTIVITÉS",
    title: "FEEL THE ENERGY.",
    items: [
      { title: "STREET DANCE", image: "images/activite-dance.jpg", alt: "Danseurs de street dance en performance" },
      { title: "GRAFFITI & STREET ART", image: "images/activite-graffiti.jpg", alt: "Artiste réalisant une œuvre de graffiti street art" },
      { title: "DJ SET & MUSIC", image: "images/activite-dj.jpg", alt: "DJ en set lors d'un événement urbain" },
      {
        title: "LIVE PERFORMANCES",
        image: "images/activite-live-1.jpg",
        alt: "Performance live sur scène au festival",
        gallery: [
          { image: "images/activite-live-1.jpg", alt: "Performance live sur scène au festival" },
          { image: "images/activite-live-2.jpg", alt: "Artistes en performance live devant le public" },
          { image: "images/activite-live-3.jpg", alt: "Show live et ambiance du festival" },
          { image: "images/activite-live-4.jpg", alt: "Performance live et énergie du public" },
        ],
      },
    ],
  },
  artistes: {
    label: "ARTISTES",
    title: "MEET THE ARTISTS.",
    intro1: "Découvrez les artistes, danseurs, crews et DJs qui feront vibrer URBAN'Z.",
    intro2: "Des talents émergents aux invités spéciaux, chacun apporte son énergie et sa signature à la scène urbaine.",
    items: [
      { name: "Willis", origin: "France", description: "Hip-hop dancer who took the Red Bull Dance Your Style World Final crown in Zurich in 2026.", image: "images/artiste-willis.jpg", alt: "Portrait du danseur hip-hop Willis" },
      { name: "Les Twins", origin: "Larry & Laurent Bourgeois", description: "French twin brothers famous worldwide for high-speed hip-hop and new-style movement.", image: "images/artiste-lestwins.jpg", alt: "Les Twins, Larry et Laurent Bourgeois, danseurs hip-hop" },
      { name: "Ashley Banjo", origin: "Diversity (UK)", description: "Leader of the UK street dance group Diversity, which won Britain's Got Talent in 2009.", image: "images/artiste-ashley-banjo.jpg", alt: "Ashley Banjo, leader du groupe de street dance Diversity" },
    ],
  },
  infos: {
    label: "INFOS PRATIQUES",
    title: "PLAN YOUR VISIT.",
    dates: "11, 12 et 13 août 2027",
    lieu: "La Marsa, Tunis",
    lieuNote: "Adresse exacte à confirmer.",
    horaires: "14h00 — 22h00",
    prices: [
      { label: "Pass 1 jour", price: "10 DT" },
      { label: "Pass 3 jours", price: "25 DT" },
      { label: "Tarif étudiant – 1 jour", price: "7 DT" },
      { label: "Tarif étudiant – 3 jours", price: "18 DT" },
      { label: "Enfant de moins de 12 ans", price: "Gratuit" },
    ],
    note: "Consultez le programme avant votre visite et suivez nos réseaux sociaux pour les dernières actualités.",
  },
  contact: {
    label: "CONTACT",
    title: "LET'S CONNECT.",
    intro1: "Une question sur le festival ? Envie de participer, de proposer une collaboration ou de rejoindre le mouvement ?",
    intro2: "Contactez l'équipe URBAN'Z.",
    email: "urbanz.contact@gmail.com",
    socials: [
      { label: "Instagram", handle: "@urbanzfestival", url: "https://www.instagram.com/urbanzfestival", icon: "instagram" },
      { label: "Facebook", handle: "@urbanzfestival", url: "https://www.facebook.com/urbanzfestival", icon: "facebook" },
    ],
    closing: "SEE YOU AT URBAN'Z!",
  },
  footer: {
    copyright: "© 2027 URBAN'Z. Tous droits réservés.",
    disclaimer: "Projet académique, événement fictif.",
  },
};
