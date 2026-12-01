// ============================================================
// BODY LAB — Centralized Site Content
// Edit all text, images, links, and data here.
// ============================================================

export type Language = "en" | "ka";

export const siteConfig = {
  name: "Body Lab",
  tagline: {
    en: "Aesthetic Clinic",
    ka: "ესთეტიკური კლინიკა",
  },
  phone: "+995 555 24 77 42",
  phoneHref: "tel:+995555247742",
  address: {
    short: {
      en: "Vaja Pshavela Ave",
      ka: "ვაჟა-ფშაველა გამზ.",
    },
    full: {
      en: "Vaja Pshavela Ave, Tavkhelidze St. #1, Tbilisi, Georgia",
      ka: "ვაჟა-ფშაველა გამზ., თავხელიძის ქ. #1, თბილისი, საქართველო",
    },
  },
  hours: {
    en: [
      { day: "Monday", time: "Closed" },
      { day: "Tuesday – Sunday", time: "10:00 – 20:00" },
    ],
    ka: [
      { day: "ორშაბათი", time: "დახურულია" },
      { day: "სამშაბათი – კვირა", time: "10:00 – 20:00" },
    ],
  },
  social: {
    instagram: "https://www.instagram.com/body_lab_georgia",
    facebook: "https://www.facebook.com/BodyLabGeorgia",
    tiktok: "https://tiktok.com/@bodylab.ge",
  },
  mapEmbedUrl:
    "https://www.google.com/maps?q=41.722849,44.732711&z=16&output=embed",
  mapSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=41.722849,44.732711",
};

export const nav = {
  links: {
    en: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Gallery", href: "#gallery" },
      { label: "Contact", href: "#contact" },
    ],
    ka: [
      { label: "ჩვენ შესახებ", href: "#about" },
      { label: "სერვისები", href: "#services" },
      { label: "გალერეა", href: "#gallery" },
      { label: "კონტაქტი", href: "#contact" },
    ],
  },
  cta: {
    en: "Book Consultation",
    ka: "ჩაწერა კონსულტაციაზე",
  },
};

export const hero = {
  badge: {
    en: "Aesthetic Clinic · Tbilisi",
    ka: "ესთეტიკური კლინიკა · თბილისი",
  },
  headline: {
    en: "Aesthetic Clinic\nin Tbilisi",
    ka: "ესთეტიკური კლინიკა\nთბილისში",
  },
  subtext: {
    en: "Body Lab offers botox, lip fillers, laser hair removal, facial aesthetics, and body contouring in a calm clinical setting trusted across Tbilisi.",
    ka: "Body Lab — ესთეტიკური კლინიკა თბილისში: ბოტოქსი, ტუჩების ფილერი, ლაზერული ეპილაცია და სხეულის კონტურირება პროფესიონალურ გარემოში.",
  },
  cta: {
    primary: {
      en: "Book Consultation",
      ka: "კონსულტაციაზე ჩაწერა",
    },
    secondary: {
      en: "View Services",
      ka: "სერვისები",
    },
  },
  image: "/Hero.png",
  imageAlt: {
    en: "Body Lab aesthetic clinic Tbilisi — facial aesthetics and injectable treatments",
    ka: "Body Lab ესთეტიკური კლინიკა თბილისი — სახის ესთეტიკა და ინექციური პროცედურები",
  },
};

