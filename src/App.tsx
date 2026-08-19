import { useState, useEffect, useRef } from 'react'
import logoSrc from '@/imports/JWM-Cleaning-Services-Original-Logo.png'
import heroImage from '@/assets/jwm/hero-cleaner.png'
import aboutImage from '@/assets/jwm/about-jwm-team.png'
import serviceDeepCleaning from '@/assets/jwm/service-deep-cleaning.png'
import serviceWindowCleaning from '@/assets/jwm/service-window-cleaning.png'
import servicePostConstruction from '@/assets/jwm/service-post-construction-cleaning.png'
import serviceUpholstery from '@/assets/jwm/service-upholstery-cleaning.png'
import serviceCommercial from '@/assets/jwm/service-commercial-cleaning.png'
import serviceDomestic from '@/assets/jwm/service-domestic-cleaning.png'
import processBefore from '@/assets/jwm/process-before.png'
import processInspection from '@/assets/jwm/process-inspection.png'
import processDeepCleaning from '@/assets/jwm/process-deep-cleaning.png'
import processDetailWork from '@/assets/jwm/process-detail-work.png'
import processQualityCheck from '@/assets/jwm/process-quality-check.png'
import processAfter from '@/assets/jwm/process-after.png'

// ─── Types ────────────────────────────────────────────────────────────────────
type Lang = 'nl' | 'en'

