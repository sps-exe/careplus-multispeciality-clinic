export const clinicData = {
  phone: "+91 98765 43210",
  phoneRaw: "+919876543210",
  email: "contact@careplusclinic.in",
  address: "Swaroop Nagar, Kanpur, Uttar Pradesh",
  hours: "Monday–Saturday, 9:00 AM – 8:00 PM",
  images: {
    hero: "photo-1576091160550-2173dba999ef",
    consultation: "photo-1631217868264-e5b90bb7e133",
    bedside: "photo-1581056771107-24ca5f033842",
    team: "photo-1579684385127-1ef15d508118",
    room: "photo-1629909613654-28e377c37b09"
  },
  stats: [
    { value: "10+ Years", label: "Experience" },
    { value: "15,000+", label: "Patients Treated" },
    { value: "4.9", label: "Star Rating" },
    { value: "25+", label: "Medical Services" }
  ],
  whyChooseUs: [
    "Experienced doctors",
    "Modern facilities",
    "Affordable healthcare",
    "Same-day appointments",
    "Patient-focused care"
  ],
  services: [
    {
      title: "General Consultation",
      description: "Comprehensive diagnosis and treatment for common health issues.",
      image: "photo-1576091160550-2173dba999ef"
    },
    {
      title: "Diabetes Care",
      description: "Personalized diabetes management and monitoring.",
      image: "photo-1581056771107-24ca5f033842"
    },
    {
      title: "Preventive Health Checkups",
      description: "Routine health examinations and early disease detection.",
      image: "photo-1629909613654-28e377c37b09"
    },
    {
      title: "Cardiology Consultation",
      description: "Specialist heart care and preventive treatment.",
      image: "photo-1618939304347-e91b1f33d2ab"
    },
    {
      title: "Vaccination Services",
      description: "Immunization for children and adults.",
      image: "photo-1605289982774-9a6fef564df8"
    }
  ],
  testimonials: [
    {
      quote: "The doctors are very experienced and friendly. Highly recommended.",
      name: "Rahul Sharma"
    },
    {
      quote: "Clean clinic and excellent staff support.",
      name: "Priya Verma"
    },
    {
      quote: "Very professional consultation and quick appointment process.",
      name: "Amit Singh"
    },
    {
      quote: "Affordable healthcare and excellent treatment.",
      name: "Neha Gupta"
    }
  ],
  faq: [
    {
      question: "Do you accept walk-in patients?",
      answer: "Yes, both appointments and walk-ins are accepted."
    },
    {
      question: "Can I book online?",
      answer: "Yes, appointments can be requested online."
    },
    {
      question: "What are the consultation charges?",
      answer: "Starting from ₹500."
    },
    {
      question: "Do you offer emergency services?",
      answer: "Emergency consultation is available during clinic hours."
    }
  ]
} as const;
