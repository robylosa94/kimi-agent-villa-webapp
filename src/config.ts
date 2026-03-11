// =============================================================================
// Villa Template Configuration
// =============================================================================
// All site content is configured here. Components render nothing when their
// primary config fields are empty strings or empty arrays.
// =============================================================================

// -----------------------------------------------------------------------------
// Site Config
// -----------------------------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
  keywords: string;
  ogImage: string;
  canonical: string;
}

export const siteConfig: SiteConfig = {
  title: "Villa Serenità | Luxury Retreat in Tuscany",
  description: "Experience unparalleled luxury at Villa Serenità, an exclusive estate nestled in the heart of Tuscany. Discover world-class accommodations, gourmet dining, and breathtaking vineyard views.",
  language: "en",
  keywords: "luxury villa, tuscany retreat, exclusive estate, vineyard resort, luxury accommodation, italian villa",
  ogImage: "/images/og-image.jpg",
  canonical: "https://villaserenita.com",
};

// -----------------------------------------------------------------------------
// Navigation Config
// -----------------------------------------------------------------------------
export interface NavDropdownItem {
  name: string;
  href: string;
}

export interface NavLink {
  name: string;
  href: string;
  icon: string;
  dropdown?: NavDropdownItem[];
}

export interface NavigationConfig {
  brandName: string;
  brandSubname: string;
  tagline: string;
  navLinks: NavLink[];
  ctaButtonText: string;
}

export const navigationConfig: NavigationConfig = {
  brandName: "Villa",
  brandSubname: "Serenità",
  tagline: "Luxury Living Redefined",
  navLinks: [
    { name: "Home", href: "#hero", icon: "Home" },
    { name: "Suites", href: "#suites", icon: "Grape" },
    { name: "Experience", href: "#experience", icon: "Users" },
    { name: "Stories", href: "#stories", icon: "Newspaper" },
    { name: "Heritage", href: "#heritage", icon: "BookOpen" },
    { name: "Contact", href: "#contact", icon: "Mail" },
  ],
  ctaButtonText: "Book Your Stay",
};

// -----------------------------------------------------------------------------
// Preloader Config
// -----------------------------------------------------------------------------
export interface PreloaderConfig {
  brandName: string;
  brandSubname: string;
  yearText: string;
}

export const preloaderConfig: PreloaderConfig = {
  brandName: "Villa Serenità",
  brandSubname: "Tuscany",
  yearText: "Est. 1892",
};

// -----------------------------------------------------------------------------
// Hero Config
// -----------------------------------------------------------------------------
export interface HeroStat {
  value: number;
  suffix: string;
  label: string;
}

export interface HeroConfig {
  scriptText: string;
  mainTitle: string;
  ctaButtonText: string;
  ctaTarget: string;
  stats: HeroStat[];
  decorativeText: string;
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  scriptText: "Welcome to Paradise",
  mainTitle: "Where Luxury\nMeets Nature",
  ctaButtonText: "Explore Our Estate",
  ctaTarget: "#suites",
  stats: [
    { value: 130, suffix: "+", label: "Years of Heritage" },
    { value: 12, suffix: "", label: "Luxury Suites" },
    { value: 85, suffix: "ha", label: "Private Estate" },
  ],
  decorativeText: "Tuscany • Italy",
  backgroundImage: "/images/hero-villa.jpg",
};

// -----------------------------------------------------------------------------
// Wine Showcase Config (adapted for Villa Suites)
// -----------------------------------------------------------------------------
export interface Wine {
  id: string;
  name: string;
  subtitle: string;
  year: string;
  image: string;
  filter: string;
  glowColor: string;
  description: string;
  tastingNotes: string;
  alcohol: string;
  temperature: string;
  aging: string;
}

export interface WineFeature {
  icon: string;
  title: string;
  description: string;
}

export interface WineQuote {
  text: string;
  attribution: string;
  prefix: string;
}

export interface WineShowcaseConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  wines: Wine[];
  features: WineFeature[];
  quote: WineQuote;
}