// ─── Translations ─────────────────────────────────────────────────────────────
const T = {
  nl: {
    nav: {
      services: 'Diensten',
      about: 'Over ons',
      results: 'Resultaten',
      process: 'Werkwijze',
      reviews: 'Reviews',
      contact: 'Contact',
      book: 'Boek een schoonmaak',
    },
    hero: {
      eyebrow: 'Eindhoven & omgeving',
      headline: 'Schoon voelt goed.\nJ.W.M maakt het\nvanzelfsprekend.',
      sub: 'Professionele schoonmaak voor woningen en bedrijven in Eindhoven. Persoonlijk geregeld, zorgvuldig uitgevoerd en gepland wanneer het u uitkomt.',
      cta1: 'Offerte aanvragen',
      cta2: 'Boek een schoonmaak',
      trust: ['Flexibele planning', 'Professioneel team', 'Milieubewuste opties'],
      imageAlt: 'J.W.M-medewerker tijdens professionele huishoudelijke schoonmaak',
    },
    google: {
      label: 'Google Bedrijfsprofiel',
      placeholder: '⭐ Beoordeling',
      reviews: 'Beoordelingen',
      link: 'Bekijk alle Google reviews',
      note: 'Koppel uw Google Bedrijfsprofiel voor echte beoordelingen.',
      unavailable: 'Google reviews zijn nog niet beschikbaar.',
    },
    services: {
      title: 'Onze diensten',
      sub: 'Elke opdracht wordt zorgvuldig uitgevoerd door ons professionele team.',
      waLabel: 'Vraag offerte aan',
      items: [
        { num: '01', name: 'Dieptereiniging', desc: 'Grondige reiniging van alle ruimtes, van vloer tot plafond. Ideaal als eenmalige opknapbeurt of periodieke grondige schoonmaak.' },
        { num: '02', name: 'Raamreiniging', desc: 'Kristalheldere ramen, zowel aan de binnen- als buitenzijde. Professionele apparatuur voor elk type beglazing.' },
        { num: '03', name: 'Opleverings- en bouwreiniging', desc: 'Vakkundige reiniging na bouw, verbouwing of renovatie. Wij zorgen dat uw ruimte klaar is voor gebruik.' },
        { num: '04', name: 'Tapijt- en meubelreiniging', desc: 'Dieptereiniging van tapijten, kleden en gestoffeerde meubels. Vlekken verwijderd, frisheid hersteld.' },
        { num: '05', name: 'Commerciële schoonmaak', desc: 'Schone werkomgeving voor kantoren, winkels en bedrijfsruimtes in Eindhoven en omgeving. Buiten kantooruren indien gewenst.' },
        { num: '06', name: 'Huishoudelijke schoonmaak', desc: 'Regelmatige reiniging van uw woning, afgestemd op uw wensen en schema. U hoeft er niet eens voor thuis te zijn.' },
      ],
    },
    slider: {
      title: 'Het reinigingsproces',
      sub: 'Zes stappen naar een perfect resultaat.',
      stages: [
        { label: 'Voor', caption: 'Beginsituatie vastgelegd — elke ruimte wordt zorgvuldig beoordeeld.' },
        { label: 'Inspectie', caption: 'Gerichte aanpak bepaald op basis van het soort vervuiling en materiaal.' },
        { label: 'Grondige reiniging', caption: 'Systematische dieptereiniging van alle oppervlakken, hoeken en moeilijk bereikbare plekken.' },
        { label: 'Detailwerk', caption: 'Fijnere elementen met de hand behandeld — armaturen, voegen, kozijnen en accessoires.' },
        { label: 'Kwaliteitscheck', caption: 'Elke zone gecontroleerd op onze hoge standaard voordat wij de ruimte verlaten.' },
        { label: 'Na', caption: 'Het eindresultaat — een ruimte die er niet alleen schoon uitziet, maar het ook is.' },
      ],
      counter: 'van',
      prev: 'Vorige',
      next: 'Volgende',
      imageAlts: [
        'J.W.M-medewerkers aan het begin van een professionele schoonmaak',
        'J.W.M-team dat een woning zorgvuldig beoordeelt',
        'J.W.M-medewerker tijdens een grondige reiniging',
        'J.W.M-medewerkers tijdens gedetailleerd schoonmaakwerk',
        'J.W.M-team tijdens de kwaliteitscontrole',
        'J.W.M-medewerkers na een zorgvuldig uitgevoerde schoonmaak',
      ],
    },
    about: {
      eyebrow: 'Over J.W.M',
      title: 'Persoonlijk, betrouwbaar en grondig — elke keer opnieuw.',
      body: 'J.W.M Cleaning Services is een lokaal schoonmaakbedrijf uit Eindhoven. Wij geloven in directe communicatie, vakmanschap en een aanpak die past bij uw situatie. Geen onpersoonlijk callcenter, geen wisselend personeel — maar een vast aanspreekpunt en een team dat trots is op zijn werk.',
      imageAlt: 'J.W.M schoonmaakteam met professionele schoonmaakmaterialen',
      principles: [
        { nl: 'Persoonlijk', desc: 'Direct contact, vaste medewerkers, op maat gemaakt plan.' },
        { nl: 'Betrouwbaar', desc: 'Afspraken zijn afspraken — op tijd, volgens afspraak.' },
        { nl: 'Grondig', desc: 'Elk detail telt. Wij stoppen pas als het goed is.' },
        { nl: 'Flexibel', desc: 'Uw schema is leidend. Wij plannen wanneer het u uitkomt.' },
      ],
    },
    process: {
      title: 'Hoe het werkt',
      sub: 'Van eerste contact tot schoon resultaat in vier eenvoudige stappen.',
      steps: [
        { num: '01', title: 'Vertel ons wat u nodig heeft', desc: 'Beschrijf de ruimte, het soort schoonmaak en uw voorkeuren via WhatsApp, telefoon of het contactformulier.' },
        { num: '02', title: 'Ontvang een voorstel op maat', desc: 'U ontvangt snel een helder, eerlijk voorstel — zonder verborgen kosten of onduidelijkheden.' },
        { num: '03', title: 'Plan de schoonmaak', desc: 'Wij plannen op een moment dat u uitkomt. Flexibel, ook buiten kantooruren of in het weekend.' },
        { num: '04', title: 'Geniet van het resultaat', desc: 'Ons team voert de schoonmaak zorgvuldig uit. U komt terug in een ruimte die er geweldig uitziet.' },
      ],
    },
    testimonials: {
      title: 'Wat klanten zeggen',
      sub: 'Beoordelingen van onze opdrachtgevers.',
      note: 'Tijdelijke plaatshouder — vervang door geverifieerde klantreviews.',
      items: [
        { quote: 'Uitstekend werk. Het appartement was na de dieptereiniging als nieuw. Snel, professioneel en vriendelijk. Zeker een aanrader.', name: '[Klantnaam]', type: 'Particulier', location: 'Eindhoven', stars: 5 },
        { quote: 'Wij laten ons kantoor wekelijks schoonmaken door J.W.M. Altijd op tijd, altijd netjes. De communicatie verloopt vlekkeloos.', name: '[Klantnaam]', type: 'Zakelijk', location: 'Waalre', stars: 5 },
        { quote: 'Na de verbouwing was alles snel en grondig schoongemaakt. J.W.M heeft het bouwstof en de rommel perfect aangepakt.', name: '[Klantnaam]', type: 'Particulier', location: 'Veldhoven', stars: 5 },
      ],
      googleLink: 'Bekijk alle reviews op Google',
      prev: 'Vorig',
      next: 'Volgende',
    },
    faq: {
      title: 'Veelgestelde vragen',
      items: [
        { q: 'Wat kost een schoonmaak?', a: 'De prijs is afhankelijk van het type schoonmaak, de grootte van de ruimte en de gewenste frequentie. Neem contact met ons op voor een vrijblijvende offerte op maat.' },
        { q: 'Neemt J.W.M schoonmaakmiddelen mee?', a: 'Ja, wij brengen al het benodigde materiaal en de schoonmaakmiddelen mee. U hoeft zelf niets te regelen. Op verzoek werken wij ook met milieuvriendelijke producten.' },
        { q: 'Is een eenmalige schoonmaak mogelijk?', a: 'Zeker. Naast vaste abonnementen bieden wij ook eenmalige schoonmaakdiensten aan, zoals een dieptereiniging, raamreiniging of opleverschoonmaak.' },
        { q: 'Welke locaties bedient J.W.M?', a: 'Wij zijn actief in Eindhoven en de regio, waaronder Veldhoven, Waalre, Geldrop, Helmond en omliggende gemeenten. Twijfelt u of uw adres in ons werkgebied valt? Neem gerust contact op.' },
        { q: 'Hoe snel kan een schoonmaak ingepland worden?', a: 'In veel gevallen kunnen wij binnen enkele werkdagen bij u terecht. Voor spoedsituaties, zoals opleversituaties of schoonmaak na een storing, doen wij ons best om snel te reageren.' },
      ],
    },
    booking: {
      title: 'Aanvragen via WhatsApp',
      sub: 'Vul het formulier in en verstuur het rechtstreeks naar ons via WhatsApp.',
      fields: {
        service: 'Dienst',
        servicePlaceholder: 'Kies een dienst',
        property: 'Type ruimte',
        propertyPlaceholder: 'Kies een type',
        city: 'Plaats of postcode',
        cityPlaceholder: 'Bijv. Eindhoven',
        frequency: 'Frequentie',
        frequencyPlaceholder: 'Kies een frequentie',
        date: 'Gewenste datum',
        message: 'Aanvullende informatie (optioneel)',
        messagePlaceholder: 'Bijv. grootte van de woning, specifieke wensen...',
        submit: 'Verstuur via WhatsApp',
        processing: 'WhatsApp wordt geopend...',
      },
      errors: { required: 'Vul dit veld in.', select: 'Kies een optie.' },
      serviceOptions: ['Dieptereiniging', 'Raamreiniging', 'Opleverings- en bouwreiniging', 'Tapijt- en meubelreiniging', 'Commerciële schoonmaak', 'Huishoudelijke schoonmaak'],
      propertyOptions: ['Woning', 'Appartement', 'Kantoor', 'Winkel', 'Bedrijfsruimte', 'Anders'],
      frequencyOptions: ['Eenmalig', 'Wekelijks', 'Tweewekelijks', 'Maandelijks', 'In overleg'],
      waOpening: 'Hallo J.W.M Cleaning Services, ik wil graag een schoonmaak aanvragen.',
      actions: {
        book: 'Boek een schoonmaak',
        quote: 'Offerte aanvragen',
        question: 'Stel een vraag',
        bookMsg: 'Hallo J.W.M Cleaning Services, ik wil graag een schoonmaak boeken.',
        quoteMsg: 'Hallo J.W.M Cleaning Services, ik ontvang graag een vrijblijvende offerte.',
        questionMsg: 'Hallo J.W.M Cleaning Services, ik heb een vraag.',
      },
    },
    cta: {
      headline: 'Klaar voor een ruimte die écht schoon aanvoelt?',
      book: 'Boek een schoonmaak',
      quote: 'Offerte aanvragen',
    },
    footer: {
      desc: 'Professionele schoonmaakdiensten voor woningen en bedrijven in Eindhoven en omgeving.',
      nav: 'Navigatie',
      contact: 'Contact',
      service: 'Werkgebied',
      serviceArea: 'Eindhoven en omgeving — Veldhoven, Waalre, Geldrop, Helmond.',
      phone: '+31 6 84770411',
      email: 'info@jwmcleaning.nl',
      kvk: 'KvK: [nummer]',
      privacy: 'Privacybeleid',
      terms: 'Algemene voorwaarden',
      whatsapp: 'WhatsApp ons',
      copy: '© 2024 J.W.M Cleaning Services. Alle rechten voorbehouden.',
    },
  },
  en: {
    nav: {
      services: 'Services',
      about: 'About',
      results: 'Results',
      process: 'How it works',
      reviews: 'Reviews',
      contact: 'Contact',
      book: 'Book a cleaning',
    },
    hero: {
      eyebrow: 'Eindhoven & surroundings',
      headline: 'Clean feels good.\nJ.W.M makes it\neffortless.',
      sub: 'Professional cleaning for homes and businesses in Eindhoven. Personally arranged, carefully delivered and scheduled when it suits you.',
      cta1: 'Request a quote',
      cta2: 'Book a cleaning',
      trust: ['Flexible scheduling', 'Professional team', 'Eco-conscious options'],
      imageAlt: 'J.W.M cleaner performing professional domestic cleaning',
    },
    google: {
      label: 'Google Business Profile',
      placeholder: '⭐ Rating',
      reviews: 'Reviews',
      link: 'View all Google reviews',
      note: 'Connect your Google Business Profile for live reviews.',
      unavailable: 'Google reviews are not available yet.',
    },
    services: {
      title: 'Our services',
      sub: 'Every job is carried out with care and precision by our professional team.',
      waLabel: 'Request a quote',
      items: [
        { num: '01', name: 'Deep cleaning', desc: 'Thorough cleaning of every space, from floor to ceiling. Ideal as a one-off refresh or as a periodic intensive clean.' },
        { num: '02', name: 'Window cleaning', desc: 'Crystal-clear windows, inside and out. Professional equipment for every type of glazing.' },
        { num: '03', name: 'Handover & post-construction cleaning', desc: 'Expert cleaning after building, renovation or construction work. Your space ready for use.' },
        { num: '04', name: 'Carpet & upholstery cleaning', desc: 'Deep cleaning of carpets, rugs and upholstered furniture. Stains removed, freshness restored.' },
        { num: '05', name: 'Commercial cleaning', desc: 'A clean working environment for offices, shops and commercial premises in Eindhoven. Out-of-hours cleaning available.' },
        { num: '06', name: 'Domestic cleaning', desc: 'Regular cleaning of your home, tailored to your needs and schedule. You don\'t even need to be there.' },
      ],
    },
    slider: {
      title: 'The cleaning journey',
      sub: 'Six stages to a perfect result.',
      stages: [
        { label: 'Before', caption: 'Initial state documented — every space carefully assessed before we begin.' },
        { label: 'Inspection', caption: 'A targeted approach defined based on the type of soiling and surface materials.' },
        { label: 'Deep cleaning', caption: 'Systematic deep cleaning of all surfaces, corners and hard-to-reach areas.' },
        { label: 'Detail work', caption: 'Finer elements treated by hand — fittings, grout, frames and accessories.' },
        { label: 'Quality check', caption: 'Every area checked against our high standard before we leave the premises.' },
        { label: 'After', caption: 'The end result — a space that doesn\'t just look clean. It is.' },
      ],
      counter: 'of',
      prev: 'Previous',
      next: 'Next',
      imageAlts: [
        'J.W.M cleaners at the start of a professional cleaning service',
        'J.W.M team carefully assessing a home',
        'J.W.M cleaner performing a deep clean',
        'J.W.M cleaners completing detailed cleaning work',
        'J.W.M team completing a quality check',
        'J.W.M cleaners after a carefully completed cleaning service',
      ],
    },
    about: {
      eyebrow: 'About J.W.M',
      title: 'Personal, reliable and thorough — every time.',
      body: 'J.W.M Cleaning Services is a local cleaning company from Eindhoven. We believe in direct communication, craftsmanship and an approach tailored to your situation. No impersonal call centres, no revolving-door staff — just a fixed point of contact and a team proud of its work.',
      imageAlt: 'J.W.M cleaning team with professional cleaning supplies',
      principles: [
        { nl: 'Personal', desc: 'Direct contact, dedicated staff, a plan built around you.' },
        { nl: 'Reliable', desc: 'A promise is a promise — on time, as agreed.' },
        { nl: 'Thorough', desc: 'Every detail counts. We don\'t stop until it\'s right.' },
        { nl: 'Flexible', desc: 'Your schedule leads. We plan when it suits you.' },
      ],
    },
    process: {
      title: 'How it works',
      sub: 'From first contact to a clean result in four simple steps.',
      steps: [
        { num: '01', title: 'Tell us what you need', desc: 'Describe the space, the type of cleaning and your preferences via WhatsApp, phone or our contact form.' },
        { num: '02', title: 'Receive a tailored proposal', desc: 'You receive a clear, honest proposal quickly — no hidden costs, no surprises.' },
        { num: '03', title: 'Schedule the cleaning', desc: 'We plan at a time that suits you. Flexible — evenings and weekends also possible.' },
        { num: '04', title: 'Enjoy the result', desc: 'Our team carries out the cleaning with care. You return to a space that looks and feels outstanding.' },
      ],
    },
    testimonials: {
      title: 'What clients say',
      sub: 'Reviews from our clients.',
      note: 'Temporary placeholder — replace with verified customer reviews.',
      items: [
        { quote: 'Excellent work. The apartment looked brand new after the deep clean. Fast, professional and friendly. Highly recommended.', name: '[Client name]', type: 'Residential', location: 'Eindhoven', stars: 5 },
        { quote: 'We have our office cleaned weekly by J.W.M. Always on time, always immaculate. Communication is seamless.', name: '[Client name]', type: 'Commercial', location: 'Waalre', stars: 5 },
        { quote: 'After the renovation, everything was cleaned quickly and thoroughly. J.W.M handled the construction dust and mess perfectly.', name: '[Client name]', type: 'Residential', location: 'Veldhoven', stars: 5 },
      ],
      googleLink: 'View all reviews on Google',
      prev: 'Previous',
      next: 'Next',
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        { q: 'What does cleaning cost?', a: 'The price depends on the type of cleaning, the size of the space and the desired frequency. Contact us for a free, no-obligation quote tailored to your situation.' },
        { q: 'Does J.W.M bring cleaning materials?', a: 'Yes, we bring all necessary equipment and cleaning products. You don\'t need to arrange anything. Eco-friendly products are available on request.' },
        { q: 'Can I book a one-off cleaning?', a: 'Absolutely. In addition to regular contracts, we also offer one-off services — deep cleaning, window cleaning, post-construction cleaning and more.' },
        { q: 'Which areas does J.W.M serve?', a: 'We operate in Eindhoven and the surrounding region, including Veldhoven, Waalre, Geldrop, Helmond and neighbouring municipalities. Unsure whether your address falls within our service area? Feel free to get in touch.' },
        { q: 'How quickly can a cleaning be scheduled?', a: 'In most cases we can be with you within a few working days. For urgent situations — such as post-construction handovers — we do our best to respond quickly.' },
      ],
    },
    booking: {
      title: 'Request via WhatsApp',
      sub: 'Fill in the form and send it directly to us via WhatsApp.',
      fields: {
        service: 'Service',
        servicePlaceholder: 'Select a service',
        property: 'Property type',
        propertyPlaceholder: 'Select a type',
        city: 'City or postcode',
        cityPlaceholder: 'e.g. Eindhoven',
        frequency: 'Frequency',
        frequencyPlaceholder: 'Select a frequency',
        date: 'Preferred date',
        message: 'Additional information (optional)',
        messagePlaceholder: 'e.g. property size, specific requests...',
        submit: 'Send via WhatsApp',
        processing: 'Opening WhatsApp...',
      },
      errors: { required: 'Please complete this field.', select: 'Please select an option.' },
      serviceOptions: ['Deep cleaning', 'Window cleaning', 'Handover & post-construction', 'Carpet & upholstery cleaning', 'Commercial cleaning', 'Domestic cleaning'],
      propertyOptions: ['House', 'Apartment', 'Office', 'Shop', 'Commercial premises', 'Other'],
      frequencyOptions: ['One-off', 'Weekly', 'Fortnightly', 'Monthly', 'To be agreed'],
      waOpening: 'Hello J.W.M Cleaning Services, I would like to request a cleaning service.',
      actions: {
        book: 'Book a cleaning',
        quote: 'Request a quote',
        question: 'Ask a question',
        bookMsg: 'Hello J.W.M Cleaning Services, I would like to book a cleaning service.',
        quoteMsg: 'Hello J.W.M Cleaning Services, I would like to request a no-obligation quote.',
        questionMsg: 'Hello J.W.M Cleaning Services, I have a question.',
      },
    },
    cta: {
      headline: 'Ready for a space that feels truly clean?',
      book: 'Book a cleaning',
      quote: 'Request a quote',
    },
    footer: {
      desc: 'Professional cleaning services for homes and businesses in Eindhoven and the surrounding region.',
      nav: 'Navigation',
      contact: 'Contact',
      service: 'Service area',
      serviceArea: 'Eindhoven and surroundings — Veldhoven, Waalre, Geldrop, Helmond.',
      phone: '+31 6 84770411',
      email: 'info@jwmcleaning.nl',
      kvk: 'CoC: [number]',
      privacy: 'Privacy policy',
      terms: 'Terms & conditions',
      whatsapp: 'WhatsApp us',
      copy: '© 2024 J.W.M Cleaning Services. All rights reserved.',
    },
  },
}

