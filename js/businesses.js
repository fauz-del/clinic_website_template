const businesses = {
   willow: {
    name1: "Willow", name2: "Family Dental",
    color: "#163832", colorAccent: "#1D6E6A", colorMint: "#D8EAE2", colorCream: "#FFFFFF",
    phone: "0161 496 0221", email: "hello@willowdental.co.uk", location: "Manchester City Centre", availability: "Mon–Sat, 8am–7pm",
    navLinks: ["Home", "Services", "About", "Doctors", "Contact"],
    heroEyebrow: "Family-Friendly Dental Care",
    heroTitle: "Healthy smiles,<br><span class='accent'>looked after properly.</span>",
    heroDesc: "Gentle, modern dentistry for every age — from first checkups to full smile makeovers. Same-week appointments, no long waits.",
    heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Book an Appointment", heroSecondary: "Our Services",
    heroCardLabel: "Next Available Slot", heroCardDay: "Tomorrow", heroCardTime: "10:30 AM",
    stat1Val: "4.9", stat1Label: "Patient Rating", stat2Val: "2,300+", stat2Label: "Smiles Treated", stat3Val: "98%", stat3Label: "Would Recommend",
    aboutEyebrow: "About Us", aboutTitle: "We're Here for<br>You and Your Family",
    aboutDesc: "Our mission is to provide exceptional dental care in a comfortable, welcoming environment.",
    aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "15+", aboutBadgeLabel: "Years of Excellence",
    aboutPoints: ["Personalised treatment plans", "Gentle, modern techniques", "Trusted by thousands of families"],
    services: [
      { icon: "fa-tooth", title: "General Checkups", desc: "Routine exams and cleanings.", img: "assets/images/smiling_patient.jpg" },
      { icon: "fa-teeth", title: "Teeth Whitening", desc: "Safe, professional whitening.", img: "assets/images/smiling_patient2.jpg" },
      { icon: "fa-tooth", title: "Fillings & Repairs", desc: "Tooth-coloured fillings.", img: "assets/images/smiling_patient3.jpg" },
      { icon: "fa-child-reaching", title: "Children's Dentistry", desc: "Gentle care from day one.", img: "assets/images/smiling_patient4.jpg" },
      { icon: "fa-wand-magic-sparkles", title: "Cosmetic Dentistry", desc: "Veneers and smile makeovers.", img: "assets/images/checkup4.jpg" },
      { icon: "fa-tooth", title: "Emergency Care", desc: "Fast appointments when urgent.", img: "assets/images/check_up.jpg" }
    ],
    doctors: [
      { img: "assets/images/check_up.jpg", name: "Dr. Daniel Carter", role: "Lead Dentist", rating: "4.9", experience: "15 years", qualifications: "BDS, MFDS RCS" },
      { img: "assets/images/check-up2.jpg", name: "Dr. Aisha Bello", role: "Cosmetic Dentistry", rating: "4.8", experience: "9 years", qualifications: "BDS, PGCert Aesthetic Dentistry" },
      { img: "assets/images/check-up3.jpg", name: "Dr. Marco Reyes", role: "Paediatric Dentistry", rating: "5.0", experience: "11 years", qualifications: "BDS, DipPaedDent RCS" }
    ],
    reviews: [
      { name: "Sarah M.", loc: "Salford", rating: 5, text: "The team made my daughter's first checkup so easy!", img: "assets/images/smiling_patient.jpg" },
      { name: "James R.", loc: "Prestwich", rating: 5, text: "Quick, painless filling and no waiting around.", img: "assets/images/smiling_patient2.jpg" },
      { name: "Priya K.", loc: "Manchester", rating: 5, text: "Friendly staff, clean modern clinic.", img: "assets/images/smiling_patient3.jpg" }
    ],
    faqs: [
      { q: "Do you accept insurance?", a: "Yes, we accept most major dental insurance plans." },
      { q: "What are your opening hours?", a: "Monday to Friday, 8am to 7pm, Saturday 9am to 2pm." },
      { q: "How do I book an appointment?", a: "Book through the form in our Contact section, or call us." },
      { q: "Can I cancel or reschedule?", a: "Yes — 24 hours notice by phone or email." }
    ],
    contactTitle: "Book Your Appointment",
    contactDesc: "Fill in your details and we'll confirm your slot within the hour.",
    formServices: ["General Checkup", "Teeth Whitening", "Fillings & Repairs", "Children's Dentistry", "Cosmetic Dentistry", "Emergency Care"],
    footerDesc: "Family-friendly dental care in the heart of Manchester.",
    footerTagline: "Book online or call — we're here Mon–Sat.",
    mapsUrl: "https://maps.google.com/?q=Willow+Family+Dental+Manchester",
    address: "142 Deansgate, Manchester, M3 3WA",
    hours: [{ day: "Mon – Fri", time: "8:00 AM – 7:00 PM" }, { day: "Saturday", time: "9:00 AM – 2:00 PM" }, { day: "Sunday", time: "Closed" }],
    social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-instagram", url: "https://instagram.com" }, { icon: "fa-google", url: "https://google.com" }]
  },
  
   baker: {
    name1: "David Baker", name2: "DDS",
    color: "#1B2A4A", colorAccent: "#C9972D", colorMint: "#F5EFDE", colorCream: "#FFFFFF",
    phone: "(972) 612-3920", email: "info@davidbakerdds.com", location: "Plano, TX", availability: "Mon–Thu, 8am–5pm",
    navLinks: ["Home", "Services", "About", "Doctors", "Contact"],
    heroEyebrow: "Coit Road, Plano, TX — Since 1989",
    heroTitle: "A healthy smile,<br><span class='accent'>close to home.</span>",
    heroDesc: "Dr. Baker has spent his entire 35-year career caring for Plano families — this concept is simply a modern shell for that same trusted, personal care.",
    heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Request Appointment", heroSecondary: "Our Services",
    heroCardLabel: "Next Available Slot", heroCardDay: "Tomorrow", heroCardTime: "10:30 AM",
    stat1Val: "5.0", stat1Label: "Patient Rating", stat2Val: "30+", stat2Label: "Years in Plano", stat3Val: "98%", stat3Label: "Would Recommend",
    aboutEyebrow: "About the Practice", aboutTitle: "Meet Dr.<br>David Baker",
    aboutDesc: "A 1989 graduate who has spent his entire career in Plano, built on personal, unhurried care.",
    aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "30+", aboutBadgeLabel: "Years of Excellence",
    aboutPoints: ["Care for the whole family", "Modern Sirona 3D imaging & CEREC crowns", "A calm approach to dental anxiety"],
    services: [
      { icon: "fa-tooth", title: "Dental Implants", desc: "Natural-feeling replacements.", img: "assets/images/smiling_patient.jpg" },
      { icon: "fa-teeth", title: "Teeth Whitening", desc: "Safe, professional whitening.", img: "assets/images/smiling_patient2.jpg" },
      { icon: "fa-tooth", title: "Crowns & Veneers", desc: "Same-day CEREC crowns.", img: "assets/images/smiling_patient3.jpg" },
      { icon: "fa-child-reaching", title: "Family Dentistry", desc: "Care for every generation.", img: "assets/images/smiling_patient4.jpg" },
      { icon: "fa-wand-magic-sparkles", title: "SureSmile Aligners", desc: "Discreet clear aligners.", img: "assets/images/checkup4.jpg" },
      { icon: "fa-tooth", title: "Root Canals", desc: "Comfortable in-office therapy.", img: "assets/images/check_up.jpg" }
    ],
    doctors: [
      { img: "assets/images/check_up.jpg", name: "Dr. David Baker", role: "Lead Dentist", rating: "5.0", experience: "35 years", qualifications: "DDS, Sirona Certified" }
    ],
    reviews: [
      { name: "Ludmila H.", loc: "Plano", rating: 5, text: "Highly professional, excellent skills and compassion.", img: "assets/images/smiling_patient.jpg" },
      { name: "Laura S.", loc: "Plano", rating: 5, text: "Entire staff were very kind.", img: "assets/images/smiling_patient2.jpg" },
      { name: "Alexandra P.", loc: "Plano", rating: 5, text: "Very good experience.", img: "assets/images/smiling_patient3.jpg" }
    ],
    faqs: [
      { q: "Do you accept insurance?", a: "Yes, most major dental insurance plans." },
      { q: "What are your opening hours?", a: "Monday to Thursday, 8am to 5pm." },
      { q: "How do I book an appointment?", a: "Call or text us directly." },
      { q: "Can I cancel or reschedule?", a: "24 hours notice by phone." }
    ],
    contactTitle: "Request Your Appointment",
    contactDesc: "Call or text us, or send the form and we'll confirm a time.",
    formServices: ["Dental Implants", "Teeth Whitening", "Crowns & Veneers", "Family Dentistry", "SureSmile Aligners", "Root Canals"],
    footerDesc: "Comfortable, personalized family dentistry serving Plano.",
    footerTagline: "Care for the whole family, close to home.",
    mapsUrl: "https://maps.google.com/?q=1708+Coit+Rd+Ste+290+Plano+TX+75075",
    address: "1708 Coit Rd, Ste 290, Plano, TX 75075",
    hours: [{ day: "Mon – Wed", time: "8:00 AM – 5:00 PM" }, { day: "Thursday", time: "8:00 AM – 5:00 PM" }, { day: "Fri – Sun", time: "Closed" }],
    social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-instagram", url: "https://instagram.com" }, { icon: "fa-google", url: "https://google.com" }]
  },
  
   smileone: {
    name1: "Smile One", name2: "Dental",
    color: "#0F5C52", colorAccent: "#2FBFA6", colorMint: "#D8EAE2", colorCream: "#FFFFFF",
    phone: "972.372.9170", email: "info@smileonedental.com", location: "East Plano, TX", availability: "See hours below",
    navLinks: ["Home", "Services", "About", "Contact"],
    heroEyebrow: "Serving East Plano Since Day One",
    heroTitle: "Privately owned care,<br><span class='accent'>right on K Avenue.</span>",
    heroDesc: "A privately owned dental practice on K Avenue and Plano Parkway. Same-day appointments when possible, and a team that actually knows your name.",
    heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Book an Appointment", heroSecondary: "Our Services",
    heroCardLabel: "Next Available Slot", heroCardDay: "This Week", heroCardTime: "By Appointment",
    stat1Val: "4.9", stat1Label: "Patient Rating", stat2Val: "100%", stat2Label: "Privately Owned", stat3Val: "Same-Day", stat3Label: "Appointments",
    aboutEyebrow: "About Us", aboutTitle: "Patients of All Ages,<br>Always Welcome",
    aboutDesc: "We know visiting the dentist can be nerve-wracking, so comfort is our priority.",
    aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "Same-Day", aboutBadgeLabel: "Appointments",
    aboutPoints: ["Modern, comfortable office", "Affordable payment options", "Conservative approach to treatment"],
    services: [
      { icon: "fa-tooth", title: "General Dentistry", desc: "Checkups and cleanings.", img: "assets/images/smiling_patient.jpg" },
      { icon: "fa-teeth", title: "Teeth Whitening", desc: "Brighten your smile safely.", img: "assets/images/smiling_patient2.jpg" },
      { icon: "fa-tooth", title: "Fillings & Repairs", desc: "Natural-blending fillings.", img: "assets/images/smiling_patient3.jpg" },
      { icon: "fa-child-reaching", title: "Children's Dentistry", desc: "Gentle care from day one.", img: "assets/images/smiling_patient4.jpg" },
      { icon: "fa-wand-magic-sparkles", title: "Cosmetic Dentistry", desc: "Veneers and makeovers.", img: "assets/images/checkup4.jpg" },
      { icon: "fa-tooth", title: "Emergency Care", desc: "Fast urgent appointments.", img: "assets/images/check_up.jpg" }
    ],
    doctors: [
      { img: "assets/images/check_up.jpg", name: "Dr. Team Lead", role: "General Dentistry", rating: "4.9", experience: "12 years", qualifications: "DDS" }
    ],
    reviews: [
      { name: "M. Torres", loc: "Plano", rating: 5, text: "Same day appointments, genuinely comfortable.", img: "assets/images/smiling_patient.jpg" },
      { name: "K. Daniels", loc: "Plano", rating: 5, text: "Affordable and honest.", img: "assets/images/smiling_patient2.jpg" },
      { name: "R. Osei", loc: "Plano", rating: 5, text: "Friendly team, modern office.", img: "assets/images/smiling_patient3.jpg" }
    ],
    faqs: [
      { q: "Do you accept insurance?", a: "Most PPO insurances and Medicaid." },
      { q: "What are your opening hours?", a: "Mon 9–5, Tue 11–7, Wed closed, Thu 11–7." },
      { q: "How do I book an appointment?", a: "Call us or use the contact form." },
      { q: "Can I cancel or reschedule?", a: "24 hours notice to avoid a $50 fee." }
    ],
    contactTitle: "Send Us a Message",
    contactDesc: "Have a question or want to book? Fill in the form.",
    formServices: ["General Dentistry", "Teeth Whitening", "Fillings & Repairs", "Children's Dentistry", "Cosmetic Dentistry", "Emergency Care"],
    footerDesc: "A privately owned dental practice in East Plano.",
    footerTagline: "Same-day appointments, when possible.",
    mapsUrl: "https://maps.google.com/?q=617+K+Ave+300+Plano+TX+75074",
    address: "617 K Ave #300, Plano, TX 75074",
    hours: [{ day: "Mon", time: "9:00 AM – 5:00 PM" }, { day: "Tue / Thu", time: "11:00 AM – 7:00 PM" }, { day: "Wed / Sat / Sun", time: "Closed" }],
    social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-instagram", url: "https://instagram.com" }]
  },
  
   mydentist: {
    name1: "My Dentist", name2: "in Plano",
    color: "#1B4B66", colorAccent: "#2E8FBF", colorMint: "#DCEAF2", colorCream: "#FFFFFF",
    phone: "(972) 378-9747", email: "info@mydentistinplano.com", location: "Plano, TX", availability: "Mon–Fri, hours vary",
    navLinks: ["Home", "Services", "About", "Contact"],
    heroEyebrow: "Preston Road, Plano, TX",
    heroTitle: "Get the smile<br><span class='accent'>of your dreams.</span>",
    heroDesc: "Dr. Darren Dickson — voted one of America's Top Dentists — combines cosmetic, sedation, and restorative dentistry on Preston Road.",
    heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Schedule Now", heroSecondary: "Our Services",
    heroCardLabel: "Next Available Slot", heroCardDay: "This Week", heroCardTime: "By Appointment",
    stat1Val: "5.0", stat1Label: "Patient Rating", stat2Val: "20+", stat2Label: "Years of Experience", stat3Val: "Top", stat3Label: "Rated Plano Dentist",
    aboutEyebrow: "About the Doctor", aboutTitle: "Dr. Darren Dickson,<br>Plano Dentist",
    aboutDesc: "Known for cosmetic, restorative, and full-mouth rehabilitation dentistry.",
    aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "20+", aboutBadgeLabel: "Years Experience",
    aboutPoints: ["Fellow, ICOI", "Member, Academy of Cosmetic Dentistry", "Advanced sedation & implant training"],
    services: [
      { icon: "fa-tooth", title: "Dental Implants", desc: "Precise, natural results.", img: "assets/images/smiling_patient.jpg" },
      { icon: "fa-teeth", title: "Sedation Dentistry", desc: "Care without the anxiety.", img: "assets/images/smiling_patient2.jpg" },
      { icon: "fa-tooth", title: "Smile Makeovers", desc: "Never feel self-conscious again.", img: "assets/images/smiling_patient3.jpg" },
      { icon: "fa-wand-magic-sparkles", title: "Full Mouth Rehabilitation", desc: "Restore health and function.", img: "assets/images/smiling_patient4.jpg" },
      { icon: "fa-tooth", title: "Porcelain Veneers", desc: "Natural cosmetic finish.", img: "assets/images/checkup4.jpg" },
      { icon: "fa-tooth", title: "Restorative Dentistry", desc: "Comprehensive restorative care.", img: "assets/images/check_up.jpg" }
    ],
    doctors: [
      { img: "assets/images/check_up.jpg", name: "Dr. Darren Dickson", role: "Cosmetic & Restorative Dentistry", rating: "5.0", experience: "20+ years", qualifications: "DDS, Fellow ICOI" }
    ],
    reviews: [
      { name: "T. Nguyen", loc: "Plano", rating: 5, text: "Transformed my smile completely.", img: "assets/images/smiling_patient.jpg" },
      { name: "B. Coleman", loc: "Plano", rating: 5, text: "Best implant experience, results look natural.", img: "assets/images/smiling_patient2.jpg" },
      { name: "S. Whitfield", loc: "Plano", rating: 5, text: "Sedation dentistry made a huge difference.", img: "assets/images/smiling_patient3.jpg" }
    ],
    faqs: [
      { q: "Do you accept insurance?", a: "Yes, most major insurance providers." },
      { q: "What are your opening hours?", a: "Mon–Tue 7–6, Wed 7–5:30, Thu–Fri 8:30–5:30." },
      { q: "How do I book an appointment?", a: "Call us or use the Schedule Now button." },
      { q: "Can I cancel or reschedule?", a: "Give as much notice as possible." }
    ],
    contactTitle: "Visit Our Plano Dentist Today",
    contactDesc: "We welcome new patients! Fill in the form below.",
    formServices: ["Dental Implants", "Sedation Dentistry", "Smile Makeovers", "Full Mouth Rehabilitation", "Porcelain Veneers", "Restorative Dentistry"],
    footerDesc: "Advanced cosmetic, sedation, and restorative dentistry in Plano.",
    footerTagline: "We are accepting new patients.",
    mapsUrl: "https://maps.google.com/?q=6545+Preston+Rd+Suite+100+Plano+TX+75024",
    address: "6545 Preston Rd, Suite 100, Plano, TX 75024",
    hours: [{ day: "Mon – Tue", time: "7:00 AM – 6:00 PM" }, { day: "Wed", time: "7:00 AM – 5:30 PM" }, { day: "Thu – Fri", time: "8:30 AM – 5:30 PM" }],
    social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-instagram", url: "https://instagram.com" }, { icon: "fa-google", url: "https://google.com" }]
  },
  
   familysmiles: {
    name1: "Family Smiles", name2: "of Plano",
    color: "#5B3A8E", colorAccent: "#F2B705", colorMint: "#EFE6FA", colorCream: "#FFFFFF",
    phone: "(469) 406-2200", email: "hello@familysmilesdentist.com", location: "Plano, TX", availability: "Mon–Sat, hours vary",
    navLinks: ["Home", "Services", "About", "Contact"],
    heroEyebrow: "14th Street, Plano, TX",
    heroTitle: "Experience Better<br><span class='accent'>Dentistry for Kids.</span>",
    heroDesc: "Family and kid-friendly dentistry led by Dr. Ravindranath Reddy — guilt-free care, a no-work-zone for parents, and a Charlie Cam so you can watch every visit.",
    heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Book Online", heroSecondary: "Our Services",
    heroCardLabel: "Next Available Slot", heroCardDay: "This Week", heroCardTime: "By Appointment",
    stat1Val: "4.7", stat1Label: "Patient Rating", stat2Val: "450+", stat2Label: "Happy Reviews", stat3Val: "Kid", stat3Label: "Friendly Features",
    aboutEyebrow: "About Us", aboutTitle: "Fun for Children,<br>Less Stressful for You",
    aboutDesc: "Parents, we've got it covered. From tablet stations to a Charlie Cam so you can watch your child's appointment, we make dental visits stress-free for the whole family.",
    aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "100%", aboutBadgeLabel: "Kid-Friendly",
    aboutPoints: ["Guilt-free dentistry for parents", "Watch appointments via Charlie Cam", "Same-day and flexible scheduling"],
    services: [
      { icon: "fa-child", title: "Family Dentistry", desc: "Affordable, friendly care for every age.", img: "assets/images/smiling_patient.jpg" },
      { icon: "fa-tooth", title: "Memory-Free Dentistry", desc: "Comfortable sedation options for anxious visits.", img: "assets/images/smiling_patient2.jpg" },
      { icon: "fa-hand-holding-heart", title: "Affordable Care", desc: "Flexible plans so every family can access care.", img: "assets/images/smiling_patient3.jpg" },
      { icon: "fa-child-reaching", title: "Children's Dentistry", desc: "Fun, guilt-free visits for kids of all ages.", img: "assets/images/smiling_patient4.jpg" },
      { icon: "fa-tooth", title: "General Checkups", desc: "Routine exams and cleanings for the family.", img: "assets/images/checkup4.jpg" },
      { icon: "fa-tooth", title: "Emergency Care", desc: "Fast appointments when you need them.", img: "assets/images/check_up.jpg" }
    ],
    doctors: [
      { img: "assets/images/check_up.jpg", name: "Dr. Ravindranath Reddy", role: "Lead Dentist", rating: "4.7", experience: "14 years", qualifications: "DDS" }
    ],
    reviews: [
      { name: "Stephanie O.", loc: "Plano", rating: 5, text: "Had a great experience at the dentist. Everyone was helpful and kind.", img: "assets/images/smiling_patient.jpg" },
      { name: "Monique F.", loc: "Plano", rating: 5, text: "My kids actually look forward to going now — the tablet station is a hit.", img: "assets/images/smiling_patient2.jpg" },
      { name: "Derek W.", loc: "Plano", rating: 5, text: "Loved being able to watch the appointment. Made me feel so much more at ease.", img: "assets/images/smiling_patient3.jpg" }
    ],
    faqs: [
      { q: "Do you accept insurance?", a: "Yes, we accept most major insurance plans — contact us to confirm yours." },
      { q: "What are your opening hours?", a: "Mon 8–2, Tue 10–6, Wed 10–6, Thu 10–6, Fri 9–5, Sat 8–2, Sun closed." },
      { q: "How do I book an appointment?", a: "Book online or call us directly to schedule your visit." },
      { q: "Can I cancel or reschedule?", a: "Yes, just give us notice as early as possible." }
    ],
    contactTitle: "Book Your Adventure",
    contactDesc: "Fill in the form and our team will confirm your appointment shortly.",
    formServices: ["Family Dentistry", "Memory-Free Dentistry", "Affordable Care", "Children's Dentistry", "General Checkups", "Emergency Care"],
    footerDesc: "Where every dental visit is an adventure for kids and families in Plano.",
    footerTagline: "Book your adventure today.",
    mapsUrl: "https://maps.google.com/?q=1900+14th+St+Suite+C+Plano+TX+75074",
    address: "1900 14th St, Suite C, Plano, TX 75074",
    hours: [{ day: "Mon", time: "8:00 AM – 2:00 PM" }, { day: "Tue – Thu", time: "10:00 AM – 6:00 PM" }, { day: "Fri", time: "9:00 AM – 5:00 PM" }, { day: "Sat", time: "8:00 AM – 2:00 PM" }],
    social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-instagram", url: "https://instagram.com" }, { icon: "fa-google", url: "https://google.com" }]
  },
  
   planofamily: {
    name1: "Plano Family", name2: "Dental",
    color: "#33222B", colorAccent: "#C1666B", colorMint: "#F4E3E1", colorCream: "#FFFFFF",
    phone: "(469) 884-6872", email: "info@planofamilydental.com", location: "Plano, TX", availability: "Mon–Fri, hours vary",
    navLinks: ["Home", "Services", "About", "Contact"],
    heroEyebrow: "Serving Plano Families Since 1987",
    heroTitle: "Real Results,<br><span class='accent'>Real Confidence.</span>",
    heroDesc: "Nearly four decades of conservative, minimally-invasive dental care in Plano — with real before-and-after results you can see for yourself.",
    heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Schedule Online", heroSecondary: "Our Services",
    heroCardLabel: "Next Available Slot", heroCardDay: "This Week", heroCardTime: "By Appointment",
    stat1Val: "4.9", stat1Label: "Patient Rating", stat2Val: "1,000+", stat2Label: "Smiles Restored", stat3Val: "Same-Day", stat3Label: "Consultations",
    aboutEyebrow: "About Us", aboutTitle: "Experience Minimally<br>Invasive, Conservative Care",
    aboutDesc: "Our team specializes in dental implants, cosmetic dentistry, and restorative treatments — always favoring conservative options before major procedures.",
    aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "Est.", aboutBadgeLabel: "1987",
    aboutPoints: ["Conservative, minimally-invasive treatment", "Before & after transformation gallery", "Dental Wellness Savings Plan for uninsured patients"],
    services: [
      { icon: "fa-tooth", title: "Dental Implants", desc: "Long-term solutions for missing teeth.", img: "assets/images/smiling_patient.jpg" },
      { icon: "fa-wand-magic-sparkles", title: "Cosmetic Dentistry", desc: "Transform your smile with confidence.", img: "assets/images/smiling_patient2.jpg" },
      { icon: "fa-teeth", title: "Teeth Whitening", desc: "Brighten your smile safely and effectively.", img: "assets/images/smiling_patient3.jpg" },
      { icon: "fa-tooth", title: "Emergency Dentistry", desc: "Fast care when you need it most.", img: "assets/images/smiling_patient4.jpg" },
      { icon: "fa-tooth", title: "Root Canal Treatment", desc: "Comfortable, conservative root canal care.", img: "assets/images/checkup4.jpg" },
      { icon: "fa-tooth", title: "Wisdom Tooth Extraction", desc: "Gentle, precise extractions.", img: "assets/images/check_up.jpg" }
    ],
    doctors: [
      { img: "assets/images/check_up.jpg", name: "Dr. Wasim Joseph", role: "Lead Dentist", rating: "4.9", experience: "18 years", qualifications: "DDS, MAGD" }
    ],
    reviews: [
      { name: "Rebecca T.", loc: "Plano", rating: 5, text: "The before and after results speak for themselves. Truly life-changing care.", img: "assets/images/smiling_patient.jpg" },
      { name: "Antonio V.", loc: "Plano", rating: 5, text: "Minimally invasive and they explain every option clearly before treatment.", img: "assets/images/smiling_patient2.jpg" },
      { name: "Grace H.", loc: "Plano", rating: 5, text: "Their wellness savings plan made treatment affordable without insurance.", img: "assets/images/smiling_patient3.jpg" }
    ],
    faqs: [
      { q: "Do you accept insurance?", a: "Yes, and we also offer a Dental Wellness Savings Plan for patients without insurance." },
      { q: "What are your opening hours?", a: "Monday to Friday, hours vary by day — call to confirm." },
      { q: "How do I book an appointment?", a: "Schedule online or call us directly to book a consultation." },
      { q: "Can I cancel or reschedule?", a: "Yes, please give us as much notice as possible." }
    ],
    contactTitle: "Schedule Your Consultation",
    contactDesc: "Fill in the form and we'll confirm a time that works for you.",
    formServices: ["Dental Implants", "Cosmetic Dentistry", "Teeth Whitening", "Emergency Dentistry", "Root Canal Treatment", "Wisdom Tooth Extraction"],
    footerDesc: "Minimally-invasive, conservative dental care with real results, serving Plano since 1987.",
    footerTagline: "Real results, real confidence.",
    mapsUrl: "https://maps.google.com/?q=Plano+Family+Dental+Plano+TX",
    address: "Plano, TX 75024",
    hours: [{ day: "Mon – Thu", time: "8:00 AM – 5:00 PM" }, { day: "Friday", time: "8:00 AM – 2:00 PM" }, { day: "Sat – Sun", time: "Closed" }],
    social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-instagram", url: "https://instagram.com" }, { icon: "fa-google", url: "https://google.com" }]
  },
  
   friscofamily: {
    name1: "Family Dentistry", name2: "of Frisco",
    color: "#5C2333", colorAccent: "#C9A227", colorMint: "#F3E9D8", colorCream: "#FFFFFF",
    phone: "(469) 362-3150", email: "info@familydentistryoffrisco.com", location: "Frisco, TX", availability: "Mon–Fri, Sat by appointment",
    navLinks: ["Home", "Services", "About", "Doctors", "Contact"],
    heroEyebrow: "25 Years of Award-Winning Care",
    heroTitle: "Dentistry for<br><span class='accent'>the Whole Family.</span>",
    heroDesc: "Voted Best Dentist in Frisco & Plano. Dr. Paresh Patel and his team have delivered comprehensive, compassionate dental care for over 25 years.",
    heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Request Appointment", heroSecondary: "Our Services",
    heroCardLabel: "Next Available Slot", heroCardDay: "This Week", heroCardTime: "By Appointment",
    stat1Val: "25+", stat1Label: "Years of Care", stat2Val: "Top", stat2Label: "Rated by D Magazine", stat3Val: "All", stat3Label: "Ages Welcome",
    aboutEyebrow: "About the Practice", aboutTitle: "Best Dentist<br>in Frisco, Texas",
    aboutDesc: "For over 25 years, Dr. Paresh B. Patel and his team have provided comprehensive, gentle dental care for patients of every age, right here in Frisco.",
    aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "25+", aboutBadgeLabel: "Years Serving Frisco",
    aboutPoints: ["Voted Best Cosmetic & Family Dentist", "Same-day treatment available", "Sedation dentistry & advanced technology"],
    services: [
      { icon: "fa-tooth", title: "Family & Cosmetic Dentistry", desc: "Comprehensive care for every age.", img: "assets/images/smiling_patient.jpg" },
      { icon: "fa-teeth", title: "Sedation Dentistry", desc: "Comfortable care for anxious patients.", img: "assets/images/smiling_patient2.jpg" },
      { icon: "fa-tooth", title: "Emergency Dentistry", desc: "Fast care when you need it most.", img: "assets/images/smiling_patient3.jpg" },
      { icon: "fa-tooth", title: "Dental Implants", desc: "Long-lasting, natural-looking replacements.", img: "assets/images/smiling_patient4.jpg" },
      { icon: "fa-wand-magic-sparkles", title: "Laser Dentistry", desc: "Advanced, precise, minimally-invasive care.", img: "assets/images/checkup4.jpg" },
      { icon: "fa-tooth", title: "Same Day Treatment", desc: "Available when medically necessary.", img: "assets/images/check_up.jpg" }
    ],
    doctors: [
      { img: "assets/images/check_up.jpg", name: "Dr. Paresh B. Patel", role: "Lead Dentist", rating: "4.9", experience: "25+ years", qualifications: "DDS, MFGDP, RCS, MICOI" }
    ],
    reviews: [
      { name: "Brandy T.", loc: "Frisco", rating: 5, text: "Thank you for your wonderful care! Dr. Patel and his very pleasant staff make every visit comfortable.", img: "assets/images/smiling_patient.jpg" },
      { name: "Karen L.", loc: "Frisco", rating: 5, text: "Long-time patient. Their proactive approach and financing options make quality care accessible.", img: "assets/images/smiling_patient2.jpg" },
      { name: "Marcus D.", loc: "Frisco", rating: 5, text: "Best dentist in Frisco, hands down. The whole family goes here now.", img: "assets/images/smiling_patient3.jpg" }
    ],
    faqs: [
      { q: "Do you accept insurance?", a: "Yes, we accept all PPO insurances, including Medicare, plus several financing options." },
      { q: "What are your opening hours?", a: "Monday to Friday, with select Saturday appointments available." },
      { q: "How do I book an appointment?", a: "Request an appointment online or call our office directly." },
      { q: "Can I cancel or reschedule?", a: "Yes, just give us as much notice as possible." }
    ],
    contactTitle: "Request Your Appointment",
    contactDesc: "Fill in the form and our team will confirm a time that works for you.",
    formServices: ["Family & Cosmetic Dentistry", "Sedation Dentistry", "Emergency Dentistry", "Dental Implants", "Laser Dentistry", "Same Day Treatment"],
    footerDesc: "Award-winning family dentistry in Frisco, TX — trusted for over 25 years.",
    footerTagline: "The entire family's dentist in Frisco, TX.",
    mapsUrl: "https://maps.google.com/?q=Family+Dentistry+of+Frisco+TX",
    address: "Teel Pkwy, Frisco, TX 75033",
    hours: [{ day: "Mon – Fri", time: "9:00 AM – 5:00 PM" }, { day: "Saturday", time: "By Appointment" }, { day: "Sunday", time: "Closed" }],
    social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-google", url: "https://google.com" }, { icon: "fa-yelp", url: "https://yelp.com" }]
  },
  
   vsdental: {
    name1: "VS Dental", name2: "Group",
    color: "#1C3D5A", colorAccent: "#4C8FBD", colorMint: "#DCEAF4", colorCream: "#FFFFFF",
    phone: "(214) 396-5950", email: "info@vsdentalgroup.com", location: "Frisco, TX", availability: "Mon–Fri, hours vary",
    navLinks: ["Home", "Services", "About", "Contact"],
    heroEyebrow: "Trusted Dentist in Frisco, TX",
    heroTitle: "Dental Technology,<br><span class='accent'>Safety & Comfort.</span>",
    heroDesc: "Dr. Vlad Sokransky and the VS Dental Group team use state-of-the-art equipment to make every visit convenient, comfortable, and thorough.",
    heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Book Online", heroSecondary: "Our Services",
    heroCardLabel: "Next Available Slot", heroCardDay: "This Week", heroCardTime: "By Appointment",
    stat1Val: "5.0", stat1Label: "Google Rating", stat2Val: "Modern", stat2Label: "Equipment & Imaging", stat3Val: "Same-Day", stat3Label: "Emergency Care",
    aboutEyebrow: "About Us", aboutTitle: "A Practice Built<br>on Patient Care",
    aboutDesc: "A Frisco dental practice with a passion for dentistry and patient care. We use the latest technology and materials for every procedure, from fillings to implants.",
    aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "5.0", aboutBadgeLabel: "Google Rating",
    aboutPoints: ["State-of-the-art dental technology", "Computerized imaging for treatment planning", "Non-metal, top-rated dental materials"],
    services: [
      { icon: "fa-tooth", title: "Dental Emergency", desc: "Fast, reliable care when you need it.", img: "assets/images/smiling_patient.jpg" },
      { icon: "fa-teeth", title: "Dental Hygiene", desc: "Routine cleanings and preventive care.", img: "assets/images/smiling_patient2.jpg" },
      { icon: "fa-tooth", title: "Composite Fillings", desc: "Modern treatment for tooth decay.", img: "assets/images/smiling_patient3.jpg" },
      { icon: "fa-tooth", title: "Dental Implants", desc: "Titanium tooth replacements built to last.", img: "assets/images/smiling_patient4.jpg" },
      { icon: "fa-tooth", title: "Root Canals", desc: "Comfortable, precise root canal therapy.", img: "assets/images/checkup4.jpg" },
      { icon: "fa-tooth", title: "Porcelain Crowns", desc: "Natural-looking, durable restorations.", img: "assets/images/check_up.jpg" }
    ],
    doctors: [
      { img: "assets/images/check_up.jpg", name: "Dr. Vlad Sokransky", role: "Lead Dentist", rating: "5.0", experience: "15+ years", qualifications: "DDS" }
    ],
    reviews: [
      { name: "Elena R.", loc: "Frisco", rating: 5, text: "Incredibly modern office and Dr. Sokransky explains everything clearly. Highly recommend.", img: "assets/images/smiling_patient.jpg" },
      { name: "Tom B.", loc: "Frisco", rating: 5, text: "The imaging technology alone sets this office apart. Very thorough care.", img: "assets/images/smiling_patient2.jpg" },
      { name: "Nadia F.", loc: "Frisco", rating: 5, text: "Clean, professional, and genuinely caring staff. My go-to dentist in Frisco.", img: "assets/images/smiling_patient3.jpg" }
    ],
    faqs: [
      { q: "Do you accept insurance?", a: "Yes, please contact our office to confirm your specific plan." },
      { q: "What are your opening hours?", a: "Monday to Friday, hours vary — call to confirm." },
      { q: "How do I book an appointment?", a: "Book online or call our office directly." },
      { q: "Can I cancel or reschedule?", a: "Yes, please give us as much notice as possible." }
    ],
    contactTitle: "Book Your Visit",
    contactDesc: "Fill in the form below and we'll confirm a time that works for you.",
    formServices: ["Dental Emergency", "Dental Hygiene", "Composite Fillings", "Dental Implants", "Root Canals", "Porcelain Crowns"],
    footerDesc: "A Frisco dental practice with a passion for dentistry and patient care.",
    footerTagline: "We make it convenient for you to stay healthy.",
    mapsUrl: "https://maps.google.com/?q=3492+Legacy+Dr+600+Frisco+TX+75034",
    address: "3492 Legacy Dr. #600, Frisco, TX 75034",
    hours: [{ day: "Mon – Fri", time: "9:00 AM – 5:00 PM" }, { day: "Sat – Sun", time: "Closed" }],
    social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-yelp", url: "https://yelp.com" }]
  },
  
   rockhill: {
    name1: "Rock Hill", name2: "Dental Care",
    color: "#262019", colorAccent: "#E0654B", colorMint: "#F4E3DD", colorCream: "#FFFFFF",
    phone: "(469) 430-0665", email: "info@rockhilldentalcaretx.com", location: "Frisco, TX", availability: "Tue–Fri, see hours below",
    navLinks: ["Home", "Services", "Team", "Contact"],
    heroEyebrow: "Comprehensive Care for Your Overall Wellness",
    heroTitle: "Personalized Care<br><span class='accent'>for a Healthier Smile.</span>",
    heroDesc: "You deserve a healthy, beautiful smile — the Rock Hill Dental Care team provides personalized care solutions to help you get the smile you've always wanted.",
    heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Schedule With Us", heroSecondary: "Our Services",
    heroCardLabel: "Next Available Slot", heroCardDay: "This Week", heroCardTime: "By Appointment",
    stat1Val: "4.5", stat1Label: "Patient Rating", stat2Val: "54", stat2Label: "Google Reviews", stat3Val: "Most", stat3Label: "Insurance Accepted",
    aboutEyebrow: "Meet the Team", aboutTitle: "Patient-Focused<br>Care, Every Visit",
    aboutDesc: "Led by Dr. Zahra Athar, our team is dedicated to providing patient-focused care and has created a positive atmosphere so you can look forward to visiting our office.",
    aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "4.5★", aboutBadgeLabel: "54 Reviews",
    aboutPoints: ["Personalized care solutions", "New patients always welcome", "Most insurance plans accepted"],
    services: [
      { icon: "fa-tooth", title: "Dental Implants", desc: "Renew your smile with lasting implants.", img: "assets/images/smiling_patient.jpg" },
      { icon: "fa-teeth", title: "Invisalign", desc: "A comfortable, invisible alternative to braces.", img: "assets/images/smiling_patient2.jpg" },
      { icon: "fa-tooth", title: "Preventative Oral Health", desc: "Dental cleanings and checkups.", img: "assets/images/smiling_patient3.jpg" },
      { icon: "fa-tooth", title: "Sealants", desc: "Protect teeth from decay early.", img: "assets/images/smiling_patient4.jpg" },
      { icon: "fa-tooth", title: "Fluoride Treatment", desc: "Strengthen enamel and protect your smile.", img: "assets/images/checkup4.jpg" },
      { icon: "fa-tooth", title: "Implant-Supported Dentures", desc: "Secure, natural-feeling dentures.", img: "assets/images/check_up.jpg" }
    ],
    doctors: [
      { img: "assets/images/check_up.jpg", name: "Dr. Zahra Athar", role: "Lead Dentist", rating: "4.5", experience: "10+ years", qualifications: "DDS" }
    ],
    reviews: [
      { name: "Angela M.", loc: "Frisco", rating: 5, text: "The team is dedicated to providing patient-focused care. Always a positive experience.", img: "assets/images/smiling_patient.jpg" },
      { name: "Derrick S.", loc: "Frisco", rating: 4, text: "Great office, easy scheduling, and Dr. Athar is thorough and kind.", img: "assets/images/smiling_patient2.jpg" },
      { name: "Priya N.", loc: "Frisco", rating: 5, text: "Comfortable atmosphere and very transparent about treatment options.", img: "assets/images/smiling_patient3.jpg" }
    ],
    faqs: [
      { q: "Do you accept insurance?", a: "Yes, most insurance plans are accepted, including Medicare Advantage." },
      { q: "What are your opening hours?", a: "Tuesday to Friday, 8:30am to 5:30pm. Closed Monday, Saturday, and Sunday." },
      { q: "How do I book an appointment?", a: "Schedule with us online or call our office directly." },
      { q: "Can I cancel or reschedule?", a: "Yes, please give us as much notice as possible." }
    ],
    contactTitle: "Schedule With Us",
    contactDesc: "Fill in the form and our team will confirm a time that works for you.",
    formServices: ["Dental Implants", "Invisalign", "Preventative Oral Health", "Sealants", "Fluoride Treatment", "Implant-Supported Dentures"],
    footerDesc: "Comprehensive, personalized dental care for your overall wellness in Frisco, TX.",
    footerTagline: "Care provided by local, independent practices.",
    mapsUrl: "https://maps.google.com/?q=12275+University+Dr+Ste+250+Frisco+TX+75035",
    address: "12275 University Dr, Ste 250, Frisco, TX 75035",
    hours: [{ day: "Tue", time: "8:30 AM – 5:00 PM" }, { day: "Wed – Thu", time: "8:30 AM – 5:30 PM" }, { day: "Fri", time: "8:30 AM – 5:30 PM" }, { day: "Sat – Mon", time: "Closed" }],
    social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-instagram", url: "https://instagram.com" }]
  },
  
   dentalcarefrisco: {
    name1: "Dental Care", name2: "of Frisco",
    color: "#22303F", colorAccent: "#D4A24C", colorMint: "#EDE6D3", colorCream: "#FFFFFF",
    phone: "(214) 436-5122", email: "info@dentalcareoffrisco.com", location: "Frisco, TX", availability: "Mon–Fri, see hours below",
    navLinks: ["Home", "Services", "About", "Contact"],
    heroEyebrow: "A Different Kind of Dentist",
    heroTitle: "We Do It All,<br><span class='accent'>So You Don't Have To Search.</span>",
    heroDesc: "Dr. Thomas Grant, DMD, offers a wide range of personalized, compassionate dental treatments — all in one convenient Frisco office.",
    heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Request Appointment", heroSecondary: "Our Services",
    heroCardLabel: "Next Available Slot", heroCardDay: "This Week", heroCardTime: "By Appointment",
    stat1Val: "Best D", stat1Label: "Awarded 2022", stat2Val: "All", stat2Label: "Ages Welcome", stat3Val: "In-Office", stat3Label: "Discount Plan Available",
    aboutEyebrow: "Meet the Doctor", aboutTitle: "Dr. Thomas Grant,<br>DMD",
    aboutDesc: "Dr. Grant is happy to be part of your dental care, and enjoys treating the families of Frisco with the latest in dental technology.",
    aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "Best D", aboutBadgeLabel: "2022 Award",
    aboutPoints: ["In-office discount dental plan available", "No annual maximums, no waiting periods", "TMJ & migraine relief consultations"],
    services: [
      { icon: "fa-tooth", title: "Crowns & Restorations", desc: "Long-lasting, natural-looking repairs.", img: "assets/images/smiling_patient.jpg" },
      { icon: "fa-teeth", title: "Invisalign", desc: "A straighter smile without metal braces.", img: "assets/images/smiling_patient2.jpg" },
      { icon: "fa-tooth", title: "Dental Implants", desc: "Replace missing teeth with confidence.", img: "assets/images/smiling_patient3.jpg" },
      { icon: "fa-tooth", title: "TMJ & Sleep Apnea", desc: "Relief for jaw pain, migraines, and sleep issues.", img: "assets/images/smiling_patient4.jpg" },
      { icon: "fa-tooth", title: "Routine Cleanings", desc: "Preventive care to keep your smile healthy.", img: "assets/images/checkup4.jpg" },
      { icon: "fa-tooth", title: "New Patient Exams", desc: "A thorough first visit, done right.", img: "assets/images/check_up.jpg" }
    ],
    doctors: [
      { img: "assets/images/check_up.jpg", name: "Dr. Thomas Grant", role: "Lead Dentist", rating: "4.8", experience: "20+ years", qualifications: "DMD" }
    ],
    reviews: [
      { name: "Roan S.", loc: "Frisco", rating: 5, text: "Dr. Grant and his staff are wonderful, kind, and always professional.", img: "assets/images/smiling_patient.jpg" },
      { name: "Melissa K.", loc: "Frisco", rating: 5, text: "The discount plan made treatment so much more accessible for our family.", img: "assets/images/smiling_patient2.jpg" },
      { name: "Andre P.", loc: "Frisco", rating: 5, text: "Finally found relief for my migraines through their TMJ treatment. Truly grateful.", img: "assets/images/smiling_patient3.jpg" }
    ],
    faqs: [
      { q: "Do you accept insurance?", a: "Yes, and we also offer an in-office discount dental plan for uninsured patients." },
      { q: "What are your opening hours?", a: "Monday to Friday — call or request an appointment online to confirm times." },
      { q: "How do I book an appointment?", a: "Request an appointment through our online form or call our office." },
      { q: "Can I cancel or reschedule?", a: "Yes, just give us as much notice as possible." }
    ],
    contactTitle: "Request Your Appointment",
    contactDesc: "Fill in the form and our team will confirm a time that works for you.",
    formServices: ["Crowns & Restorations", "Invisalign", "Dental Implants", "TMJ & Sleep Apnea", "Routine Cleanings", "New Patient Exams"],
    footerDesc: "Personalized, compassionate dentistry for the whole family in Frisco, TX.",
    footerTagline: "No more searching — we do it all.",
    mapsUrl: "https://maps.google.com/?q=Dental+Care+of+Frisco+TX",
    address: "Preston Rd, Frisco, TX 75034",
    hours: [{ day: "Mon – Thu", time: "8:00 AM – 5:00 PM" }, { day: "Friday", time: "8:00 AM – 2:00 PM" }, { day: "Sat – Sun", time: "Closed" }],
    social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-google", url: "https://google.com" }]
  },
  
   friscosdentists: {
    name1: "Frisco's", name2: "Dentists",
    color: "#3B2E5A", colorAccent: "#4FBDB0", colorMint: "#E3DCF0", colorCream: "#FFFFFF",
    phone: "(972) 377-7333", email: "info@friscosdentists.com", location: "Frisco, TX", availability: "Mon–Wed, Thu mornings",
    navLinks: ["Home", "Services", "About", "Contact"],
    heroEyebrow: "Caring Family Dentists in Frisco, Texas",
    heroTitle: "Frisco's<br><span class='accent'>Friendliest Dentists.</span>",
    heroDesc: "We're here to take your worries away while helping you achieve a radiant, healthy smile — for every member of the family.",
    heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Request Appointment", heroSecondary: "Our Services",
    heroCardLabel: "Next Available Slot", heroCardDay: "This Week", heroCardTime: "By Appointment",
    stat1Val: "25+", stat1Label: "Years of Experience", stat2Val: "All", stat2Label: "Ages Welcome", stat3Val: "Baylor", stat3Label: "University Graduate",
    aboutEyebrow: "Meet the Doctor", aboutTitle: "Dr. Robert Neal,<br>Your Trusted Dentist",
    aboutDesc: "A proud Texas native, Dr. Robert Neal strives to serve his family of dental patients with warmth and compassion, and has done so for over 25 years.",
    aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "25+", aboutBadgeLabel: "Years of Care",
    aboutPoints: ["Preventative and restorative dentistry", "Compassionate care for the whole family", "Serving Collin and Denton counties"],
    services: [
      { icon: "fa-tooth", title: "Restorative Dentistry", desc: "Fillings, crowns, and root canals done right.", img: "assets/images/smiling_patient.jpg" },
      { icon: "fa-teeth", title: "Dental Emergencies", desc: "Fast, caring attention when you need it.", img: "assets/images/smiling_patient2.jpg" },
      { icon: "fa-tooth", title: "Preventative Care", desc: "Regular exams and cleanings for lifelong health.", img: "assets/images/smiling_patient3.jpg" },
      { icon: "fa-tooth", title: "Cosmetic Dentistry", desc: "Veneers and whitening for a confident smile.", img: "assets/images/smiling_patient4.jpg" },
      { icon: "fa-tooth", title: "Pediatric Dentistry", desc: "Gentle first visits for your youngest patients.", img: "assets/images/checkup4.jpg" },
      { icon: "fa-tooth", title: "Dental Implants", desc: "Reliable, natural-looking tooth replacement.", img: "assets/images/check_up.jpg" }
    ],
    doctors: [
      { img: "assets/images/check_up.jpg", name: "Dr. Robert Neal", role: "Lead Dentist", rating: "4.9", experience: "25+ years", qualifications: "DDS, Baylor University" }
    ],
    reviews: [
      { name: "Jarah H.", loc: "Frisco", rating: 5, text: "I highly recommend Dr. Neal to anyone who is looking. He's honest, thorough, and doesn't push unnecessary work.", img: "assets/images/smiling_patient.jpg" },
      { name: "Colton B.", loc: "Frisco", rating: 5, text: "25 years of experience really shows. Straightforward, kind, and skilled.", img: "assets/images/smiling_patient2.jpg" },
      { name: "Renee A.", loc: "Frisco", rating: 5, text: "My kids actually enjoy their visits here. Wonderful with children.", img: "assets/images/smiling_patient3.jpg" }
    ],
    faqs: [
      { q: "Do you accept insurance?", a: "Yes, contact our office to confirm your specific plan." },
      { q: "What are your opening hours?", a: "Monday to Wednesday 8am–5pm, Thursday 8am–12pm, after hours by appointment." },
      { q: "How do I book an appointment?", a: "Call our office or request an appointment through our online form." },
      { q: "Can I cancel or reschedule?", a: "Yes, please give us as much notice as possible." }
    ],
    contactTitle: "Contact Frisco's Dentists Today",
    contactDesc: "A member of our team will be in touch shortly to confirm your details.",
    formServices: ["Restorative Dentistry", "Dental Emergencies", "Preventative Care", "Cosmetic Dentistry", "Pediatric Dentistry", "Dental Implants"],
    footerDesc: "Caring family dentistry in Frisco, Texas — trusted for over 25 years.",
    footerTagline: "We are here for you, Frisco.",
    mapsUrl: "https://maps.google.com/?q=6352+Stonebrook+Pkwy+Suite+100+Frisco+TX+75034",
    address: "6352 Stonebrook Pkwy, Suite 100, Frisco, TX 75034",
    hours: [{ day: "Mon – Wed", time: "8:00 AM – 5:00 PM" }, { day: "Thursday", time: "8:00 AM – 12:00 PM" }, { day: "Fri – Sun", time: "By Appointment Only" }],
    social: [{ icon: "fa-yelp", url: "https://yelp.com" }, { icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-google", url: "https://google.com" }]
  },
  
   waterfrontfamily: {
    name1: "Waterfront", name2: "Family Dentistry",
    color: "#0E3A5C", colorAccent: "#F2994A", colorMint: "#DCEFFA", colorCream: "#FFFFFF",
    phone: "+1 972-987-4343", email: "office@waterfrontsmiles.com", location: "Frisco, TX", availability: "Mon–Fri, hours vary",
    navLinks: ["Home", "Services", "About", "Contact"],
    heroEyebrow: "Caring for Every Smile, Every Family",
    heroTitle: "Your Family's Smile,<br><span class='accent'>Our Life's Work.</span>",
    heroDesc: "Providing gentle, modern, and personalized dental care in Frisco, TX — where technology meets compassion to create brighter, healthier smiles for all ages.",
    heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Book Your Visit", heroSecondary: "Our Services",
    heroCardLabel: "Next Available Slot", heroCardDay: "This Week", heroCardTime: "By Appointment",
    stat1Val: "93%", stat1Label: "Patient Satisfaction", stat2Val: "10+", stat2Label: "Years of Expert Experience", stat3Val: "1,000+", stat3Label: "Family Smiles Cared For",
    aboutEyebrow: "Meet the Doctor", aboutTitle: "Dr. Lavanya<br>Rudrapatna",
    aboutDesc: "Led by Dr. Lavi, our team blends advanced technology with a caring touch to provide quality dental care for every member of the family.",
    aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "93%", aboutBadgeLabel: "Patient Satisfaction",
    aboutPoints: ["Compassionate, comfort-focused visits", "Advanced technology paired with genuine care", "Flexible, affordable payment plans"],
    services: [
      { icon: "fa-tooth", title: "Preventive Dentistry", desc: "Keeping your smile strong and healthy.", img: "assets/images/smiling_patient.jpg" },
      { icon: "fa-child-reaching", title: "Pediatric Dentistry", desc: "Gentle, fun, stress-free visits for kids.", img: "assets/images/smiling_patient2.jpg" },
      { icon: "fa-wand-magic-sparkles", title: "Cosmetic Dentistry", desc: "Whitening and veneers for lasting confidence.", img: "assets/images/smiling_patient3.jpg" },
      { icon: "fa-teeth", title: "Orthodontics & Invisalign", desc: "Straightening teeth discreetly and comfortably.", img: "assets/images/smiling_patient4.jpg" },
      { icon: "fa-tooth", title: "Implants & Restorations", desc: "Durable, natural-looking tooth replacement.", img: "assets/images/checkup4.jpg" },
      { icon: "fa-tooth", title: "Root Canals & Extractions", desc: "Relieving pain safely with precision care.", img: "assets/images/check_up.jpg" }
    ],
    doctors: [
      { img: "assets/images/check_up.jpg", name: "Dr. Lavanya Rudrapatna", role: "Lead Dentist", rating: "4.9", experience: "10+ years", qualifications: "DDS" }
    ],
    reviews: [
      { name: "Felix E.", loc: "Frisco", rating: 5, text: "Dr. Lavi and her team are amazing! They made me feel so comfortable, and my teeth have never looked better.", img: "assets/images/smiling_patient.jpg" },
      { name: "Tanya W.", loc: "Frisco", rating: 5, text: "The most comforting dental office I've been to. They genuinely listen.", img: "assets/images/smiling_patient2.jpg" },
      { name: "Rico D.", loc: "Frisco", rating: 5, text: "Great with my kids and always transparent about costs and options.", img: "assets/images/smiling_patient3.jpg" }
    ],
    faqs: [
      { q: "Do you accept insurance?", a: "Yes, contact us to confirm your specific plan and coverage." },
      { q: "What are your opening hours?", a: "Monday to Friday — call or book online to confirm available times." },
      { q: "How do I book an appointment?", a: "Book your visit online or call our office directly." },
      { q: "Can I cancel or reschedule?", a: "Yes, please give us as much notice as possible." }
    ],
    contactTitle: "Book Your Appointment",
    contactDesc: "Experience gentle, personalized dental care in Frisco, TX. Your perfect smile awaits.",
    formServices: ["Preventive Dentistry", "Pediatric Dentistry", "Cosmetic Dentistry", "Orthodontics & Invisalign", "Implants & Restorations", "Root Canals & Extractions"],
    footerDesc: "Gentle, modern, and personalized dental care in Frisco, TX.",
    footerTagline: "Your family's smile, our life's work.",
    mapsUrl: "https://maps.google.com/?q=255+W+Lebanon+St+300+Frisco+TX",
    address: "255 W Lebanon St #300, Frisco, TX",
    hours: [{ day: "Mon – Fri", time: "9:00 AM – 5:00 PM" }, { day: "Sat – Sun", time: "Closed" }],
    social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-x-twitter", url: "https://x.com" }, { icon: "fa-instagram", url: "https://instagram.com" }]
  },
  
   friscosmiles: {
    name1: "Frisco Smiles", name2: "Dentistry",
    color: "#16423C", colorAccent: "#6FCF97", colorMint: "#DFF3E8", colorCream: "#FFFFFF",
    phone: "(469) 212-9064", email: "info@friscosmilesdentistry.com", location: "Frisco, TX", availability: "Mon–Fri, see hours below",
    navLinks: ["Home", "Services", "About", "Contact"],
    heroEyebrow: "Exceptional Dentistry for Confident Smiles",
    heroTitle: "Welcome to<br><span class='accent'>Frisco Smiles Dentistry.</span>",
    heroDesc: "A trusted neighborhood practice serving Frisco since 2016. Our office features state-of-the-art technology and a warm, personal relationship with every patient.",
    heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Request Appointment", heroSecondary: "Our Services",
    heroCardLabel: "Next Available Slot", heroCardDay: "This Week", heroCardTime: "By Appointment",
    stat1Val: "Best D", stat1Label: "2019, 2020, 2021", stat2Val: "Since", stat2Label: "2016", stat3Val: "No Insurance?", stat3Label: "No Problem",
    aboutEyebrow: "Meet the Doctor", aboutTitle: "Dr. Thanh K. Hong,<br>DMD",
    aboutDesc: "Dr. Hong brings years of experience and a passion for helping patients of all ages. Whether it's a routine visit or a more complex procedure, quality is guaranteed.",
    aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "Best D", aboutBadgeLabel: "3 Years Running",
    aboutPoints: ["Complete dental care in one place", "Membership plans for uninsured patients", "Flexible scheduling to fit your life"],
    services: [
      { icon: "fa-wand-magic-sparkles", title: "Cosmetic Dentistry", desc: "Whitening and veneers for a confident smile.", img: "assets/images/smiling_patient.jpg" },
      { icon: "fa-tooth", title: "Dental Implants", desc: "Stable, natural-looking tooth replacement.", img: "assets/images/smiling_patient2.jpg" },
      { icon: "fa-teeth", title: "Preventive Care", desc: "Regular checkups to protect your smile.", img: "assets/images/smiling_patient3.jpg" },
      { icon: "fa-child-reaching", title: "Family Dentistry", desc: "Personal, friendly care for all ages.", img: "assets/images/smiling_patient4.jpg" },
      { icon: "fa-tooth", title: "Emergency Care", desc: "Fast attention when you need it most.", img: "assets/images/checkup4.jpg" },
      { icon: "fa-tooth", title: "Membership Plans", desc: "Accessible care, even without insurance.", img: "assets/images/check_up.jpg" }
    ],
    doctors: [
      { img: "assets/images/check_up.jpg", name: "Dr. Thanh K. Hong", role: "Lead Dentist", rating: "4.8", experience: "15+ years", qualifications: "DMD" }
    ],
    reviews: [
      { name: "Bianca R.", loc: "Frisco", rating: 5, text: "Been coming here since they opened. Dr. Hong and the team always make me feel like family.", img: "assets/images/smiling_patient.jpg" },
      { name: "Todd M.", loc: "Frisco", rating: 5, text: "Best D winner for a reason — professional, warm, and thorough every time.", img: "assets/images/smiling_patient2.jpg" },
      { name: "Iris V.", loc: "Frisco", rating: 5, text: "The membership plan was a lifesaver while I was between insurance plans.", img: "assets/images/smiling_patient3.jpg" }
    ],
    faqs: [
      { q: "Do you accept insurance?", a: "Yes, and we also offer membership plans for patients without insurance." },
      { q: "What are your opening hours?", a: "Monday to Friday, 8am to 5pm — Saturday closed." },
      { q: "How do I book an appointment?", a: "Request an appointment online or give us a call." },
      { q: "Can I cancel or reschedule?", a: "Yes, please give us as much notice as possible." }
    ],
    contactTitle: "Reach Out Today",
    contactDesc: "Fill in the form and our team will get back to you shortly.",
    formServices: ["Cosmetic Dentistry", "Dental Implants", "Preventive Care", "Family Dentistry", "Emergency Care", "Membership Plans"],
    footerDesc: "A trusted neighborhood dental practice serving Frisco since 2016.",
    footerTagline: "Healthy smiles, lasting confidence.",
    mapsUrl: "https://maps.google.com/?q=2955+Eldorado+Pkwy+Suite+110+Frisco+TX+75033",
    address: "2955 Eldorado Pkwy, Suite 110, Frisco, TX 75033",
    hours: [{ day: "Mon – Fri", time: "8:00 AM – 5:00 PM" }, { day: "Sat – Sun", time: "Closed" }],
    social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, 
    { icon: "fa-google", url: "https://google.com" }]
  },
    
   onpointdentistry: {
    name1: "On Point", name2: "Dentistry",
    color: "#182C3A", colorAccent: "#4FA7A0", colorMint: "#E2F1EF", colorCream: "#FFFFFF",
    phone: "(469) 476-4092", email: "frisco@onpointdentistry.com", location: "Frisco, TX", availability: "Mon–Fri, see hours below",
    navLinks: ["Home", "Services", "About", "Contact"],
    heroEyebrow: "Personalized Dentistry for Frisco Families",
    heroTitle: "Dental care that's<br><span class='accent'>always on point.</span>",
    heroDesc: "Comprehensive dental care with a personal approach. Our Frisco team combines advanced treatment options with a commitment to making every visit comfortable and straightforward.",
  heroImg: "assets/images/smiling_patient.jpg", heroCtaText: "Request Appointment", heroSecondary: "Explore Services",
  heroCardLabel: "Appointments Available", heroCardDay: "This Week", heroCardTime: "By Request",
  stat1Val: "FAGD", stat1Label: "Dr. Caballeros", stat2Val: "15+", stat2Label: "Care Services", stat3Val: "Same", stat3Label: "Practice Care",
  aboutEyebrow: "Meet Your Dentist", aboutTitle: "Dr. Marco Caballeros,<br>DDS FAGD",
  aboutDesc: "Dr. Marco Caballeros and his team provide comprehensive dental care with an emphasis on personalized treatment and long-term relationships with patients.",
  aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "FAGD", aboutBadgeLabel: "Academy of General Dentistry",
  aboutPoints: ["Comprehensive dental care under one roof", "Personalized treatment for every patient", "Comfort-focused care for the whole family"],
  services: [
    { icon: "fa-tooth", title: "Preventive Dentistry", desc: "Routine exams and cleanings to keep your smile healthy.", img: "assets/images/checkup.jpg" },
    { icon: "fa-tooth", title: "Dental Implants", desc: "Natural-looking tooth replacement designed for lasting function.", img: "assets/images/smiling_patient2.jpg" },
    { icon: "fa-wand-magic-sparkles", title: "Cosmetic Dentistry", desc: "Whitening and veneers to refresh the appearance of your smile.", img: "assets/images/smiling_patient.jpg" },
    { icon: "fa-face-smile", title: "Invisalign", desc: "Clear aligner treatment for a more confident smile.", img: "assets/images/smiling_patient3.jpg" },
    { icon: "fa-heart", title: "Sedation Dentistry", desc: "Comfort-focused options for patients who feel nervous about treatment.", img: "assets/images/checkup4.jpg" },
    { icon: "fa-kit-medical", title: "Emergency Dentistry", desc: "Prompt attention when unexpected dental problems arise.", img: "assets/images/check_up.jpg" }
  ],
  doctors: [
    { img: "assets/images/check_up.jpg", name: "Dr. Marco Caballeros", role: "Dentist & FAGD", rating: "4.9", experience: "20+ years", qualifications: "DDS, FAGD" },
    { img: "assets/images/clinic_staff.jpg", name: "Dr. Carlos Parra", role: "Dentist", rating: "4.9", experience: "General Dentistry", qualifications: "DDS" }
  ],
  reviews: [
    { name: "Lauren M.", loc: "Frisco", rating: 5, text: "The whole team made the experience easy and comfortable. Everything was explained clearly from the beginning.", img: "assets/images/smiling_patient.jpg" },
    { name: "David R.", loc: "Frisco", rating: 5, text: "Professional, friendly, and thorough. I really appreciate having so many treatment options in one office.", img: "assets/images/smiling_patient2.jpg" },
    { name: "Megan T.", loc: "Frisco", rating: 5, text: "The staff took the time to answer all my questions and never made me feel rushed.", img: "assets/images/smiling_patient3.jpg" }
  ],
  faqs: [
    { q: "What dental services do you offer?", a: "We provide preventive, restorative, cosmetic, implant, sedation, Invisalign, and emergency dental care." },
    { q: "Do you treat dental emergencies?", a: "Yes. Our office offers emergency dental care for unexpected dental problems." },
    { q: "Do you offer Invisalign?", a: "Yes, Invisalign clear aligner treatment is available." },
    { q: "How do I request an appointment?", a: "You can request an appointment online or contact the Frisco office directly." }
  ],
  contactTitle: "Let's Get You Smiling",
  contactDesc: "Tell us what you need and our team will help you find the right next step.",
  formServices: ["Preventive Dentistry", "Dental Implants", "Cosmetic Dentistry", "Invisalign", "Sedation Dentistry", "Emergency Dentistry"],
  footerDesc: "Personalized, comprehensive dental care for patients and families in Frisco.",
  footerTagline: "Modern dentistry. Personal care.",
  mapsUrl: "https://maps.google.com/?q=9560+Legacy+Dr+Suite+230+Frisco+TX+75033",
  address: "9560 Legacy Dr., Suite 230, Frisco, TX 75033",
  hours: [
    { day: "Monday", time: "8:00 AM – 5:00 PM" },
    { day: "Tuesday", time: "8:00 AM – 5:00 PM" },
    { day: "Wednesday", time: "7:00 AM – 4:00 PM" },
    { day: "Thursday", time: "7:00 AM – 4:00 PM" },
    { day: "Friday", time: "8:00 AM – 5:00 PM" },
    { day: "Sat – Sun", time: "Closed" }
  ],
   social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-google", url: "https://google.com" }]
},

   aifamilydental: {
  name1: "Ai Family", name2: "Dental",
  color: "#243B53", colorAccent: "#E07A5F", colorMint: "#FCE9E2", colorCream: "#FFFFFF",
  phone: "(972) 248-9955", email: "info@aidentaldallas.com", location: "Frisco, TX", availability: "Mon–Sat, see hours below",
  navLinks: ["Home", "Treatments", "About", "Contact"],
  heroEyebrow: "Family-Owned Dentistry Since 2001",
  heroTitle: "Personal care for<br><span class='accent'>every generation.</span>",
  heroDesc: "Independent, family-operated dentistry focused on one-on-one care, modern treatment, and making every patient feel comfortable.",
  heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Book an Appointment", heroSecondary: "Our Treatments",
  heroCardLabel: "Next Available", heroCardDay: "This Week", heroCardTime: "By Appointment",
  stat1Val: "2001", stat1Label: "Practice Founded", stat2Val: "1:1", stat2Label: "Patient Care", stat3Val: "6", stat3Label: "Days Available",
  aboutEyebrow: "Meet Your Dentist", aboutTitle: "Dr. Yen-yo Liao,<br>DDS",
  aboutDesc: "Dr. Yen-yo Liao and the Ai Family Dental team focus on personalized care, modern dentistry, and helping families maintain healthy smiles for life.",
  aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "2001", aboutBadgeLabel: "Serving Families",
  aboutPoints: ["Independent and family-operated", "Comfort-focused dental environment", "Japanese-speaking staff available"],
  services: [
    { icon: "fa-child-reaching", title: "Pediatric Dentistry", desc: "Friendly dental care designed with younger patients in mind.", img: "assets/images/smiling_child.jpg" },
    { icon: "fa-tooth", title: "Dental Implants", desc: "Implant placement and restoration for missing teeth.", img: "assets/images/smiling_patient2.jpg" },
    { icon: "fa-tooth", title: "Root Canals", desc: "Comfortable treatment to preserve teeth affected by infection.", img: "assets/images/checkup4.jpg" },
    { icon: "fa-face-smile", title: "Invisalign", desc: "Clear aligner treatment for a discreet way to straighten teeth.", img: "assets/images/smiling_patient3.jpg" },
    { icon: "fa-moon", title: "Sleep Apnea Care", desc: "Dental solutions for snoring and sleep-related concerns.", img: "assets/images/check_up.jpg" },
    { icon: "fa-heart", title: "Comfort Dentistry", desc: "Nitrous oxide and thoughtful amenities for anxious patients.", img: "assets/images/clinic_staff.jpg" }
  ],
  doctors: [
    { img: "assets/images/check_up.jpg", name: "Dr. Yen-yo Liao", role: "Lead Dentist", rating: "4.9", experience: "20+ years", qualifications: "DDS" }
  ],
  reviews: [
    { name: "Ken", loc: "Frisco", rating: 5, text: "The staff was courteous and the visit felt very personal. I appreciated how clearly everything was explained.", img: "assets/images/smiling_patient.jpg" },
    { name: "Sarah N.", loc: "Frisco", rating: 5, text: "A very welcoming office. The team made sure I was comfortable throughout the appointment.", img: "assets/images/smiling_patient2.jpg" },
    { name: "Michael L.", loc: "Frisco", rating: 5, text: "I like that they take time with each patient instead of making the visit feel rushed.", img: "assets/images/smiling_patient3.jpg" }
  ],
  faqs: [
    { q: "Do you see children?", a: "Yes. Pediatric dentistry is one of the treatments offered at Ai Family Dental." },
    { q: "Do you offer Invisalign?", a: "Yes, the practice offers Invisalign clear aligner treatment." },
    { q: "Do you help patients with dental anxiety?", a: "Yes. The office offers nitrous oxide and other comfort-focused amenities." },
    { q: "Do you offer Japanese language support?", a: "Yes. Japanese-speaking staff are available at the practice." }
  ],
  contactTitle: "Start Your Dental Journey",
  contactDesc: "Reach out to our team and we'll help you find the right treatment for your needs.",
  formServices: ["Pediatric Dentistry", "Dental Implants", "Root Canals", "Invisalign", "Sleep Apnea Care", "General Dentistry"],
  footerDesc: "Independent, family-operated dentistry serving Frisco families since 2001.",
  footerTagline: "Personal care. Healthy smiles.",
  mapsUrl: "https://maps.google.com/?q=11500+State+Hwy+121+Suite+920+Frisco+TX+75035",
  address: "11500 State Hwy 121, Suite 920, Frisco, TX 75035",
  hours: [
    { day: "Monday", time: "9:00 AM – 5:00 PM" },
    { day: "Tuesday", time: "9:00 AM – 5:00 PM" },
    { day: "Wednesday", time: "By Appointment" },
    { day: "Thursday", time: "9:00 AM – 5:00 PM" },
    { day: "Friday", time: "9:00 AM – 5:00 PM" },
    { day: "Saturday", time: "9:00 AM – 4:00 PM" },
    { day: "Sunday", time: "Closed" }
  ],
  social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-google", url: "https://google.com" }]
},

   panthercreekdental: {
  name1: "Panther Creek", name2: "Dental",
  color: "#193B4A", colorAccent: "#D7A84B", colorMint: "#EEF3E7", colorCream: "#FFFFFF",
  phone: "(945) 348-3500", email: "hello@panthercreekdental.com", location: "Frisco, TX", availability: "Tue–Sat, see hours below",
  navLinks: ["Home", "Services", "About", "Contact"],
  heroEyebrow: "Modern Dentistry. Genuine Care.",
  heroTitle: "The Panther Creek<br><span class='accent'>Dental Difference.</span>",
  heroDesc: "Personalized dental care built around comfort, convenience, and modern technology for patients throughout Frisco and the surrounding communities.",
  heroImg: "assets/images/smiling_patient.jpg", heroCtaText: "Book Your Visit", heroSecondary: "View Services",
  heroCardLabel: "New Patient Special", heroCardDay: "$149", heroCardTime: "Exam + X-rays + Cleaning",
  stat1Val: "$149", stat1Label: "New Patient Special", stat2Val: "Same-Day", stat2Label: "Appointments", stat3Val: "1", stat3Label: "Saturday / Month",
  aboutEyebrow: "Meet Your Dentist", aboutTitle: "Dr. Adesuwa<br>Okonedo, DDS",
  aboutDesc: "Dr. Okonedo and her team bring a compassionate, concierge-style approach to dentistry, combining modern technology with personalized treatment plans.",
  aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "DDS", aboutBadgeLabel: "Dr. Adesuwa Okonedo",
  aboutPoints: ["Concierge-style personalized care", "Modern dental technology", "Flexible payment options"],
  services: [
    { icon: "fa-tooth", title: "Dental Implants", desc: "Restore missing teeth with modern implant solutions.", img: "assets/images/smiling_patient2.jpg" },
    { icon: "fa-wand-magic-sparkles", title: "Teeth Whitening", desc: "Brighten your smile with professional whitening care.", img: "assets/images/smiling_patient.jpg" },
    { icon: "fa-face-smile", title: "Clear Aligners", desc: "Discreet orthodontic treatment for a straighter smile.", img: "assets/images/smiling_patient3.jpg" },
    { icon: "fa-tooth", title: "Crowns & Bridges", desc: "Restore damaged or missing teeth with durable solutions.", img: "assets/images/checkup4.jpg" },
    { icon: "fa-heart", title: "Sedation Dentistry", desc: "A calmer, more comfortable experience for nervous patients.", img: "assets/images/check_up.jpg" },
    { icon: "fa-tooth", title: "Emergency Care", desc: "Prompt dental attention when you need it most.", img: "assets/images/clinic_staff.jpg" }
  ],
  doctors: [
    { img: "assets/images/check_up.jpg", name: "Dr. Adesuwa Okonedo", role: "Lead Dentist", rating: "4.9", experience: "General Dentistry", qualifications: "DDS" }
  ],
  reviews: [
    { name: "Rachel P.", loc: "Frisco", rating: 5, text: "The team was incredibly welcoming and took the time to explain every part of my treatment plan.", img: "assets/images/smiling_patient.jpg" },
    { name: "Chris D.", loc: "Frisco", rating: 5, text: "Clean office, friendly staff, and a much more relaxed experience than I expected.", img: "assets/images/smiling_patient2.jpg" },
    { name: "Amanda S.", loc: "Frisco", rating: 5, text: "I really liked how personalized the appointment felt. Nobody made me feel rushed.", img: "assets/images/smiling_patient3.jpg" }
  ],
  faqs: [
    { q: "Do you accept new patients?", a: "Yes. Panther Creek Dental welcomes new patients and offers online booking." },
    { q: "Do you offer emergency appointments?", a: "Yes. The practice welcomes emergency appointments." },
    { q: "Do you offer clear aligners?", a: "Yes. Clear aligner therapy is available." },
    { q: "Do you offer payment options?", a: "Yes. Flexible payment options are available." }
  ],
  contactTitle: "Experience the Difference",
  contactDesc: "Tell us what you're looking for and our team will help you plan your visit.",
  formServices: ["Dental Implants", "Teeth Whitening", "Clear Aligners", "Crowns & Bridges", "Sedation Dentistry", "Emergency Care"],
  footerDesc: "Compassionate, modern dentistry serving Frisco and surrounding communities.",
  footerTagline: "Restore smiles. Rebuild confidence.",
  mapsUrl: "https://maps.google.com/?q=11020+Panther+Creek+Pkwy+Suite+300+Frisco+TX+75035",
  address: "11020 Panther Creek Pkwy, Suite 300, Frisco, TX 75035",
  hours: [
    { day: "Monday", time: "Closed" },
    { day: "Tuesday", time: "9:00 AM – 5:00 PM" },
    { day: "Wednesday", time: "10:00 AM – 6:00 PM" },
    { day: "Thursday", time: "9:00 AM – 5:00 PM" },
    { day: "Friday", time: "8:00 AM – 4:00 PM" },
    { day: "Saturday", time: "9:00 AM – 3:00 PM*" },
    { day: "Sunday", time: "Closed" }
  ],
  social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-google", url: "https://google.com" }]
},

   friscoelmdental: {
  name1: "Frisco Elm", name2: "Dental",
  color: "#315B4F", colorAccent: "#D19A66", colorMint: "#EAF2EC", colorCream: "#FFFDF8",
  phone: "(214) 705-7100", email: "", location: "Little Elm, TX", availability: "Mon–Sat, see hours below",
  navLinks: ["Home", "Services", "About", "Contact"],
  heroEyebrow: "Comfortable Care for Little Elm Families",
  heroTitle: "A better dental visit<br><span class='accent'>starts here.</span>",
  heroDesc: "A welcoming Little Elm dental practice combining advanced technology, family-friendly amenities, and compassionate care for patients of all ages.",
  heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Request Appointment", heroSecondary: "Explore Care",
  heroCardLabel: "Saturday Hours", heroCardDay: "Every Other", heroCardTime: "10 AM – 3 PM",
  stat1Val: "10+", stat1Label: "Years of Experience", stat2Val: "15+", stat2Label: "Years Experience", stat3Val: "6", stat3Label: "Days Available",
  aboutEyebrow: "Meet The Team", aboutTitle: "Dr. Vidya Suri<br>& Dr. Tran",
  aboutDesc: "Our dental team brings years of experience in general and cosmetic dentistry, with a focus on comfortable care and practical treatment options.",
  aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "15+", aboutBadgeLabel: "Years Experience",
  aboutPoints: ["Family-friendly office environment", "Leading-edge dental technology", "Flexible scheduling and payment options"],
  services: [
    { icon: "fa-tooth", title: "General Dentistry", desc: "Complete preventive and restorative care for healthy smiles.", img: "assets/images/checkup.jpg" },
    { icon: "fa-wand-magic-sparkles", title: "Cosmetic Dentistry", desc: "Personalized treatments to improve the appearance of your smile.", img: "assets/images/smiling_patient.jpg" },
    { icon: "fa-tooth", title: "Dental Implants", desc: "Modern tooth replacement options for missing teeth.", img: "assets/images/smiling_patient2.jpg" },
    { icon: "fa-face-smile", title: "Clear Aligners", desc: "Comfortable options for achieving a straighter smile.", img: "assets/images/smiling_patient3.jpg" },
    { icon: "fa-child-reaching", title: "Family Care", desc: "A welcoming environment for patients of all ages.", img: "assets/images/smiling_child.jpg" },
    { icon: "fa-tooth", title: "Restorative Care", desc: "Crowns, fillings, and other treatments to restore your smile.", img: "assets/images/checkup4.jpg" }
  ],
  doctors: [
    { img: "assets/images/check_up.jpg", name: "Dr. Vidya Suri", role: "Dentist", rating: "4.8", experience: "10+ years", qualifications: "DDS" },
    { img: "assets/images/clinic_staff.jpg", name: "Dr. Tran", role: "Dentist", rating: "4.8", experience: "15+ years", qualifications: "DDS" }
  ],
  reviews: [
    { name: "Emily K.", loc: "Little Elm", rating: 5, text: "The office feels very welcoming and family-friendly. The team made the appointment easy from start to finish.", img: "assets/images/smiling_patient.jpg" },
    { name: "Jason W.", loc: "Little Elm", rating: 5, text: "I appreciated how clearly the treatment options were explained without feeling pressured.", img: "assets/images/smiling_patient2.jpg" },
    { name: "Nina R.", loc: "Little Elm", rating: 5, text: "Great experience for our family. The staff were friendly and the office was comfortable.", img: "assets/images/smiling_patient3.jpg" }
  ],
  faqs: [
    { q: "Do you treat children?", a: "Yes. Frisco Elm Dental welcomes patients of all ages." },
    { q: "Are you open on Saturdays?", a: "Yes. The office is open every other Saturday from 10:00 AM to 3:00 PM." },
    { q: "Do you offer cosmetic dentistry?", a: "Yes. Cosmetic and general dental services are available." },
    { q: "What technology do you use?", a: "The practice uses leading-edge dental technology and patient-friendly amenities." }
  ],
  contactTitle: "Your Smile, Your Schedule",
  contactDesc: "Reach out to our team to find a convenient time for your next visit.",
  formServices: ["General Dentistry", "Cosmetic Dentistry", "Dental Implants", "Clear Aligners", "Family Care", "Restorative Care"],
  footerDesc: "Family-friendly dental care serving Little Elm with modern technology and a personal touch.",
  footerTagline: "Comfortable care. Confident smiles.",
  mapsUrl: "https://maps.google.com/?q=2043+FM+423+%23100+Little+Elm+TX+75068",
  address: "2043 FM 423, #100, Little Elm, TX 75068",
  hours: [
    { day: "Monday", time: "10:00 AM – 6:00 PM" },
    { day: "Tuesday", time: "9:00 AM – 4:30 PM" },
    { day: "Wednesday", time: "10:00 AM – 6:00 PM" },
    { day: "Thursday", time: "9:00 AM – 4:30 PM" },
    { day: "Friday", time: "10:00 AM – 5:00 PM" },
    { day: "Saturday", time: "10:00 AM – 3:00 PM*" },
    { day: "Sunday", time: "Closed" }
  ],
  social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-google", url: "https://google.com" }]
},

   friscosquaredental: {
  name1: "Frisco Square", name2: "Dental",
  color: "#263238", colorAccent: "#B98B5E", colorMint: "#F2ECE5", colorCream: "#FFFFFF",
  phone: "(972) 712-4040", email: "", location: "Frisco, TX", availability: "Mon–Thu, see hours below",
  navLinks: ["Home", "Services", "About", "Contact"],
  heroEyebrow: "Affordable, Full-Service Dentistry",
  heroTitle: "Quality care for<br><span class='accent'>the whole family.</span>",
  heroDesc: "Frisco Square Dental provides comprehensive dental care in a convenient Frisco setting, from routine care to implants, crowns, veneers, and more.",
  heroImg: "assets/images/smiling_patient.jpg", heroCtaText: "Book an Appointment", heroSecondary: "Our Services",
  heroCardLabel: "Office Hours", heroCardDay: "Mon–Thu", heroCardTime: "8 AM – 4 PM",
  stat1Val: "2004", stat1Label: "Serving Frisco", stat2Val: "20+", stat2Label: "Years Local", stat3Val: "1", stat3Label: "Dedicated Dentist",
  aboutEyebrow: "Meet Your Dentist", aboutTitle: "Dr. Joey McElhaney,<br>DDS",
  aboutDesc: "Dr. Joey McElhaney has served the Frisco community through Frisco Square Dental since opening the practice in 2004.",
  aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "20+", aboutBadgeLabel: "Years in Frisco",
  aboutPoints: ["Long-standing Frisco practice", "Full-service dental care", "Convenient new-patient process"],
  services: [
    { icon: "fa-tooth", title: "Dental Implants", desc: "Reliable options for replacing missing teeth.", img: "assets/images/smiling_patient2.jpg" },
    { icon: "fa-tooth", title: "Crowns", desc: "Restore damaged teeth with durable dental crowns.", img: "assets/images/checkup4.jpg" },
    { icon: "fa-wand-magic-sparkles", title: "Veneers", desc: "Improve the appearance of your smile with custom veneers.", img: "assets/images/smiling_patient.jpg" },
    { icon: "fa-tooth", title: "Fillings", desc: "Treat cavities and restore everyday dental function.", img: "assets/images/check_up.jpg" },
    { icon: "fa-teeth", title: "Preventive Care", desc: "Routine examinations and care for long-term oral health.", img: "assets/images/checkup.jpg" },
    { icon: "fa-heart", title: "Family Dentistry", desc: "Comfortable dental care for patients and families.", img: "assets/images/smiling_child.jpg" }
  ],
  doctors: [
    { img: "assets/images/check_up.jpg", name: "Dr. Joey McElhaney", role: "Dentist", rating: "4.8", experience: "20+ years in Frisco", qualifications: "DDS" }
  ],
  reviews: [
    { name: "Bianca R.", loc: "Frisco", rating: 5, text: "A local practice with a very personal feel. Dr. Joey and the staff were easy to work with.", img: "assets/images/smiling_patient.jpg" },
    { name: "Mark T.", loc: "Frisco", rating: 5, text: "The office handled everything clearly and made the appointment process simple.", img: "assets/images/smiling_patient2.jpg" },
    { name: "Jennifer L.", loc: "Frisco", rating: 5, text: "I like having a full-service dental office close to home.", img: "assets/images/smiling_patient3.jpg" }
  ],
  faqs: [
    { q: "What services do you offer?", a: "We offer dental implants, crowns, veneers, fillings, x-rays, and other full-service dental care." },
    { q: "Do you accept new patients?", a: "Yes. New-patient forms are available online to help make your first visit easier." },
    { q: "What are your hours?", a: "The office is open Monday through Thursday, with hours varying slightly by day." },
    { q: "Where are you located?", a: "We are located at 6136 Frisco Square, Suite 275 in Frisco, Texas." }
  ],
  contactTitle: "Visit Frisco Square",
  contactDesc: "Ready to schedule? Get in touch with our office to plan your next visit.",
  formServices: ["Dental Implants", "Crowns", "Veneers", "Fillings", "Preventive Care", "Family Dentistry"],
  footerDesc: "Full-service, affordable dental care serving Frisco families.",
  footerTagline: "Local care. Healthy smiles.",
  mapsUrl: "https://maps.google.com/?q=6136+Frisco+Square+Ste+275+Frisco+TX+75034",
  address: "6136 Frisco Square, Ste 275, Frisco, TX 75034",
  hours: [
    { day: "Monday", time: "9:00 AM – 4:00 PM" },
    { day: "Tuesday – Thursday", time: "8:00 AM – 4:00 PM" },
    { day: "Friday – Sunday", time: "Closed" }
  ],
  social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-google", url: "https://google.com" }]
},

   legacyranchdental: {
  name1: "Legacy Ranch", name2: "Dental",
  color: "#344E41", colorAccent: "#C89F65", colorMint: "#E8EFE8", colorCream: "#FFFDF8",
  phone: "(972) 335-9313", email: "info@legacyranchdental.com", location: "Frisco, TX", availability: "Mon–Thu, see hours below",
  navLinks: ["Home", "Services", "Our Doctors", "Contact"],
  heroEyebrow: "Thoughtful Dentistry in Frisco",
  heroTitle: "Better decisions.<br><span class='accent'>Healthier smiles.</span>",
  heroDesc: "Legacy Ranch Dental combines comprehensive dentistry with patient education, modern technology, and a focus on helping patients make informed decisions about their care.",
  heroImg: "assets/images/smiling_patient.jpg", heroCtaText: "Schedule a Visit", heroSecondary: "Explore Treatments",
  heroCardLabel: "New Patients", heroCardDay: "Now", heroCardTime: "Welcome",
  stat1Val: "1989", stat1Label: "Dr. Osborne's DDS", stat2Val: "35+", stat2Label: "Years Experience", stat3Val: "PPO", stat3Label: "Insurance Plans",
  aboutEyebrow: "Meet Your Dentist", aboutTitle: "Dr. Jeffrey Osborne,<br>DDS",
  aboutDesc: "Dr. Jeffrey Osborne brings decades of dental and healthcare administration experience to Legacy Ranch Dental, with a strong focus on patient education and informed treatment.",
  aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "DDS", aboutBadgeLabel: "University of Texas",
  aboutPoints: ["General and cosmetic dentistry", "Patient education at every step", "Accepting new patients"],
  services: [
    { icon: "fa-teeth", title: "Preventive Dentistry", desc: "Build healthier habits and protect your smile with routine care.", img: "assets/images/checkup.jpg" },
    { icon: "fa-wand-magic-sparkles", title: "Cosmetic Dentistry", desc: "Whitening, veneers, and other options for a refreshed smile.", img: "assets/images/smiling_patient.jpg" },
    { icon: "fa-tooth", title: "Dental Implants", desc: "Replace missing teeth with stable, functional implant solutions.", img: "assets/images/smiling_patient2.jpg" },
    { icon: "fa-moon", title: "Sleep Apnea", desc: "Dental solutions for patients dealing with sleep-related concerns.", img: "assets/images/checkup4.jpg" },
    { icon: "fa-face-smile", title: "ClearCorrect", desc: "Removable clear aligners for a more discreet orthodontic option.", img: "assets/images/smiling_patient3.jpg" },
    { icon: "fa-tooth", title: "Crowns & Bridges", desc: "Restore damaged or missing teeth with durable restorations.", img: "assets/images/check_up.jpg" }
  ],
  doctors: [
    { img: "assets/images/check_up.jpg", name: "Dr. Jeffrey Osborne", role: "Lead Dentist", rating: "4.8", experience: "35+ years", qualifications: "DDS, MBA" }
  ],
  reviews: [
    { name: "Andrew P.", loc: "Frisco", rating: 5, text: "The office takes time to explain the options instead of making decisions for you. I appreciated that approach.", img: "assets/images/smiling_patient.jpg" },
    { name: "Melissa G.", loc: "Frisco", rating: 5, text: "Friendly staff and a very thorough appointment. Everything was explained clearly.", img: "assets/images/smiling_patient2.jpg" },
    { name: "Thomas W.", loc: "Frisco", rating: 5, text: "A comfortable local practice with a wide range of services.", img: "assets/images/smiling_patient3.jpg" }
  ],
  faqs: [
    { q: "Do you accept dental insurance?", a: "Yes. The practice accepts PPO dental insurance plans and is in network with several major plans." },
    { q: "Do you offer cosmetic dentistry?", a: "Yes. Cosmetic treatments include whitening, veneers, Lumineers, and clear aligners." },
    { q: "Do you offer dental implants?", a: "Yes. Dental implants are among the restorative treatments offered." },
    { q: "What are your office hours?", a: "Monday through Thursday, 8:00 AM to 5:00 PM. Friday is closed." }
  ],
  contactTitle: "Let's Talk About Your Smile",
  contactDesc: "Reach out to Legacy Ranch Dental to discuss your dental needs and treatment options.",
  formServices: ["Preventive Dentistry", "Cosmetic Dentistry", "Dental Implants", "Sleep Apnea", "ClearCorrect", "Crowns & Bridges"],
  footerDesc: "Comprehensive dentistry with a focus on education, comfort, and informed decisions.",
  footerTagline: "Better decisions. Healthier smiles.",
  mapsUrl: "https://maps.google.com/?q=4851+Legacy+Drive+%23201+Frisco+TX+75034",
  address: "4851 Legacy Drive, #201, Frisco, TX 75034",
  hours: [
    { day: "Monday – Thursday", time: "8:00 AM – 5:00 PM" },
    { day: "Friday", time: "Closed" },
    { day: "Saturday – Sunday", time: "Closed" }
  ],
  social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-google", url: "https://google.com" }]
},

   eldoradodentistry: {
  name1: "Eldorado", name2: "Dentistry",
  color: "#3B2F2F", colorAccent: "#C28E5C", colorMint: "#F3E8DD", colorCream: "#FFFCF8",
  phone: "(469) 952-2712", email: "", location: "McKinney, TX", availability: "Call for current hours",
  navLinks: ["Home", "Services", "About", "Contact"],
  heroEyebrow: "Gentle, Expert Dentistry in McKinney",
  heroTitle: "Confidence begins<br><span class='accent'>with your smile.</span>",
  heroDesc: "Eldorado Dentistry provides gentle, expert dental services designed to protect your oral health while making treatment approachable and comfortable.",
  heroImg: "assets/images/smiling_patient.jpg", heroCtaText: "Call to Schedule", heroSecondary: "View Services",
  heroCardLabel: "New Patient Offer", heroCardDay: "$99", heroCardTime: "Exam + X-rays + Cleaning",
  stat1Val: "$99", stat1Label: "New Patient Special", stat2Val: "10%", stat2Label: "Cash Discount", stat3Val: "Free", stat3Label: "Second Opinions",
  aboutEyebrow: "A Gentle Approach", aboutTitle: "Dr. Tony Reyes<br>& Team",
  aboutDesc: "The Eldorado Dentistry team focuses on preserving healthy smiles through gentle, competent care and a broad range of general and restorative treatments.",
  aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "$99", aboutBadgeLabel: "New Patient Special",
  aboutPoints: ["Gentle, comprehensive dental care", "Free second opinions", "Most insurance accepted"],
  services: [
    { icon: "fa-tooth", title: "Dental Implants", desc: "Replace missing teeth with modern implant treatment.", img: "assets/images/smiling_patient2.jpg" },
    { icon: "fa-teeth", title: "Crowns & Bridges", desc: "Restore damaged teeth and complete your smile.", img: "assets/images/checkup4.jpg" },
    { icon: "fa-face-smile", title: "Clear Aligners", desc: "Straighten your smile with SureSmile clear aligners.", img: "assets/images/smiling_patient3.jpg" },
    { icon: "fa-wand-magic-sparkles", title: "Teeth Whitening", desc: "Professional whitening for a brighter smile.", img: "assets/images/smiling_patient.jpg" },
    { icon: "fa-tooth", title: "Root Canals", desc: "Treat infected teeth while preserving natural structure.", img: "assets/images/check_up.jpg" },
    { icon: "fa-heart", title: "Gentle Dentistry", desc: "Comfort-conscious care across a range of procedures.", img: "assets/images/clinic_staff.jpg" }
  ],
  doctors: [
    { img: "assets/images/check_up.jpg", name: "Dr. Tony Reyes", role: "Lead Dentist", rating: "4.7", experience: "General Dentistry", qualifications: "DDS" }
  ],
  reviews: [
    { name: "Daniel R.", loc: "McKinney", rating: 5, text: "The team was friendly and professional, and they explained what was happening throughout the visit.", img: "assets/images/smiling_patient.jpg" },
    { name: "Laura M.", loc: "McKinney", rating: 5, text: "I liked that I could get a second opinion without making the process complicated.", img: "assets/images/smiling_patient2.jpg" },
    { name: "Kevin T.", loc: "McKinney", rating: 5, text: "A straightforward dental office with a good range of services.", img: "assets/images/smiling_patient3.jpg" }
  ],
  faqs: [
    { q: "Do you accept insurance?", a: "Yes. The practice accepts most insurance plans and files claims for patient convenience." },
    { q: "Do you offer second opinions?", a: "Yes. Eldorado Dentistry offers free second opinions." },
    { q: "What is the new patient special?", a: "The practice advertises a $99 new-patient special including cleaning, x-rays, and an exam." },
    { q: "Do you offer clear aligners?", a: "Yes. SureSmile clear aligners are available." }
  ],
  contactTitle: "Take the Next Step",
  contactDesc: "Call our McKinney office to ask questions or schedule your next dental visit.",
  formServices: ["Dental Implants", "Crowns & Bridges", "Clear Aligners", "Teeth Whitening", "Root Canals", "General Dentistry"],
  footerDesc: "Gentle, expert dental care serving McKinney and surrounding communities.",
  footerTagline: "Gentle care. Confident smiles.",
  mapsUrl: "https://maps.google.com/?q=1701+Eldorado+Parkway+Suite+210+McKinney+TX+75069",
  address: "1701 Eldorado Parkway, Suite 210, McKinney, TX 75069",
  hours: [{ day: "Office", time: "Call for current hours" }],
  social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-google", url: "https://google.com" }]
},

   thecolonyfamilydental: {
  name1: "The Colony Family", name2: "Dental",
  color: "#234E52", colorAccent: "#D49A6A", colorMint: "#E5F1F0", colorCream: "#FFFFFF",
  phone: "469-656-7265", email: "", location: "The Colony, TX", availability: "Mon–Thu, see hours below",
  navLinks: ["Home", "Services", "Our Dentists", "Contact"],
  heroEyebrow: "Serving The Colony Since 1986",
  heroTitle: "Generations of care.<br><span class='accent'>A lifetime of smiles.</span>",
  heroDesc: "A long-standing family dental practice providing general, cosmetic, restorative, emergency, pediatric, periodontal, and surgical care.",
  heroImg: "assets/images/smiling_child.jpg", heroCtaText: "Book Your Visit", heroSecondary: "Explore Services",
  heroCardLabel: "Serving Families", heroCardDay: "Since", heroCardTime: "1986",
  stat1Val: "1986", stat1Label: "Founded", stat2Val: "40+", stat2Label: "Years Experience", stat3Val: "3+", stat3Label: "Patients Welcome",
  aboutEyebrow: "Meet Our Dentists", aboutTitle: "Dr. Rossen<br>& Dr. Al-Rawi",
  aboutDesc: "Dr. Rossen and Dr. Al-Rawi lead a multi-generational dental practice focused on personalized care, modern technology, and long-term patient relationships.",
  aboutImg: "assets/images/clinic_staff.jpg", aboutBadgeVal: "40+", aboutBadgeLabel: "Years Dentistry",
  aboutPoints: ["Serving The Colony since 1986", "Care for children and adults", "General, cosmetic, restorative & emergency care"],
  services: [
    { icon: "fa-teeth", title: "General Dentistry", desc: "Routine exams, cleanings, fillings, and preventive care.", img: "assets/images/checkup.jpg" },
    { icon: "fa-wand-magic-sparkles", title: "Smile Makeovers", desc: "Cosmetic treatments designed around your smile goals.", img: "assets/images/smiling_patient.jpg" },
    { icon: "fa-tooth", title: "Dental Implants", desc: "Modern tooth replacement for missing teeth.", img: "assets/images/smiling_patient2.jpg" },
    { icon: "fa-tooth", title: "CEREC Crowns", desc: "Advanced crown treatment for restoring damaged teeth.", img: "assets/images/checkup4.jpg" },
    { icon: "fa-child-reaching", title: "Family Dentistry", desc: "Welcoming care for children, teens, and adults.", img: "assets/images/smiling_child.jpg" },
    { icon: "fa-kit-medical", title: "Emergency Dentistry", desc: "Same-day care for urgent dental problems when available.", img: "assets/images/check_up.jpg" }
  ],
  doctors: [
    { img: "assets/images/check_up.jpg", name: "Dr. Rossen", role: "Dentist", rating: "4.8", experience: "40+ years", qualifications: "DDS" },
    { img: "assets/images/clinic_staff.jpg", name: "Dr. Al-Rawi", role: "Dentist", rating: "4.8", experience: "General & Pediatric Care", qualifications: "DDS" }
  ],
  reviews: [
    { name: "Wendy K.", loc: "The Colony", rating: 5, text: "I always leave feeling like my concerns were heard and that I was given positive, practical options.", img: "assets/images/smiling_patient.jpg" },
    { name: "Jim W.", loc: "The Colony", rating: 5, text: "The dentists and dental team are efficient, kind, and genuinely caring.", img: "assets/images/smiling_patient2.jpg" },
    { name: "John", loc: "The Colony", rating: 5, text: "The team made the dental experience feel comfortable and straightforward.", img: "assets/images/smiling_patient3.jpg" }
  ],
  faqs: [
    { q: "Do you treat children?", a: "Yes. The practice welcomes patients ages 3 and up and provides family and pediatric dental care." },
    { q: "Do you offer emergency dentistry?", a: "Yes. Same-day appointments are available for certain dental emergencies." },
    { q: "How long have you served The Colony?", a: "The practice has served patients in The Colony since 1986." },
    { q: "What services do you provide?", a: "Services include general, cosmetic, restorative, emergency, pediatric, periodontal, orthodontic, and oral surgery care." }
  ],
  contactTitle: "Care for Every Generation",
  contactDesc: "Whether it's time for a routine cleaning or you need urgent care, our team is here to help.",
  formServices: ["General Dentistry", "Smile Makeovers", "Dental Implants", "CEREC Crowns", "Family Dentistry", "Emergency Dentistry"],
  footerDesc: "A long-standing family dental practice serving The Colony and surrounding communities since 1986.",
  footerTagline: "Generations of care. Lasting smiles.",
  mapsUrl: "https://maps.google.com/?q=5204+S+Colony+Blvd+%23150+The+Colony+TX+75056",
  address: "5204 S Colony Blvd, #150, The Colony, TX 75056",
  hours: [
    { day: "Monday", time: "8:00 AM – 5:00 PM" },
    { day: "Tuesday", time: "8:00 AM – 5:00 PM" },
    { day: "Wednesday", time: "8:00 AM – 5:00 PM" },
    { day: "Thursday", time: "8:00 AM – 2:00 PM" },
    { day: "Friday – Sunday", time: "Closed" }
   ],
    social: [{ icon: "fa-facebook-f", url: "https://facebook.com" }, { icon: "fa-google", url: "https://google.com" }]
    }
};