export const about = {
  sectionLabel: {
    en: "Our Philosophy",
    ka: "ჩვენი ფილოსოფია",
  },
  headline: {
    en: "Refined Aesthetics,\nReal Results",
    ka: "დახვეწილი ესთეტიკა,\nრეალური შედეგები",
  },
  body: {
    en: "As an aesthetic clinic in Tbilisi, Body Lab focuses on injectable cosmetology, facial aesthetics, and body contouring designed around your goals — never generic, always intentional.",
    ka: "Body Lab არის ესთეტიკური კლინიკა თბილისში, სადაც ინექციური კოსმეტოლოგია, სახის ესთეტიკა და სხეულის კონტურირება ინდივიდუალურად იგეგმება — ბუნებრივი და ზუსტი შედეგისთვის.",
  },
  stats: [
    { value: "500+", label: { en: "Happy Clients", ka: "კმაყოფილი კლიენტი" } },
    { value: "5+", label: { en: "Years Experience", ka: "წლის გამოცდილება" } },
    { value: "200+", label: { en: "Treatments", ka: "პროცედურა" } },
  ],
};

export const services = {
  sectionLabel: {
    en: "Our Treatments",
    ka: "ჩვენი პროცედურები",
  },
  headline: {
    en: "Aesthetic Treatments in Tbilisi",
    ka: "ესთეტიკური პროცედურები თბილისში",
  },
  items: [
    {
      id: "lip-fillers",
      slug: "injectable-cosmetology",
      title: { en: "Injectable Cosmetology", ka: "ინექციური კოსმეტოლოგია" },
      subtitle: {
        en: "Facial contouring and rejuvenation using advanced injectable cosmetology techniques in Georgia",
        ka: "სახის კონტურების კორექცია და გაახალგაზრდავება უსაფრთხო ინექციური კოსმეტოლოგიით",
      },
      seoTitle: {
        en: "Body Lab | Injectable Cosmetology in Tbilisi",
        ka: "Body Lab | ინექციური კოსმეტოლოგია თბილისი",
      },
      seoDescription: {
        en: "Injectable cosmetology in Tbilisi at Body Lab — medical-grade facial contouring and rejuvenation tailored to your features.",
        ka: "ინექციური კოსმეტოლოგია თბილისში Body Lab-ში — სახის კონტურირება და გაახალგაზრდავება ინდივიდუალური მიდგომით.",
      },
      body: {
        en: "Our injectable cosmetology treatments in Tbilisi restore volume, refine facial contours, and support a naturally refreshed look with medical-grade products and precise technique.",
        ka: "ინექციური კოსმეტოლოგიის პროცედურები თბილისში ეხმარება სახის კონტურების დახვეწას და ბუნებრივი სიახლის შენარჩუნებას უსაფრთხო, სამედიცინო მიდგომით.",
      },
      image: "/Injection.jpg",
      imageAlt: {
        en: "Injectable cosmetology treatment at Body Lab aesthetic clinic Tbilisi",
        ka: "ინექციური კოსმეტოლოგია Body Lab ესთეტიკურ კლინიკაში თბილისი",
      },
    },
    {
      id: "skin-treatments",
      slug: "lip-fillers",
      title: { en: "Lip Fillers", ka: "ტუჩის ფილერები" },
      subtitle: {
        en: "Lip fillers in Tbilisi to enhance shape and volume while keeping your natural expression",
        ka: "ტუჩების ფილერი თბილისი — ფორმისა და მოცულობის კორექცია ბუნებრივი შედეგით",
      },
      seoTitle: {
        en: "Body Lab | Lip Fillers in Tbilisi",
        ka: "Body Lab | ტუჩების ფილერი თბილისი",
      },
      seoDescription: {
        en: "Book lip fillers in Tbilisi at Body Lab. Subtle shape and volume enhancement tailored to your unique features.",
        ka: "ტუჩების ფილერი თბილისში Body Lab-ში — ფორმისა და მოცულობის დახვეწა თქვენი ნაკვთების შესაბამისად.",
      },
      body: {
        en: "Lip fillers at our aesthetic clinic in Tbilisi are planned around balance and proportion — enhancing shape and volume without overfilling.",
        ka: "ტუჩების ფილერი ჩვენს ესთეტიკურ კლინიკაში თბილისში იგეგმება პროპორციებისა და ბუნებრივი შედეგის გათვალისწინებით.",
      },
      image: "/Lipp.jpg",
      imageAlt: {
        en: "Lip fillers treatment in Tbilisi at Body Lab",
        ka: "ტუჩების ფილერი თბილისი Body Lab კლინიკაში",
      },
    },
    {
      id: "laser",
      slug: "laser-hair-removal",
      title: { en: "Laser Procedures", ka: "დიოდური ეპილაცია" },
      subtitle: {
        en: "Laser hair removal in Tbilisi with advanced diode technology for smooth, lasting results",
        ka: "ლაზერული ეპილაცია თბილისი — გლუვი კანი უახლესი დიოდური ტექნოლოგიით",
      },
      seoTitle: {
        en: "Body Lab | Laser Hair Removal in Tbilisi",
        ka: "Body Lab | ლაზერული ეპილაცია თბილისი",
      },
      seoDescription: {
        en: "Laser hair removal in Tbilisi at Body Lab. Advanced diode laser procedures for smooth skin with long-lasting results.",
        ka: "ლაზერული ეპილაცია თბილისში Body Lab-ში — დიოდური ლაზერი გლუვი და ხანგრძლივი შედეგისთვის.",
      },
      body: {
        en: "Our laser hair removal treatments in Tbilisi use modern diode technology for efficient, comfortable sessions and smoother skin over time.",
        ka: "ლაზერული ეპილაცია თბილისში ტარდება თანამედროვე დიოდური აპარატურით — სწრაფი, კომფორტული და ეფექტური პროცედურები.",
      },
      image: "/laser.jpg",
      imageAlt: {
        en: "Laser hair removal Tbilisi at Body Lab aesthetic clinic",
        ka: "ლაზერული ეპილაცია თბილისი Body Lab ესთეტიკურ კლინიკაში",
      },
    },
    {
      id: "body-contouring",
      slug: "body-contouring",
      title: { en: "Body Contouring", ka: "სხეულის კორექცია" },
      subtitle: {
        en: "Body contouring in Tbilisi with anti-cellulite massage and pressotherapy",
        ka: "სხეულის კონტურირება თბილისში — ანტიცელულიტური მასაჟი და პრესოთერაპია",
      },
      seoTitle: {
        en: "Body Lab | Body Contouring in Tbilisi",
        ka: "Body Lab | სხეულის კონტურირება თბილისი",
      },
      seoDescription: {
        en: "Body contouring in Tbilisi at Body Lab — sculpting treatments including anti-cellulite massage and pressotherapy.",
        ka: "სხეულის კონტურირება თბილისში Body Lab-ში — ანტიცელულიტური მასაჟები და პრესოთერაპია ფორმებისთვის.",
      },
      body: {
        en: "Body contouring at Body Lab in Tbilisi combines targeted massage and pressotherapy to support smoother texture and more defined body lines.",
        ka: "სხეულის კონტურირება Body Lab-ში თბილისში ეხმარება სხეულის ფორმების დახვეწას ანტიცელულიტური მასაჟითა და პრესოთერაპიით.",
      },
      image: "/Massg.jpg",
      imageAlt: {
        en: "Body contouring treatment in Tbilisi at Body Lab",
        ka: "სხეულის კონტურირება თბილისი Body Lab კლინიკაში",
      },
    },
    {
      id: "facial-aesthetics",
      slug: "botox",
      title: { en: "Facial Aesthetics", ka: "სახის ესთეტიკა" },
      subtitle: {
        en: "Botox in Tbilisi plus anti-aging and facial sculpting for a naturally refreshed look",
        ka: "ბოტოქსი თბილისი — ანტი-დაბერება და სახის კონტურირება ბუნებრივი სიახლისთვის",
      },
      seoTitle: {
        en: "Body Lab | Botox & Facial Aesthetics in Tbilisi",
        ka: "Body Lab | ბოტოქსი და სახის ესთეტიკა თბილისი",
      },
      seoDescription: {
        en: "Botox and facial aesthetics in Tbilisi at Body Lab. Soften lines and refresh your look with precise, natural-looking results.",
        ka: "ბოტოქსი და სახის ესთეტიკა თბილისში Body Lab-ში — ნაოჭების შემსუბუქება და ბუნებრივი გაახალგაზრდავება.",
      },
      body: {
        en: "Facial aesthetics at our Tbilisi clinic include botox and complementary treatments planned to soften expression lines while preserving natural movement.",
        ka: "სახის ესთეტიკა ჩვენს კლინიკაში თბილისში მოიცავს ბოტოქსს და დამატებით პროცედურებს ნაოჭების შესამსუბუქებლად ბუნებრივი მიმიკის შენარჩუნებით.",
      },
      image: "/Faceaesth.jpg",
      imageAlt: {
        en: "Botox and facial aesthetics in Tbilisi at Body Lab",
        ka: "ბოტოქსი და სახის ესთეტიკა თბილისი Body Lab-ში",
      },
    },
    {
      id: "iv-therapy",
      slug: "body-therapy",
      title: { en: "Body Therapy & Relax Massage", ka: "სხეულის სარელაქსაციო თერაპია" },
      subtitle: {
        en: "Relaxing body therapy in Tbilisi designed to restore tone and help you fully unwind",
        ka: "სხეულის სარელაქსაციო თერაპია თბილისში ტონუსის აღსადგენად და განტვირთვისთვის",
      },
      seoTitle: {
        en: "Body Lab | Body Therapy & Relax Massage in Tbilisi",
        ka: "Body Lab | სხეულის სარელაქსაციო თერაპია თბილისი",
      },
      seoDescription: {
        en: "Body therapy and relax massage in Tbilisi at Body Lab — restore tone and unwind in a calm clinical setting.",
        ka: "სხეულის სარელაქსაციო თერაპია თბილისში Body Lab-ში — ტონუსის აღდგენა და სრული განტვირთვა მშვიდ გარემოში.",
      },
      body: {
        en: "Our body therapy sessions in Tbilisi focus on relaxation and recovery, helping restore comfort and tone after everyday stress.",
        ka: "სხეულის თერაპია თბილისში Body Lab-ში ორიენტირებულია რელაქსაციასა და აღდგენაზე — კომფორტისა და ტონუსის დასაბრუნებლად.",
      },
      image: "/relax.jpg",
      imageAlt: {
        en: "Relax massage and body therapy at Body Lab Tbilisi",
        ka: "სარელაქსაციო მასაჟი და სხეულის თერაპია Body Lab თბილისი",
      },
    },
  ],
};