export const wineShowcaseConfig: WineShowcaseConfig = {
  scriptText: "Our Accommodations",
  subtitle: "EXQUISITE SUITES",
  mainTitle: "Luxury Beyond Imagination",
  wines: [
    {
      id: "master",
      name: "Master Villa",
      subtitle: "The Crown Jewel",
      year: "1892",
      image: "/images/suite-master.png",
      filter: "",
      glowColor: "bg-amber-600/20",
      description: "Our most prestigious suite spans 400 square meters across two floors, featuring a private infinity pool, personal butler service, and panoramic views of the Tuscan countryside.",
      tastingNotes: "Renaissance-inspired décor with hand-painted ceilings",
      alcohol: "4 Bedrooms",
      temperature: "Private Pool",
      aging: "Butler Service",
    },
    {
      id: "garden",
      name: "Garden Suite",
      subtitle: "Nature's Embrace",
      year: "2020",
      image: "/images/suite-garden.png",
      filter: "brightness(1.1) sepia(0.1) hue-rotate(10deg)",
      glowColor: "bg-emerald-600/20",
      description: "Surrounded by our Italian rose gardens, this ground-floor suite offers direct garden access, an outdoor jacuzzi, and floor-to-ceiling windows that blur the line between indoors and nature.",
      tastingNotes: "Botanical themes with natural wood accents",
      alcohol: "2 Bedrooms",
      temperature: "Garden Access",
      aging: "Outdoor Jacuzzi",
    },
    {
      id: "vineyard",
      name: "Vineyard Loft",
      subtitle: "Among the Vines",
      year: "2018",
      image: "/images/suite-vineyard.png",
      filter: "brightness(1.15) sepia(0.2) hue-rotate(-10deg)",
      glowColor: "bg-purple-600/20",
      description: "Perched above our historic vineyards, this romantic loft features exposed wooden beams, a private terrace for sunset wine tastings, and an open-concept living space.",
      tastingNotes: "Rustic elegance with vineyard-inspired details",
      alcohol: "1 Bedroom",
      temperature: "Wine Terrace",
      aging: "Sunset Views",
    },
  ],
  features: [
    {
      icon: "Wine",
      title: "Wine Concierge",
      description: "Personal sommelier to curate your cellar selections",
    },
    {
      icon: "Thermometer",
      title: "Climate Control",
      description: "Smart climate systems for perfect comfort year-round",
    },
    {
      icon: "Clock",
      title: "24/7 Service",
      description: "Round-the-clock staff attending to every need",
    },
    {
      icon: "Sparkles",
      title: "Spa Access",
      description: "Unlimited access to our world-class wellness center",
    },
  ],
  quote: {
    text: "The most extraordinary place I have ever stayed. Every detail is perfection.",
    attribution: "Forbes Travel Guide",
    prefix: "★★★★★",
  },
};

// -----------------------------------------------------------------------------
// Winery Carousel Config (adapted for Estate Experience)
// -----------------------------------------------------------------------------
export interface CarouselSlide {
  image: string;
  title: string;
  subtitle: string;
  area: string;
  unit: string;
  description: string;
}

export interface WineryCarouselConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  locationTag: string;
  slides: CarouselSlide[];
}

export const wineryCarouselConfig: WineryCarouselConfig = {
  scriptText: "Explore Our Estate",
  subtitle: "THE EXPERIENCE",
  mainTitle: "A World of Wonder Awaits",
  locationTag: "Chianti Region, Tuscany",
  slides: [
    {
      image: "/images/experience-vineyard.jpg",
      title: "Historic Vineyards",
      subtitle: "Wine Making Heritage",
      area: "45",
      unit: "hectares",
      description: "Walk through our century-old vineyards where Sangiovese grapes have been cultivated for generations. Join our master vintner for exclusive tastings and harvest experiences.",
    },
    {
      image: "/images/experience-spa.jpg",
      title: "Wellness Sanctuary",
      subtitle: "Rejuvenation & Relaxation",
      area: "2,500",
      unit: "sqm",
      description: "Our award-winning spa offers thermal baths, vinotherapy treatments, and ancient Roman-inspired wellness rituals using grapes from our own harvest.",
    },
    {
      image: "/images/experience-dining.jpg",
      title: "Michelin Dining",
      subtitle: "Culinary Excellence",
      area: "3",
      unit: "Michelin Stars",
      description: "Savor farm-to-table cuisine crafted by Chef Antonio Rossi, featuring ingredients from our organic gardens and paired with estate wines.",
    },
    {
      image: "/images/experience-pool.jpg",
      title: "Infinity Pool",
      subtitle: "Panoramic Views",
      area: "50",
      unit: "meters",
      description: "Our heated infinity pool seems to merge with the Tuscan hills, offering the perfect spot for sunset cocktails and lazy afternoons.",
    },
  ],
};