// ─── Constants ────────────────────────────────────────────────────────────────
const WA_URL = 'https://wa.me/31684770411'
const WA_NUM = '+31684770411'

const SLIDER_IMAGES = [processBefore, processInspection, processDeepCleaning, processDetailWork, processQualityCheck, processAfter]

const SERVICE_IMAGES = [serviceDeepCleaning, serviceWindowCleaning, servicePostConstruction, serviceUpholstery, serviceCommercial, serviceDomestic]

function waLink(msg: string) {
  return `${WA_URL}?text=${encodeURIComponent(msg)}`
}

function actionMessage(lang: Lang, action: 'book' | 'quote') {
  if (lang === 'nl') {
    return action === 'book'
      ? 'Hallo J.W.M Cleaning Services, ik wil graag een schoonmaak boeken.'
      : 'Hallo J.W.M Cleaning Services, ik ontvang graag een vrijblijvende offerte.'
  }
  return action === 'book'
    ? 'Hello J.W.M Cleaning Services, I would like to book a cleaning service.'
    : 'Hello J.W.M Cleaning Services, I would like to request a no-obligation quote.'
}

// ─── Logo ─────────────────────────────────────────────────────────────────────
// PNG is 1024×1536 (aspect 0.667). Logo artwork (mark + J.W.M + subtitle) spans
// approximately y 12%–78% of the image. We render the image at 1/0.66 ≈ 1.52×
// the desired display height, then clip by hiding the top 12% of that rendered
// height — so exactly the artwork fills the container.
function Logo({ light = false, height = 84 }: { light?: boolean; height?: number }) {
  const imgH = Math.round(height / 0.66)    // rendered image height so content fills `height`
  const imgW = Math.round(imgH * 0.667)     // keep natural 2:3 aspect
  const topCrop = Math.round(imgH * 0.12)   // hide top glow (~12% of rendered height)

  return (
    <div
      style={{
        height: `${height}px`,
        width: `${imgW}px`,
        overflow: 'hidden',
        flexShrink: 0,
        display: 'block',
      }}
    >
      <img
        src={logoSrc}
        alt="J.W.M Cleaning Services"
        style={{
          height: `${imgH}px`,
          width: `${imgW}px`,
          marginTop: `-${topCrop}px`,
          display: 'block',
          // Light variant (dark footer): lift brightness, desaturate glow, keep mark readable
          // Default: boost contrast + saturation for crispness on light backgrounds
          filter: light
            ? 'brightness(2.2) saturate(0.3) contrast(1.3)'
            : 'contrast(1.25) saturate(1.2) brightness(1.05)',
        }}
      />
    </div>
  )
}