export const founder = {
  sectionLabel: {
    en: "Meet the Doctor",
    ka: "ექიმი",
  },
  name: "Dr. Tea Totosashvili",
  title: {
    en: "Founder & Lead Aesthetic Physician",
    ka: "დამფუძნებელი და მთავარი ესთეტიკური ექიმი",
  },
  credentials: {
    en: "MD · Certified Aesthetic Medicine Specialist",
    ka: "MD · სერტიფიცირებული ესთეტიკური მედიცინის სპეციალისტი",
  },
  bio: {
    en: "With over 7 years in aesthetic medicine, Dr. Tea Totosashvili leads Body Lab’s aesthetic clinic in Tbilisi — offering botox, lip fillers, laser hair removal, and body contouring with direct physician care.",
    ka: "7 წელზე მეტი გამოცდილებით, ექიმი თეა თოთოსაშვილი ხელმძღვანელობს Body Lab ესთეტიკურ კლინიკას თბილისში — ბოტოქსი, ტუჩების ფილერი, ლაზერული ეპილაცია და სხეულის კონტურირება პირდაპირი ექიმის ზედამხედველობით.",
  },
  image: "/CEO.png",
  imageAlt: {
    en: "Dr. Tea Totosashvili, founder of Body Lab aesthetic clinic in Tbilisi",
    ka: "ექიმი თეა თოთოსაშვილი — Body Lab ესთეტიკური კლინიკის დამფუძნებელი თბილისში",
  },
  quote: {
    en: "My goal isn’t to change you, but to reveal the most refined version of your natural beauty.",
    ka: "ჩემი მიზანია არა თქვენი შეცვლა, არამედ თქვენი ბუნებრივი სილამაზის საუკეთესო ვერსიის წარმოჩენა.",
  },
};