// -----------------------------------------------------------------------------
// Museum Config (adapted for Heritage/Historical Section)
// -----------------------------------------------------------------------------
export interface TimelineEvent {
  year: string;
  event: string;
}

export interface MuseumTabContent {
  title: string;
  description: string;
  highlight: string;
}

export interface MuseumTab {
  id: string;
  name: string;
  icon: string;
  image: string;
  content: MuseumTabContent;
}

export interface MuseumQuote {
  prefix: string;
  text: string;
  attribution: string;
}

export interface MuseumConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  timeline: TimelineEvent[];
  tabs: MuseumTab[];
  openingHours: string;
  openingHoursLabel: string;
  ctaButtonText: string;
  yearBadge: string;
  yearBadgeLabel: string;
  quote: MuseumQuote;
  founderPhotoAlt: string;
  founderPhoto: string;
}

export const museumConfig: MuseumConfig = {
  scriptText: "Our Legacy",
  subtitle: "HERITAGE & HISTORY",
  mainTitle: "A Story Spanning Centuries",
  introText: "Villa Serenità has stood as a beacon of Tuscan hospitality for over 130 years. From its origins as a noble family's summer residence to its transformation into one of Italy's most exclusive retreats, every stone tells a story.",
  timeline: [
    { year: "1892", event: "Count Alessandro Serenità builds the villa as his family's countryside estate" },
    { year: "1920", event: "The first vineyards are planted, beginning our winemaking legacy" },
    { year: "1955", event: "The villa opens its doors as a boutique hotel for discerning travelers" },
    { year: "2015", event: "Major restoration preserves historic elements while adding modern luxury" },
  ],
  tabs: [
    {
      id: "history",
      name: "Our History",
      icon: "History",
      image: "/images/heritage-history.jpg",
      content: {
        title: "From Private Estate to Luxury Retreat",
        description: "The villa's transformation from a noble family's private residence to a world-renowned luxury destination has been carefully orchestrated to preserve its authentic character while embracing contemporary elegance.",
        highlight: "Original frescoes and architectural elements remain intact",
      },
    },
    {
      id: "architecture",
      name: "Architecture",
      icon: "BookOpen",
      image: "/images/heritage-architecture.jpg",
      content: {
        title: "Renaissance Meets Contemporary Design",
        description: "Our restoration architects spent three years meticulously preserving the villa's Renaissance features while seamlessly integrating modern amenities that today's luxury travelers expect.",
        highlight: "Award-winning restoration by Studio Architetti Firenze",
      },
    },
    {
      id: "awards",
      name: "Recognition",
      icon: "Award",
      image: "/images/heritage-awards.jpg",
      content: {
        title: "Globally Celebrated Excellence",
        description: "Villa Serenità has earned recognition from the world's most prestigious travel publications and organizations, cementing its place among the finest luxury destinations.",
        highlight: "Forbes Five-Star & Relais & Châteaux Member",
      },
    },
  ],
  openingHours: "Check-in: 3:00 PM • Check-out: 12:00 PM",
  openingHoursLabel: "Reservations",
  ctaButtonText: "Plan Your Visit",
  yearBadge: "1892",
  yearBadgeLabel: "Founded",
  quote: {
    prefix: "★★★★★",
    text: "A masterclass in Italian hospitality. The attention to detail is extraordinary.",
    attribution: "Condé Nast Traveler",
  },
  founderPhotoAlt: "Count Alessandro Serenità, founder of the estate",
  founderPhoto: "/images/founder-portrait.png",
};

// -----------------------------------------------------------------------------
// News Config (adapted for Stories & Testimonials)
// -----------------------------------------------------------------------------
export interface NewsArticle {
  id: number;
  image: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface StoryQuote {
  prefix: string;
  text: string;
  attribution: string;
}

export interface StoryTimelineItem {
  value: string;
  label: string;
}

export interface NewsConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  viewAllText: string;
  readMoreText: string;
  articles: NewsArticle[];
  testimonialsScriptText: string;
  testimonialsSubtitle: string;
  testimonialsMainTitle: string;
  testimonials: Testimonial[];
  storyScriptText: string;
  storySubtitle: string;
  storyTitle: string;
  storyParagraphs: string[];
  storyTimeline: StoryTimelineItem[];
  storyQuote: StoryQuote;
  storyImage: string;
  storyImageCaption: string;
}