// ─── Stars ────────────────────────────────────────────────────────────────────
function Stars({ n = 5 }: { n?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill={i < n ? '#8FA820' : '#D9D5CB'}>
          <path d="M7 1l1.55 3.14L12 4.72l-2.5 2.44.59 3.44L7 9l-3.09 1.6.59-3.44L2 4.72l3.45-.58L7 1z" />
        </svg>
      ))}
    </div>
  )
}

// ─── Header ───────────────────────────────────────────────────────────────────
function Header({ lang, setLang, t }: { lang: Lang; setLang: (l: Lang) => void; t: typeof T.nl.nav }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: '#services', label: t.services },
    { href: '#about', label: t.about },
    { href: '#results', label: t.results },
    { href: '#process', label: t.process },
    { href: '#reviews', label: t.reviews },
    { href: '#contact', label: t.contact },
  ]

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(250,250,247,0.98)' : 'rgba(250,250,247,0.92)',
        backdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid rgba(28,28,26,0.10)' : '1px solid rgba(28,28,26,0.06)',
      }}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Desktop header — 96px tall to accommodate large logo */}
        <div className="hidden lg:flex items-center justify-between" style={{ height: '96px' }}>
          <a href="#" aria-label="J.W.M Cleaning Services — home" className="block flex-shrink-0">
            <Logo height={84} />
          </a>

          <nav className="flex items-center gap-6 xl:gap-8">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-sm text-[#1C1C1A] hover:text-[#1A4840] transition-colors relative group"
                style={{ fontWeight: 400, letterSpacing: '0.01em' }}
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#8FA820] group-hover:w-full transition-all duration-200" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="flex items-center gap-0 border border-[rgba(28,28,26,0.15)] rounded-sm overflow-hidden">
              {(['nl', 'en'] as Lang[]).map(l => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className="px-3 py-1.5 font-sans uppercase transition-colors"
                  style={{
                    background: lang === l ? '#1A4840' : 'transparent',
                    color: lang === l ? '#FAFAF7' : '#6B6B67',
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    fontSize: '10px',
                  }}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <a
              href="#contact"
              className="px-5 py-2.5 font-sans font-medium text-white rounded-sm transition-colors"
              style={{ background: '#1A4840', fontSize: '13px', letterSpacing: '0.01em' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#2A6358')}
              onMouseLeave={e => (e.currentTarget.style.background = '#1A4840')}
            >
              {t.book}
            </a>
          </div>
        </div>

        {/* Mobile / tablet header — 72px tall */}
        <div className="lg:hidden flex items-center justify-between" style={{ height: '72px' }}>
          <a href="#" aria-label="J.W.M Cleaning Services — home" className="block flex-shrink-0">
            <Logo height={60} />
          </a>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-0 border border-[rgba(28,28,26,0.15)] rounded-sm overflow-hidden">
              {(['nl', 'en'] as Lang[]).map(l => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className="px-2.5 py-1.5 font-sans uppercase transition-colors"
                  style={{
                    background: lang === l ? '#1A4840' : 'transparent',
                    color: lang === l ? '#FAFAF7' : '#6B6B67',
                    fontWeight: 500,
                    fontSize: '10px',
                    letterSpacing: '0.1em',
                  }}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-10 h-10 flex flex-col items-center justify-center gap-[5px]"
              aria-label={menuOpen ? (lang === 'nl' ? 'Menu sluiten' : 'Close menu') : (lang === 'nl' ? 'Menu openen' : 'Open menu')}
              aria-expanded={menuOpen}
            >
              <span
                className="block h-px bg-[#1C1C1A] transition-all duration-200 origin-center"
                style={{ width: '22px', transform: menuOpen ? 'rotate(45deg) translate(0, 5px)' : 'none' }}
              />
              <span
                className="block h-px bg-[#1C1C1A] transition-all duration-200"
                style={{ width: '22px', opacity: menuOpen ? 0 : 1 }}
              />
              <span
                className="block h-px bg-[#1C1C1A] transition-all duration-200 origin-center"
                style={{ width: '22px', transform: menuOpen ? 'rotate(-45deg) translate(0, -5px)' : 'none' }}
              />
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {menuOpen && (
          <div
            className="lg:hidden border-t pt-5 pb-7 flex flex-col gap-4"
            style={{ borderColor: 'rgba(28,28,26,0.08)' }}
          >
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-sans text-base text-[#1C1C1A] py-1"
                style={{ fontWeight: 400 }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 px-5 py-3.5 font-sans font-medium text-white text-center rounded-sm"
              style={{ background: '#1A4840', fontSize: '13px' }}
            >
              {t.book}
            </a>
          </div>
        )}
      </div>
    </header>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero({ t, lang }: { t: typeof T.nl.hero; lang: Lang }) {
  return (
    <section className="relative min-h-screen flex items-end pb-0 overflow-hidden" style={{ background: '#FAFAF7' }}>
      {/* Background image — right column */}
      <div
        className="absolute right-0 top-0 bottom-0 w-full lg:w-[52%]"
        style={{ background: '#E8E4DB' }}
      >
        <img
          src={heroImage}
          alt={t.imageAlt}
          className="w-full h-full object-cover"
          style={{ opacity: 0.9, objectPosition: '68% center' }}
          fetchPriority="high"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, #FAFAF7 0%, rgba(250,250,247,0.2) 40%, transparent 100%)' }}
        />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full pt-28 pb-20 lg:pt-48 lg:pb-28">
        <div className="max-w-xl lg:max-w-2xl">
          <p
            className="font-sans text-xs uppercase tracking-widest mb-6"
            style={{ color: '#8FA820', letterSpacing: '0.18em', fontWeight: 500 }}
          >
            {t.eyebrow}
          </p>

          <h1
            className="font-serif mb-8 leading-tight"
            style={{
              fontSize: 'clamp(2.6rem, 6vw, 4.5rem)',
              fontWeight: 600,
              color: '#1C1C1A',
              whiteSpace: 'pre-line',
              letterSpacing: '-0.02em',
            }}
          >
            {t.headline}
          </h1>

          <p
            className="font-sans mb-10 max-w-md"
            style={{ fontSize: '1.0625rem', lineHeight: '1.65', color: '#4A4A47', fontWeight: 400 }}
          >
            {t.sub}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-14">
            <a
              href={waLink(actionMessage(lang, 'quote'))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3.5 font-sans text-sm font-medium text-white rounded-sm transition-colors"
              style={{ background: '#1A4840', letterSpacing: '0.02em' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#2A6358')}
              onMouseLeave={e => (e.currentTarget.style.background = '#1A4840')}
            >
              {t.cta1}
            </a>
            <a
              href={waLink(actionMessage(lang, 'book'))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 font-sans text-sm font-medium rounded-sm border transition-colors"
              style={{ borderColor: 'rgba(28,28,26,0.18)', color: '#1C1C1A' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#F2EFE8' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
            >
              <WhatsAppIcon />
              {t.cta2}
            </a>
          </div>

          {/* Trust points */}
          <div className="flex flex-col sm:flex-row gap-5 pt-8 border-t" style={{ borderColor: 'rgba(28,28,26,0.10)' }}>
            {t.trust.map((point, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#8FA820' }} />
                <span className="font-sans text-sm" style={{ color: '#4A4A47', fontWeight: 400 }}>
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

// ─── Google Trust Panel ───────────────────────────────────────────────────────
function GooglePanel({ t }: { t: typeof T.nl.google }) {
  return (
    <section className="py-10" style={{ background: '#F2EFE8', borderTop: '1px solid rgba(28,28,26,0.08)', borderBottom: '1px solid rgba(28,28,26,0.08)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6">
            {/* Google logo placeholder */}
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M19.6 10.23c0-.68-.06-1.36-.16-2H10v3.77h5.38a4.6 4.6 0 01-2 3.02v2.49h3.23c1.89-1.74 2.99-4.31 2.99-7.28z" fill="#4285F4" />
                <path d="M10 20c2.7 0 4.96-.9 6.61-2.43l-3.23-2.5c-.9.6-2.04.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H1.07v2.57A10 10 0 0010 20z" fill="#34A853" />
                <path d="M4.41 11.91A6 6 0 014.1 10c0-.67.12-1.31.31-1.91V5.52H1.07A10 10 0 000 10c0 1.61.39 3.14 1.07 4.48l3.34-2.57z" fill="#FBBC04" />
                <path d="M10 3.96c1.47 0 2.79.51 3.82 1.5L16.68 2.5A9.94 9.94 0 0010 0 10 10 0 001.07 5.52l3.34 2.57C5.2 5.71 7.4 3.96 10 3.96z" fill="#EA4335" />
              </svg>
              <span className="font-sans font-medium text-sm text-[#1C1C1A]">Google</span>
            </div>
            <div className="h-8 w-px" style={{ background: 'rgba(28,28,26,0.15)' }} />
            <div>
              <p className="font-sans text-xs text-[#6B6B67] mb-1" style={{ letterSpacing: '0.06em' }}>{t.label}</p>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <Stars />
                <span className="font-serif font-semibold text-[#1C1C1A]">{t.placeholder}</span>
                <span className="font-sans text-sm text-[#6B6B67]">— {t.reviews}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2">
            <p className="font-sans text-xs text-[#6B6B67] italic">{t.note}</p>
            <span className="font-sans text-sm" style={{ color: '#6B6B67' }} aria-label={t.unavailable}>
              {t.unavailable}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Services ─────────────────────────────────────────────────────────────────
function Services({ t }: { t: typeof T.nl.services }) {
  return (
    <section id="services" className="py-24 lg:py-32" style={{ background: '#FAFAF7' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16 lg:mb-20">
          <div className="lg:col-span-4">
            <p className="font-sans text-xs uppercase tracking-widest mb-4" style={{ color: '#8FA820', letterSpacing: '0.18em' }}>
              J.W.M
            </p>
            <h2 className="font-serif font-semibold" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#1C1C1A', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
              {t.title}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-7 flex items-end">
            <p className="font-sans text-base" style={{ color: '#4A4A47', lineHeight: '1.7', maxWidth: '380px' }}>
              {t.sub}
            </p>
          </div>
        </div>

        {/* Service list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {t.items.map((service, i) => (
            <div
              key={i}
              className="group relative flex gap-6 py-8 pr-8"
              style={{
                borderTop: '1px solid rgba(28,28,26,0.10)',
                borderRight: i % 2 === 0 ? '1px solid rgba(28,28,26,0.10)' : 'none',
              }}
            >
              <div className="w-16 flex-shrink-0">
                <span
                  className="font-serif text-xs"
                  style={{ color: '#8FA820', letterSpacing: '0.06em', fontWeight: 400 }}
                >
                  {service.num}
                </span>
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3
                    className="font-serif font-medium group-hover:text-[#1A4840] transition-colors"
                    style={{ fontSize: '1.1875rem', color: '#1C1C1A', letterSpacing: '-0.01em' }}
                  >
                    {service.name}
                  </h3>
                  <img
                    src={SERVICE_IMAGES[i]}
                    alt={service.name}
                    className="w-28 h-20 object-cover rounded-sm flex-shrink-0 opacity-75 group-hover:opacity-100 transition-opacity"
                    style={{ background: '#E8E4DB' }}
                    loading="lazy"
                    width="112"
                    height="80"
                  />
                </div>
                <p className="font-sans text-sm mb-4" style={{ color: '#6B6B67', lineHeight: '1.65' }}>
                  {service.desc}
                </p>
                <a
                  href={waLink(`${t.waLabel}: ${service.name}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-medium transition-colors"
                  style={{ color: '#1A4840', letterSpacing: '0.03em', textDecoration: 'none' }}
                >
                  <WhatsAppIcon />
                  {t.waLabel} →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Cleaning Journey Slider ───────────────────────────────────────────────────
function CleaningSlider({ t }: { t: typeof T.nl.slider }) {
  const [active, setActive] = useState(0)
  const [animating, setAnimating] = useState(false)
  const touchStart = useRef<number | null>(null)

  const goTo = (idx: number) => {
    if (animating || idx === active) return
    setAnimating(true)
    setActive(idx)
    setTimeout(() => setAnimating(false), 400)
  }

  const prev = () => goTo((active - 1 + 6) % 6)
  const next = () => goTo((active + 1) % 6)

  const onTouchStart = (e: React.TouchEvent) => { touchStart.current = e.touches[0].clientX }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return
    const diff = touchStart.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev()
    touchStart.current = null
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') prev()
    if (e.key === 'ArrowRight') next()
  }

  return (
    <section id="results" className="py-24 lg:py-32" style={{ background: '#1C1C1A' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-sans text-xs uppercase tracking-widest mb-4" style={{ color: '#8FA820', letterSpacing: '0.18em' }}>
              J.W.M
            </p>
            <h2 className="font-serif font-semibold" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', color: '#FAFAF7', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              {t.title}
            </h2>
          </div>
          <p className="font-sans text-sm" style={{ color: 'rgba(250,250,247,0.5)', maxWidth: '220px', lineHeight: '1.6' }}>
            {t.sub}
          </p>
        </div>

        {/* Stage tabs */}
        <div className="flex max-w-full gap-0 mb-0 overflow-x-auto pb-0">
          {t.stages.map((stage, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="flex-shrink-0 flex items-center gap-2 px-4 py-3 transition-all"
              style={{
                background: active === i ? '#1A4840' : 'transparent',
                borderBottom: active === i ? '2px solid #8FA820' : '2px solid rgba(250,250,247,0.10)',
                color: active === i ? '#FAFAF7' : 'rgba(250,250,247,0.4)',
              }}
              aria-label={stage.label}
            >
              <span
                className="font-sans text-xs"
                style={{ letterSpacing: '0.08em', fontWeight: active === i ? 500 : 400, whiteSpace: 'nowrap', fontSize: '11px' }}
              >
                {String(i + 1).padStart(2, '0')} {stage.label}
              </span>
            </button>
          ))}
        </div>

        {/* Image */}
        <div
          className="relative overflow-hidden"
          style={{ aspectRatio: '16/7', background: '#2A2A28', cursor: 'grab' }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onKeyDown={onKeyDown}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={t.title}
        >
          <img
            key={active}
            src={SLIDER_IMAGES[active]}
            alt={t.imageAlts[active]}
            className="w-full h-full object-cover"
            style={{
              opacity: animating ? 0 : 1,
              transition: 'opacity 0.4s ease',
            }}
            width="1200"
            height="700"
          />
          {/* Overlay */}
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, rgba(28,28,26,0.7) 0%, transparent 50%)' }}
          />
          {/* Caption */}
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="font-sans text-xs uppercase tracking-widest mb-2" style={{ color: '#8FA820', letterSpacing: '0.15em' }}>
                  {t.stages[active].label}
                </p>
                <p className="font-sans text-sm lg:text-base max-w-lg" style={{ color: 'rgba(250,250,247,0.85)', lineHeight: '1.55' }}>
                  {t.stages[active].caption}
                </p>
              </div>
              <div className="flex items-center gap-4 flex-shrink-0">
                {/* Counter */}
                <span className="font-serif text-sm" style={{ color: 'rgba(250,250,247,0.4)' }}>
                  <span style={{ color: '#FAFAF7', fontSize: '1.25rem', fontWeight: 500 }}>{String(active + 1).padStart(2, '0')}</span>
                  {' '}/{' '}{String(6).padStart(2, '0')}
                </span>
                {/* Controls */}
                <div className="flex gap-2">
                  <button
                    onClick={prev}
                    aria-label={t.prev}
                    className="w-10 h-10 flex items-center justify-center border transition-colors"
                    style={{ borderColor: 'rgba(250,250,247,0.2)', color: 'rgba(250,250,247,0.6)' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#8FA820'; e.currentTarget.style.color = '#8FA820' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(250,250,247,0.2)'; e.currentTarget.style.color = 'rgba(250,250,247,0.6)' }}
                  >
                    ←
                  </button>
                  <button
                    onClick={next}
                    aria-label={t.next}
                    className="w-10 h-10 flex items-center justify-center border transition-colors"
                    style={{ borderColor: 'rgba(250,250,247,0.2)', color: 'rgba(250,250,247,0.6)' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#8FA820'; e.currentTarget.style.color = '#8FA820' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(250,250,247,0.2)'; e.currentTarget.style.color = 'rgba(250,250,247,0.6)' }}
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── About ────────────────────────────────────────────────────────────────────
function About({ t }: { t: typeof T.nl.about }) {
  return (
    <section id="about" className="py-24 lg:py-32" style={{ background: '#F2EFE8' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left */}
          <div className="lg:col-span-5">
            <p className="font-sans text-xs uppercase tracking-widest mb-5" style={{ color: '#8FA820', letterSpacing: '0.18em' }}>
              {t.eyebrow}
            </p>
            <h2
              className="font-serif font-semibold mb-8"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', color: '#1C1C1A', letterSpacing: '-0.02em', lineHeight: 1.2 }}
            >
              {t.title}
            </h2>
            <p className="font-sans text-base mb-10" style={{ color: '#4A4A47', lineHeight: '1.75' }}>
              {t.body}
            </p>
            <img
              src={aboutImage}
              alt={t.imageAlt}
              className="w-full object-cover rounded-sm"
              style={{ height: '260px', background: '#E8E4DB', objectPosition: '40% center' }}
              loading="lazy"
              width="1672"
              height="941"
            />
          </div>

          {/* Right — principles */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="grid grid-cols-1 gap-0">
              {t.principles.map((p, i) => (
                <div
                  key={i}
                  className="py-8 flex gap-8 items-start"
                  style={{ borderBottom: '1px solid rgba(28,28,26,0.10)' }}
                >
                  <span
                    className="font-serif text-4xl font-light flex-shrink-0"
                    style={{ color: 'rgba(196,164,107,0.3)', lineHeight: 1, width: '2.5rem' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3
                      className="font-serif font-semibold mb-2"
                      style={{ fontSize: '1.375rem', color: '#1C1C1A', letterSpacing: '-0.01em' }}
                    >
                      {p.nl}
                    </h3>
                    <p className="font-sans text-sm" style={{ color: '#6B6B67', lineHeight: '1.65' }}>
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Process ──────────────────────────────────────────────────────────────────
function Process({ t }: { t: typeof T.nl.process }) {
  return (
    <section id="process" className="py-24 lg:py-32" style={{ background: '#FAFAF7' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16 lg:mb-20 max-w-lg">
          <p className="font-sans text-xs uppercase tracking-widest mb-5" style={{ color: '#8FA820', letterSpacing: '0.18em' }}>
            J.W.M
          </p>
          <h2
            className="font-serif font-semibold"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', color: '#1C1C1A', letterSpacing: '-0.02em', lineHeight: 1.2 }}
          >
            {t.title}
          </h2>
          <p className="font-sans text-base mt-5" style={{ color: '#4A4A47', lineHeight: '1.7' }}>
            {t.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
          {t.steps.map((step, i) => (
            <div
              key={i}
              className="relative py-8 pr-8"
              style={{ borderTop: '2px solid rgba(28,28,26,0.10)' }}
            >
              {/* Connector line */}
              {i < t.steps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-0 right-0 h-0.5"
                  style={{ width: '40%', background: 'rgba(196,164,107,0.3)', top: '-2px', right: '-1px' }}
                />
              )}
              <span
                className="font-serif block mb-5"
                style={{ fontSize: '3rem', color: 'rgba(26,72,64,0.12)', lineHeight: 1, fontWeight: 700 }}
              >
                {step.num}
              </span>
              <h3
                className="font-serif font-medium mb-3"
                style={{ fontSize: '1.0625rem', color: '#1C1C1A', lineHeight: '1.35', letterSpacing: '-0.01em' }}
              >
                {step.title}
              </h3>
              <p className="font-sans text-sm" style={{ color: '#6B6B67', lineHeight: '1.65' }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials({ t }: { t: typeof T.nl.testimonials }) {
  const [active, setActive] = useState(0)

  return (
    <section id="reviews" className="py-24 lg:py-32" style={{ background: '#1A4840' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="font-sans text-xs uppercase tracking-widest mb-4" style={{ color: '#8FA820', letterSpacing: '0.18em' }}>
              J.W.M
            </p>
            <h2
              className="font-serif font-semibold"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', color: '#FAFAF7', letterSpacing: '-0.02em', lineHeight: 1.2 }}
            >
              {t.title}
            </h2>
          </div>
          <p className="font-sans text-xs italic" style={{ color: 'rgba(250,250,247,0.35)', maxWidth: '240px', lineHeight: '1.55' }}>
            {t.note}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Quote */}
          <div className="lg:col-span-7">
            <div className="relative">
              <span
                className="font-serif absolute -top-4 -left-2 leading-none select-none"
                style={{ fontSize: '6rem', color: 'rgba(196,164,107,0.15)', lineHeight: 1 }}
              >
                "
              </span>
              <blockquote
                className="font-serif relative"
                style={{
                  fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
                  color: '#FAFAF7',
                  lineHeight: '1.6',
                  fontStyle: 'italic',
                  paddingTop: '1.5rem',
                }}
              >
                {t.items[active].quote}
              </blockquote>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <Stars n={t.items[active].stars} />
              <div className="h-4 w-px" style={{ background: 'rgba(250,250,247,0.2)' }} />
              <div>
                <span className="font-sans font-medium text-sm" style={{ color: '#FAFAF7' }}>
                  {t.items[active].name}
                </span>
                <span className="font-sans text-xs ml-2" style={{ color: 'rgba(250,250,247,0.4)' }}>
                  {t.items[active].type} · {t.items[active].location}
                </span>
              </div>
            </div>
          </div>

          {/* Controls + Google link */}
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col justify-between gap-10">
            {/* Navigation dots */}
            <div className="flex gap-2 mt-2">
              {t.items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="transition-all"
                  style={{
                    width: active === i ? '24px' : '8px',
                    height: '4px',
                    borderRadius: '2px',
                    background: active === i ? '#8FA820' : 'rgba(250,250,247,0.2)',
                  }}
                  aria-label={`Review ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setActive((active - 1 + t.items.length) % t.items.length)}
                className="w-10 h-10 flex items-center justify-center border transition-colors"
                style={{ borderColor: 'rgba(250,250,247,0.2)', color: 'rgba(250,250,247,0.5)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#8FA820'; e.currentTarget.style.color = '#8FA820' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(250,250,247,0.2)'; e.currentTarget.style.color = 'rgba(250,250,247,0.5)' }}
                aria-label={t.prev}
              >
                ←
              </button>
              <button
                onClick={() => setActive((active + 1) % t.items.length)}
                className="w-10 h-10 flex items-center justify-center border transition-colors"
                style={{ borderColor: 'rgba(250,250,247,0.2)', color: 'rgba(250,250,247,0.5)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#8FA820'; e.currentTarget.style.color = '#8FA820' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(250,250,247,0.2)'; e.currentTarget.style.color = 'rgba(250,250,247,0.5)' }}
                aria-label={t.next}
              >
                →
              </button>
            </div>
            <span className="font-sans text-sm" style={{ color: 'rgba(250,250,247,0.5)' }}>
              {t.note}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ({ t }: { t: typeof T.nl.faq }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-24 lg:py-32" style={{ background: '#FAFAF7' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="font-sans text-xs uppercase tracking-widest mb-5" style={{ color: '#8FA820', letterSpacing: '0.18em' }}>
              FAQ
            </p>
            <h2
              className="font-serif font-semibold"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', color: '#1C1C1A', letterSpacing: '-0.02em', lineHeight: 1.2 }}
            >
              {t.title}
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {t.items.map((item, i) => (
              <div
                key={i}
                className="border-b"
                style={{ borderColor: 'rgba(28,28,26,0.10)' }}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-start justify-between gap-6 py-6 text-left"
                  aria-expanded={open === i}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-trigger-${i}`}
                >
                  <span
                    className="font-sans font-medium text-base"
                    style={{ color: '#1C1C1A', lineHeight: '1.4', letterSpacing: '-0.01em' }}
                  >
                    {item.q}
                  </span>
                  <span
                    className="flex-shrink-0 w-6 h-6 flex items-center justify-center transition-transform"
                    style={{
                      color: '#1A4840',
                      transform: open === i ? 'rotate(45deg)' : 'none',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M8 2v12M2 8h12" />
                    </svg>
                  </span>
                </button>
                {open === i && (
                  <p
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    className="font-sans text-sm pb-6"
                    style={{ color: '#4A4A47', lineHeight: '1.75', maxWidth: '520px' }}
                  >
                    {item.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Booking Form ─────────────────────────────────────────────────────────────
function BookingForm({ t, lang }: { t: typeof T.nl.booking; lang: Lang }) {
  const [form, setForm] = useState({
    service: '',
    property: '',
    city: '',
    frequency: '',
    date: '',
    message: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({})
  const [submitting, setSubmitting] = useState(false)

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [key]: e.target.value }))
    setErrors(current => ({ ...current, [key]: undefined }))
  }

  const buildMessage = () => {
    const lines = [
      t.waOpening,
      '',
      `${t.fields.service}: ${form.service}`,
      `${t.fields.property}: ${form.property}`,
      `${t.fields.city}: ${form.city}`,
      `${t.fields.frequency}: ${form.frequency}`,
      `${t.fields.date}: ${form.date}`,
      form.message ? `${t.fields.message}: ${form.message}` : '',
    ].filter(Boolean)
    return lines.join('\n')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return
    const requiredFields: (keyof typeof form)[] = ['service', 'property', 'city', 'frequency', 'date']
    const nextErrors = requiredFields.reduce<Partial<Record<keyof typeof form, string>>>((current, field) => {
      if (!form[field]) current[field] = field === 'city' || field === 'date' ? t.errors.required : t.errors.select
      return current
    }, {})
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }
    setSubmitting(true)
    window.open(waLink(buildMessage()), '_blank', 'noopener')
    window.setTimeout(() => setSubmitting(false), 500)
  }

  const inputStyle: React.CSSProperties = {
    background: '#F2EFE8',
    border: '1px solid rgba(28,28,26,0.12)',
    borderRadius: '2px',
    padding: '0.75rem 1rem',
    fontSize: '14px',
    color: '#1C1C1A',
    fontFamily: 'Inter, system-ui, sans-serif',
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.15s',
  }

  return (
    <section id="contact" className="py-24 lg:py-32" style={{ background: '#F2EFE8' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left */}
          <div className="lg:col-span-4">
            <p className="font-sans text-xs uppercase tracking-widest mb-5" style={{ color: '#8FA820', letterSpacing: '0.18em' }}>
              WhatsApp
            </p>
            <h2
              className="font-serif font-semibold mb-8"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', color: '#1C1C1A', letterSpacing: '-0.02em', lineHeight: 1.2 }}
            >
              {t.title}
            </h2>
            <p className="font-sans text-base mb-10" style={{ color: '#4A4A47', lineHeight: '1.7' }}>
              {t.sub}
            </p>

            {/* Quick WhatsApp actions */}
            <div className="flex flex-col gap-3">
              {[
                { label: t.actions.book, msg: t.actions.bookMsg },
                { label: t.actions.quote, msg: t.actions.quoteMsg },
                { label: t.actions.question, msg: t.actions.questionMsg },
              ].map((action, i) => (
                <a
                  key={i}
                  href={waLink(action.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 border rounded-sm font-sans text-sm font-medium transition-colors"
                  style={{
                    borderColor: 'rgba(28,28,26,0.15)',
                    color: '#1C1C1A',
                    background: 'transparent',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#1A4840'; e.currentTarget.style.color = '#FAFAF7'; e.currentTarget.style.borderColor = '#1A4840' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#1C1C1A'; e.currentTarget.style.borderColor = 'rgba(28,28,26,0.15)' }}
                >
                  <WhatsAppIcon />
                  {action.label}
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 lg:col-start-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="service" className="font-sans text-xs block mb-1.5" style={{ color: '#6B6B67', letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '10px', fontWeight: 500 }}>
                    {t.fields.service}
                  </label>
                  <select id="service" value={form.service} onChange={set('service')} style={inputStyle} aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? 'service-error' : undefined}>
                    <option value="">{t.fields.servicePlaceholder}</option>
                    {t.serviceOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                  {errors.service && <p id="service-error" className="mt-1 text-xs text-red-700">{errors.service}</p>}
                </div>
                <div>
                  <label htmlFor="property" className="font-sans text-xs block mb-1.5" style={{ color: '#6B6B67', letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '10px', fontWeight: 500 }}>
                    {t.fields.property}
                  </label>
                  <select id="property" value={form.property} onChange={set('property')} style={inputStyle} aria-invalid={Boolean(errors.property)} aria-describedby={errors.property ? 'property-error' : undefined}>
                    <option value="">{t.fields.propertyPlaceholder}</option>
                    {t.propertyOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                  {errors.property && <p id="property-error" className="mt-1 text-xs text-red-700">{errors.property}</p>}
                </div>
                <div>
                  <label htmlFor="city" className="font-sans text-xs block mb-1.5" style={{ color: '#6B6B67', letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '10px', fontWeight: 500 }}>
                    {t.fields.city}
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={set('city')}
                    placeholder={t.fields.cityPlaceholder}
                    style={inputStyle}
                    id="city"
                    autoComplete="postal-code"
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? 'city-error' : undefined}
                  />
                  {errors.city && <p id="city-error" className="mt-1 text-xs text-red-700">{errors.city}</p>}
                </div>
                <div>
                  <label htmlFor="frequency" className="font-sans text-xs block mb-1.5" style={{ color: '#6B6B67', letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '10px', fontWeight: 500 }}>
                    {t.fields.frequency}
                  </label>
                  <select id="frequency" value={form.frequency} onChange={set('frequency')} style={inputStyle} aria-invalid={Boolean(errors.frequency)} aria-describedby={errors.frequency ? 'frequency-error' : undefined}>
                    <option value="">{t.fields.frequencyPlaceholder}</option>
                    {t.frequencyOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                  {errors.frequency && <p id="frequency-error" className="mt-1 text-xs text-red-700">{errors.frequency}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="date" className="font-sans text-xs block mb-1.5" style={{ color: '#6B6B67', letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '10px', fontWeight: 500 }}>
                  {t.fields.date}
                </label>
                <input id="date" type="date" value={form.date} onChange={set('date')} style={inputStyle} aria-invalid={Boolean(errors.date)} aria-describedby={errors.date ? 'date-error' : undefined} />
                {errors.date && <p id="date-error" className="mt-1 text-xs text-red-700">{errors.date}</p>}
              </div>
              <div>
                <label htmlFor="message" className="font-sans text-xs block mb-1.5" style={{ color: '#6B6B67', letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '10px', fontWeight: 500 }}>
                  {t.fields.message}
                </label>
                <textarea
                  value={form.message}
                  onChange={set('message')}
                  id="message"
                  placeholder={t.fields.messagePlaceholder}
                  rows={4}
                  style={{ ...inputStyle, resize: 'none' }}
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center justify-center gap-3 px-6 py-4 font-sans font-medium text-white rounded-sm transition-colors mt-2"
                style={{ background: '#1A4840', fontSize: '14px', letterSpacing: '0.02em' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#2A6358')}
                onMouseLeave={e => (e.currentTarget.style.background = '#1A4840')}
              >
                <WhatsAppIcon />
                {submitting ? t.fields.processing : t.fields.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Final CTA ────────────────────────────────────────────────────────────────
function FinalCTA({ t, lang }: { t: typeof T.nl.cta; lang: Lang }) {
  return (
    <section
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: '#1C1C1A' }}
    >
      {/* Decorative background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(196,164,107,0.8) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <p className="font-sans text-xs uppercase tracking-widest mb-6" style={{ color: '#8FA820', letterSpacing: '0.18em' }}>
          J.W.M Cleaning Services
        </p>
        <h2
          className="font-serif font-semibold mx-auto mb-12"
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.75rem)',
            color: '#FAFAF7',
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
            maxWidth: '800px',
          }}
        >
          {t.headline}
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={waLink(actionMessage(lang, 'book'))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 font-sans text-sm font-medium text-white rounded-sm transition-colors"
            style={{ background: '#1A4840', letterSpacing: '0.02em' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#2A6358')}
            onMouseLeave={e => (e.currentTarget.style.background = '#1A4840')}
          >
            <WhatsAppIcon />
            {t.book}
          </a>
          <a
            href={waLink(actionMessage(lang, 'quote'))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 font-sans text-sm font-medium rounded-sm border transition-colors"
            style={{ borderColor: 'rgba(250,250,247,0.2)', color: '#FAFAF7' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#8FA820'; e.currentTarget.style.color = '#8FA820' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(250,250,247,0.2)'; e.currentTarget.style.color = '#FAFAF7' }}
          >
            {t.quote}
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer({
  lang, setLang, t, tNav
}: {
  lang: Lang
  setLang: (l: Lang) => void
  t: typeof T.nl.footer
  tNav: typeof T.nl.nav
}) {
  const navLinks = [
    { href: '#services', label: tNav.services },
    { href: '#about', label: tNav.about },
    { href: '#results', label: tNav.results },
    { href: '#process', label: tNav.process },
    { href: '#reviews', label: tNav.reviews },
    { href: '#contact', label: tNav.contact },
  ]

  return (
    <footer style={{ background: '#161614', borderTop: '1px solid rgba(250,250,247,0.06)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b" style={{ borderColor: 'rgba(250,250,247,0.08)' }}>
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="block" aria-label="J.W.M Cleaning Services">
              {/* height=130 → rendered imgW ≈ 131px → cropped content ~110px wide */}
              <Logo light height={130} />
            </a>
            <p className="font-sans text-sm mt-6 mb-6" style={{ color: 'rgba(250,250,247,0.45)', lineHeight: '1.7', maxWidth: '240px' }}>
              {t.desc}
            </p>
            <a
              href={waLink(lang === 'nl' ? 'Hallo J.W.M, ik neem contact op via de website.' : 'Hello J.W.M, I am contacting you via the website.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm font-sans text-sm font-medium transition-colors"
              style={{ background: 'rgba(250,250,247,0.06)', color: 'rgba(250,250,247,0.7)', border: '1px solid rgba(250,250,247,0.10)' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#1A4840'; e.currentTarget.style.color = '#FAFAF7' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(250,250,247,0.06)'; e.currentTarget.style.color = 'rgba(250,250,247,0.7)' }}
            >
              <WhatsAppIcon />
              {t.whatsapp}
            </a>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-sans text-xs uppercase tracking-widest mb-6" style={{ color: 'rgba(250,250,247,0.3)', letterSpacing: '0.15em', fontSize: '10px' }}>
              {t.nav}
            </p>
            <ul className="flex flex-col gap-3">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-sm transition-colors"
                    style={{ color: 'rgba(250,250,247,0.5)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'rgba(250,250,247,0.9)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,250,247,0.5)')}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service area */}
          <div>
            <p className="font-sans text-xs uppercase tracking-widest mb-6" style={{ color: 'rgba(250,250,247,0.3)', letterSpacing: '0.15em', fontSize: '10px' }}>
              {t.service}
            </p>
            <p className="font-sans text-sm mb-4" style={{ color: 'rgba(250,250,247,0.5)', lineHeight: '1.65' }}>
              {t.serviceArea}
            </p>
          </div>

          {/* Contact */}
          <div>
            <p className="font-sans text-xs uppercase tracking-widest mb-6" style={{ color: 'rgba(250,250,247,0.3)', letterSpacing: '0.15em', fontSize: '10px' }}>
              {t.contact}
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={`tel:${WA_NUM}`}
                className="font-sans text-sm transition-colors"
                style={{ color: 'rgba(250,250,247,0.5)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(250,250,247,0.9)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,250,247,0.5)')}
              >
                {t.phone}
              </a>
              <a
                href={`mailto:${t.email}`}
                className="font-sans text-sm transition-colors"
                style={{ color: 'rgba(250,250,247,0.5)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(250,250,247,0.9)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,250,247,0.5)')}
              >
                {t.email}
              </a>
              <span className="font-sans text-sm" style={{ color: 'rgba(250,250,247,0.3)' }}>{t.kvk}</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8">
          <p className="font-sans text-xs" style={{ color: 'rgba(250,250,247,0.25)' }}>
            {t.copy}
          </p>
          <div className="flex items-center gap-5">
            <span className="font-sans text-xs" style={{ color: 'rgba(250,250,247,0.3)' }}>
              {t.privacy}
            </span>
            <span className="font-sans text-xs" style={{ color: 'rgba(250,250,247,0.3)' }}>
              {t.terms}
            </span>
            {/* Lang switcher */}
            <div className="flex items-center gap-0 border border-[rgba(250,250,247,0.12)] rounded-sm overflow-hidden">
              {(['nl', 'en'] as Lang[]).map(l => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className="px-2.5 py-1 transition-colors"
                  style={{
                    background: lang === l ? 'rgba(250,250,247,0.1)' : 'transparent',
                    color: lang === l ? 'rgba(250,250,247,0.8)' : 'rgba(250,250,247,0.3)',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 500,
                    fontSize: '10px',
                    letterSpacing: '0.1em',
                  }}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const savedLanguage = window.localStorage.getItem('jwm-language')
    return savedLanguage === 'en' ? 'en' : 'nl'
  })
  const t = T[lang]

  useEffect(() => {
    window.localStorage.setItem('jwm-language', lang)
    document.documentElement.lang = lang
  }, [lang])

  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <a href="#main-content" className="skip-link">{lang === 'nl' ? 'Ga naar inhoud' : 'Skip to content'}</a>
      <Header lang={lang} setLang={setLang} t={t.nav} />
      <main id="main-content">
        <Hero t={t.hero} lang={lang} />
        <GooglePanel t={t.google} />
        <Services t={t.services} />
        <CleaningSlider t={t.slider} />
        <About t={t.about} />
        <Process t={t.process} />
        <Testimonials t={t.testimonials} />
        <FAQ t={t.faq} />
        <BookingForm t={t.booking} lang={lang} />
        <FinalCTA t={t.cta} lang={lang} />
      </main>
      <Footer lang={lang} setLang={setLang} t={t.footer} tNav={t.nav} />
    </div>
  )
}