export const gallery = {
  sectionLabel: {
    en: "Our Space",
    ka: "ჩვენი სივრცე",
  },
  headline: {
    en: "The Body Lab\nExperience",
    ka: "Body Lab\nგამოცდილება",
  },
  socialInstagram: "https://www.instagram.com/body_lab_georgia",

  images: [
    {
      id: 1,
      src: "/22.png",
      alt: {
        en: "Body Lab aesthetic clinic reception in Tbilisi",
        ka: "Body Lab ესთეტიკური კლინიკის მიმღები თბილისში",
      },
    },
    {
      id: 2,
      src: "/22.png",
      alt: {
        en: "Treatment room for facial aesthetics in Tbilisi",
        ka: "სახის ესთეტიკის პროცედურათა ოთახი თბილისში",
      },
    },
    {
      id: 3,
      src: "/22.png",
      alt: {
        en: "Aesthetic treatment at Body Lab Tbilisi",
        ka: "ესთეტიკური პროცედურა Body Lab თბილისი",
      },
    },
    {
      id: 4,
      src: "/22.png",
      alt: {
        en: "Calm clinic atmosphere at Body Lab Tbilisi",
        ka: "მშვიდი კლინიკის ატმოსფერო Body Lab თბილისი",
      },
    },
    {
      id: 5,
      src: "/22.png",
      alt: {
        en: "Premium aesthetic products used in Tbilisi clinic",
        ka: "პრემიუმ ესთეტიკური პროდუქცია თბილისის კლინიკაში",
      },
    },
    {
      id: 6,
      src: "/22.png",
      alt: {
        en: "Client consultation for botox and lip fillers in Tbilisi",
        ka: "კლიენტის კონსულტაცია ბოტოქსსა და ტუჩების ფილერზე თბილისში",
      },
    },
  ],
};