export const newsConfig: NewsConfig = {
  scriptText: "Latest Stories",
  subtitle: "NEWS & EVENTS",
  mainTitle: "Life at Villa Serenità",
  viewAllText: "View All Stories",
  readMoreText: "Read More",
  articles: [
    {
      id: 1,
      image: "/images/news-harvest.jpg",
      title: "The 2024 Harvest Celebration",
      excerpt: "Join us for our annual grape harvest festival featuring traditional Tuscan cuisine, live music, and exclusive wine tastings.",
      date: "September 15, 2024",
      category: "Events",
    },
    {
      id: 2,
      image: "/images/news-spa.jpg",
      title: "New Wellness Programs Launch",
      excerpt: "Discover our expanded spa menu featuring ancient Roman thermal rituals and personalized wellness journeys.",
      date: "August 28, 2024",
      category: "Wellness",
    },
    {
      id: 3,
      image: "/images/news-awards.jpg",
      title: "Forbes Five-Star Recognition",
      excerpt: "Villa Serenità receives the prestigious Forbes Five-Star award for the third consecutive year.",
      date: "February 10, 2024",
      category: "Awards",
    },
    {
      id: 4,
      image: "/images/news-cooking.jpg",
      title: "Master Chef Series Returns",
      excerpt: "World-renowned chefs join our culinary team for exclusive dining experiences throughout the autumn season.",
      date: "July 22, 2024",
      category: "Dining",
    },
  ],
  testimonialsScriptText: "Guest Experiences",
  testimonialsSubtitle: "TESTIMONIALS",
  testimonialsMainTitle: "What Our Guests Say",
  testimonials: [
    {
      name: "Victoria & James",
      role: "New York, USA",
      text: "Our honeymoon at Villa Serenità exceeded every expectation. The staff anticipated our needs before we even knew them ourselves.",
      rating: 5,
    },
    {
      name: "Hans Müller",
      role: "Munich, Germany",
      text: "I've stayed at luxury properties worldwide, but nothing compares to the authentic warmth and attention to detail here.",
      rating: 5,
    },
    {
      name: "Sophie Laurent",
      role: "Paris, France",
      text: "A slice of paradise. The vineyard tours, the spa, the food—every moment was pure magic. We'll be returning next year.",
      rating: 5,
    },
  ],
  storyScriptText: "Our Philosophy",
  storySubtitle: "THE VILLA STORY",
  storyTitle: "Where Dreams Become Reality",
  storyParagraphs: [
    "At Villa Serenità, we believe that true luxury lies in the details—the way morning light filters through ancient cypress trees, the scent of rosemary from our gardens, the perfect temperature of your evening wine.",
    "Our philosophy centers on creating moments that linger in memory long after departure. Every guest becomes part of our extended family, welcomed into a world where time slows and beauty surrounds.",
  ],
  storyTimeline: [
    { value: "130+", label: "Years of Heritage" },
    { value: "50K+", label: "Happy Guests" },
    { value: "15", label: "Awards Won" },
    { value: "98%", label: "Return Rate" },
  ],
  storyQuote: {
    prefix: "★★★★★",
    text: "The definition of la dolce vita. An experience that touches the soul.",
    attribution: "Travel + Leisure",
  },
  storyImage: "/images/story-villa.jpg",
  storyImageCaption: "The villa at golden hour, surrounded by our historic vineyards",
};

// -----------------------------------------------------------------------------
// Contact Form Config
// -----------------------------------------------------------------------------
export interface ContactInfoItem {
  icon: string;
  label: string;
  value: string;
  subtext: string;
}

export interface ContactFormFields {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  visitDateLabel: string;
  visitorsLabel: string;
  visitorsOptions: string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitText: string;
  submittingText: string;
  successMessage: string;
  errorMessage: string;
}

export interface ContactFormConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  contactInfoTitle: string;
  contactInfo: ContactInfoItem[];
  form: ContactFormFields;
  privacyNotice: string;
  formEndpoint: string;
}

export const contactFormConfig: ContactFormConfig = {
  scriptText: "Get in Touch",
  subtitle: "RESERVATIONS",
  mainTitle: "Begin Your Journey",
  introText: "Let us craft your perfect Tuscan escape. Our reservations team is available to design a bespoke experience tailored to your desires.",
  contactInfoTitle: "Contact Information",
  contactInfo: [
    {
      icon: "MapPin",
      label: "Location",
      value: "Via delle Vigne 42, 53013",
      subtext: "Gaiole in Chianti, Siena, Italy",
    },
    {
      icon: "Phone",
      label: "Phone",
      value: "+39 0577 123 456",
      subtext: "Available 24/7 for reservations",
    },
    {
      icon: "Mail",
      label: "Email",
      value: "stay@villaserenita.com",
      subtext: "We respond within 2 hours",
    },
    {
      icon: "Clock",
      label: "Hours",
      value: "Reservations Office",
      subtext: "Mon-Sun: 8:00 AM - 10:00 PM CET",
    },
  ],
  form: {
    nameLabel: "Full Name",
    namePlaceholder: "Your name",
    emailLabel: "Email Address",
    emailPlaceholder: "your@email.com",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+1 (555) 000-0000",
    visitDateLabel: "Preferred Arrival Date",
    visitorsLabel: "Number of Guests",
    visitorsOptions: ["1 Guest", "2 Guests", "3-4 Guests", "5-6 Guests", "7+ Guests"],
    messageLabel: "Special Requests",
    messagePlaceholder: "Tell us about your dream stay...",
    submitText: "Request Availability",
    submittingText: "Sending...",
    successMessage: "Thank you! Our reservations team will contact you within 24 hours.",
    errorMessage: "Something went wrong. Please try again or call us directly.",
  },
  privacyNotice: "By submitting this form, you agree to our privacy policy. Your information is secure and never shared.",
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
};

// -----------------------------------------------------------------------------
// Footer Config
// -----------------------------------------------------------------------------
export interface SocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface FooterLink {
  name: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterContactItem {
  icon: string;
  text: string;
}

export interface FooterConfig {
  brandName: string;
  tagline: string;
  description: string;
  socialLinks: SocialLink[];
  linkGroups: FooterLinkGroup[];
  contactItems: FooterContactItem[];
  newsletterLabel: string;
  newsletterPlaceholder: string;
  newsletterButtonText: string;
  newsletterSuccessText: string;
  newsletterErrorText: string;
  newsletterEndpoint: string;
  copyrightText: string;
  legalLinks: string[];
  icpText: string;
  backToTopText: string;
  ageVerificationText: string;
}

export const footerConfig: FooterConfig = {
  brandName: "Villa Serenità",
  tagline: "Luxury Living Redefined",
  description: "An exclusive estate in the heart of Tuscany, offering unparalleled luxury accommodations, world-class dining, and unforgettable experiences since 1892.",
  socialLinks: [
    { icon: "Instagram", label: "Instagram", href: "https://instagram.com" },
    { icon: "Facebook", label: "Facebook", href: "https://facebook.com" },
    { icon: "Twitter", label: "Twitter", href: "https://twitter.com" },
    { icon: "Youtube", label: "YouTube", href: "https://youtube.com" },
  ],
  linkGroups: [
    {
      title: "Experience",
      links: [
        { name: "Suites & Rooms", href: "#suites" },
        { name: "Dining", href: "#" },
        { name: "Spa & Wellness", href: "#" },
        { name: "Wine Experiences", href: "#" },
      ],
    },
    {
      title: "Information",
      links: [
        { name: "About Us", href: "#heritage" },
        { name: "Gallery", href: "#" },
        { name: "Gift Cards", href: "#" },
        { name: "Careers", href: "#" },
      ],
    },
  ],
  contactItems: [
    { icon: "MapPin", text: "Via delle Vigne 42, Gaiole in Chianti, Italy" },
    { icon: "Phone", text: "+39 0577 123 456" },
    { icon: "Mail", text: "stay@villaserenita.com" },
  ],
  newsletterLabel: "Subscribe to Our Newsletter",
  newsletterPlaceholder: "Your email address",
  newsletterButtonText: "Subscribe",
  newsletterSuccessText: "Thank you for subscribing!",
  newsletterErrorText: "Please try again.",
  newsletterEndpoint: "https://formspree.io/f/YOUR_NEWSLETTER_ID",
  copyrightText: "© 2024 Villa Serenità. All rights reserved.",
  legalLinks: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  icpText: "",
  backToTopText: "Back to Top",
  ageVerificationText: "",
};

// -----------------------------------------------------------------------------
// Scroll To Top Config
// -----------------------------------------------------------------------------
export interface ScrollToTopConfig {
  ariaLabel: string;
}

export const scrollToTopConfig: ScrollToTopConfig = {
  ariaLabel: "Back to top",
};