export const contact = {
  sectionLabel: {
    en: "Get in Touch",
    ka: "კონტაქტი",
  },
  headline: {
    en: "Book Your\nConsultation",
    ka: "ჩაეწერეთ\nკონსულტაციაზე",
  },
  subtext: {
    en: "Take the first step toward botox, lip fillers, laser hair removal, or body contouring in Tbilisi. We'll respond within a few hours.",
    ka: "გადადგით პირველი ნაბიჯი ბოტოქსის, ტუჩების ფილერის, ლაზერული ეპილაციის ან სხეულის კონტურირებისკენ თბილისში. გიპასუხებთ რამდენიმე საათში.",
  },
  form: {
    name: { en: "Full Name", ka: "სახელი და გვარი" },
    phone: { en: "Phone Number", ka: "ტელეფონის ნომერი" },
    service: { en: "Interested In", ka: "მაინტერესებს" },
    serviceOther: { en: "Other", ka: "სხვა" },
    message: { en: "Message (optional)", ka: "შეტყობინება (სურვილისამებრ)" },
    submit: { en: "Send Request", ka: "გაგზავნა" },
  },
};

export const footer = {
  tagline: {
    en: "Aesthetic Clinic · Tbilisi, Georgia",
    ka: "ესთეტიკური კლინიკა · თბილისი, საქართველო",
  },
  copyright: {
    en: "© 2024 Body Lab. All rights reserved.",
    ka: "© 2024 Body Lab. ყველა უფლება დაცულია.",
  },
};

export function getServiceBySlug(slug: string) {
  return services.items.find((item) => item.slug === slug);
}
