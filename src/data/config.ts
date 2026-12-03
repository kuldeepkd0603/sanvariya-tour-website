export interface VehicleItem {
  id: string;
  name: string;
  shortName: string;
  type: string;
  categoryGroup: 'sedan-muv' | 'suv-group';
  capacity: string;
  luggage: string;
  ac: boolean;
  fuel: string;
  suitableFor: string;
  description: string;
  image: string;
  fallbackImage: string;
  hasVerifiedPhoto: boolean;
  badge: string;
  dimensionsMeters: { width: number; height: number; length: number };
  bayLabel: string;
}

export const config = {
  business: {
    name: 'Sanvariya Tour & Travels',
    shortName: 'Sanvariya Travels',
    tagline: 'Your Journey, Our Responsibility',
    devotionalLine: '॥ जय श्री महाकाल ॥',
    windshieldInscription: 'सांवरिया सेठ की कृपा',
    heroHeadline: 'Every Journey, A Story Worth Remembering.',
    heroSubheading: 'Comfortable rides. Memorable destinations. Journeys made simple.',
    serviceAreas: 'Ujjain | Indore | Dewas | All India Tours',
    location: 'Ujjain, Madhya Pradesh',
    baseCity: 'Dewas, Madhya Pradesh',
    phone: '+91 9302877673',
    phoneName: 'Sandeep Verma',
    secondaryPhone: '+91 9993285900',
    secondaryPhoneName: 'Kuldeep Verma',
    whatsapp: '919302877673',
    email: 'info@sanvariyatravels.in',
    hours: '24×7 Available',
    googleMapsUrl: 'https://maps.google.com/?q=Ujjain,+Madhya+Pradesh',
  },

  navLinks: [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Our Fleet', href: '#vehicles' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Contact', href: '#contact' },
  ],

  vehicles: [
    {
      id: 'v1',
      name: 'Maruti Suzuki Dzire',
      shortName: 'Dzire',
      type: 'Sedan',
      categoryGroup: 'sedan-muv',
      capacity: '4 Passengers',
      luggage: '2 Medium Bags',
      ac: true,
      fuel: 'Petrol / CNG',
      suitableFor: 'Local Darshan, Airport Transfer, Outstation',
      description:
        'Clean, air-conditioned white sedan ideal for couples, small families, Mahakal Darshan, and Indore Airport pickups.',
      image: '/images/sedan.webp',
      fallbackImage: '/images/sedan.png',
      hasVerifiedPhoto: true,
      badge: 'Most Popular',
      dimensionsMeters: { width: 1.73, height: 1.51, length: 3.99 },
      bayLabel: 'Bay 01 · Sedan',
    },
    {
      id: 'v2',
      name: 'Maruti Suzuki Eeco',
      shortName: 'Eeco',
      type: 'MUV',
      categoryGroup: 'sedan-muv',
      capacity: '6 Passengers',
      luggage: '3 Medium Bags',
      ac: true,
      fuel: 'Petrol / CNG',
      suitableFor: 'Family Trips, Group Darshan, Local Tours',
      description:
        'Practical 6-passenger AC carrier well-suited for local Ujjain darshan, Dewas trips, and budget family travel.',
      image: '/images/mpv1.webp',
      fallbackImage: '/images/mpv1.png',
      hasVerifiedPhoto: true,
      badge: 'Budget Friendly',
      dimensionsMeters: { width: 1.47, height: 1.82, length: 3.67 },
      bayLabel: 'Bay 02 · MUV',
    },
    {
      id: 'v3',
      name: 'Maruti Suzuki Ertiga',
      shortName: 'Ertiga',
      type: 'Premium MPV',
      categoryGroup: 'sedan-muv',
      capacity: '6 Passengers',
      luggage: '3 Large Bags',
      ac: true,
      fuel: 'Petrol / CNG',
      suitableFor: 'Family Outstation, Premium Local Tours',
      description:
        'Comfortable 3-row family MPV offering smooth highway suspension for Omkareshwar and outstation tours.',
      image: '/images/mpv.webp',
      fallbackImage: '/images/mpv.png',
      hasVerifiedPhoto: true,
      badge: 'Family Favourite',
      dimensionsMeters: { width: 1.73, height: 1.69, length: 4.39 },
      bayLabel: 'Bay 03 · MPV',
    },
    {
      id: 'v4',
      name: 'Toyota Innova',
      shortName: 'Innova',
      type: 'Executive MUV / SUV',
      categoryGroup: 'suv-group',
      capacity: '6-7 Passengers',
      luggage: '4 Large Bags',
      ac: true,
      fuel: 'Diesel',
      suitableFor: 'Premium Outstation, Corporate, VIP Travel',
      description:
        'Spacious highway cruiser preferred for long-distance pilgrimage circuits, executive guests, and corporate travel.',
      image: '/images/suv.webp',
      fallbackImage: '/images/suv.png',
      hasVerifiedPhoto: true,
      badge: 'Executive',
      dimensionsMeters: { width: 1.83, height: 1.79, length: 4.73 },
      bayLabel: 'Bay 04 · Executive',
    },
    {
      id: 'v5',
      name: 'Force Urbania',
      shortName: 'Urbania',
      type: 'Luxury Traveller',
      categoryGroup: 'suv-group',
      capacity: '13-17 Passengers',
      luggage: 'Large Boot Space',
      ac: true,
      fuel: 'Diesel',
      suitableFor: 'Group Tours, Wedding, Corporate Events',
      description:
        'High-roof group coach with wide cabin aisle and panoramic windows for extended family yatras and group events.',
      image: '/images/traveller.webp',
      fallbackImage: '/images/traveller.png',
      hasVerifiedPhoto: true,
      badge: 'Group Comfort',
      dimensionsMeters: { width: 2.09, height: 2.55, length: 5.44 },
      bayLabel: 'Bay 05 · Urbania',
    },
    {
      id: 'v6',
      name: 'Force Traveller',
      shortName: 'Traveller',
      type: 'Group Traveller',
      categoryGroup: 'suv-group',
      capacity: '17-26 Passengers',
      luggage: 'Overhead & Rear Storage',
      ac: true,
      fuel: 'Diesel',
      suitableFor: 'Large Groups, Pilgrimages, Outstation Yatras',
      description:
        'Full-size Force Traveller coach for large pilgrimage groups, weddings, and multi-day outstation tours. (3D scan & vehicle reference photo capture pending.)',
      image: '/images/GroupTravel.webp',
      fallbackImage: '/images/GroupTravel.png',
      hasVerifiedPhoto: false,
      badge: 'Large Group',
      dimensionsMeters: { width: 1.98, height: 2.67, length: 6.2 },
      bayLabel: 'Bay 06 · Traveller',
    },
  ] as VehicleItem[],

  services: [
    {
      id: 1,
      name: 'Mahakal Darshan Taxi',
      category: 'Pilgrimage',
      description:
        'Safe and timely taxi service for Mahakaleshwar Jyotirlinga darshan in Ujjain. Early morning Bhasma Aarti pickup available from 2:30 AM.',
      image: '/images/mahakaldarshan.webp',
      fallbackImage: '/images/mahakaldarshan.png',
    },
    {
      id: 2,
      name: 'Ujjain Local Sightseeing',
      category: 'Local Taxi',
      description:
        'Complete Ujjain darshan cab covering Mahakal, Kal Bhairav, Harsiddhi Mata, Ram Ghat, Sandipani Ashram and more.',
      image: '/images/ujjaindarshan.webp',
      fallbackImage: '/images/ujjaindarshan.png',
    },
    {
      id: 3,
      name: 'Airport Pickup & Drop',
      category: 'Transfers',
      description:
        'Reliable Indore airport transfer cab. Flight tracking available with punctual doorstep pickup and drop.',
      image: '/images/airport.webp',
      fallbackImage: '/images/airport.png',
    },
    {
      id: 4,
      name: 'Outstation Taxi',
      category: 'One-Way & Round Trip',
      description:
        'Comfortable outstation cab service from Ujjain, Indore and Dewas across Madhya Pradesh and all-India routes.',
      image: '/images/OutstationTaxi.webp',
      fallbackImage: '/images/OutstationTaxi.png',
    },
    {
      id: 5,
      name: 'Religious Pilgrimage Tours',
      category: 'Yatra Packages',
      description:
        'Complete pilgrimage taxi packages covering Ujjain, Omkareshwar, Baglamukhi, Somnath, Khatu Shyam and more.',
      image: '/images/ReligiousPilgrimage.webp',
      fallbackImage: '/images/ReligiousPilgrimage.png',
    },
    {
      id: 6,
      name: 'Corporate Travel',
      category: 'Business',
      description:
        'Professional corporate cab service in Ujjain and Indore with GST invoices, experienced drivers and well-kept vehicles.',
      image: '/images/CorporateTravel.webp',
      fallbackImage: '/images/CorporateTravel.png',
    },
    {
      id: 7,
      name: 'Wedding Transportation',
      category: 'Events',
      description:
        'Decorated vehicles for baraat, wedding guests and family transfers across Ujjain, Dewas and Indore.',
      image: '/images/WeddingTransportation.webp',
      fallbackImage: '/images/WeddingTransportation.png',
    },
    {
      id: 8,
      name: 'Group Travel',
      category: 'Group Coaches',
      description:
        'Force Urbania and Force Traveller / group coaches available for pilgrimages, family tours, picnics and events.',
      image: '/images/GroupTravel.webp',
      fallbackImage: '/images/GroupTravel.png',
    },
  ],

  packages: [
    {
      id: 'p1',
      name: 'Ujjain Mahakal Darshan',
      subtitle: 'महाकाल दर्शन',
      duration: '6–8 Hours',
      type: 'Local',
      image: '/images/mahakal.webp',
      fallbackImage: '/images/mahakal.jpg',
      highlights: ['Mahakaleshwar Temple', 'Kal Bhairav Mandir', 'Harsiddhi Mata', 'Ram Ghat', 'Mangalnath'],
      vehicles: ['Dzire', 'Eeco', 'Ertiga', 'Innova'],
      inclusions: ['Pickup & Drop', 'Driver Charges', 'Fuel', 'Toll Taxes'],
      exclusions: ['Temple Entry Fees', 'Puja Charges', 'Personal Expenses'],
      description:
        'Complete Ujjain darshan covering all major temples and ghats. Bhasma Aarti pickup available at 3:00 AM.',
    },
    {
      id: 'p2',
      name: 'Ujjain to Omkareshwar',
      subtitle: 'ओंकारेश्वर दर्शन',
      duration: 'Full Day',
      type: 'Outstation',
      image: '/images/omkareshwar.webp',
      fallbackImage: '/images/omkareshwar.jpg',
      highlights: ['Omkareshwar Jyotirlinga', 'Mammleshwar Temple', 'Narmada River', 'Parikrama'],
      vehicles: ['Dzire', 'Ertiga', 'Innova', 'Urbania'],
      inclusions: ['Pickup & Drop', 'Driver Charges', 'Fuel', 'Toll & Parking'],
      exclusions: ['Boat Charges', 'Temple Entry', 'Meals', 'Personal Expenses'],
      description:
        'Sacred journey from Ujjain to Omkareshwar, one of the 12 Jyotirlingas on the holy Narmada river.',
    },
    {
      id: 'p3',
      name: 'Ujjain & Indore Sightseeing',
      subtitle: 'उज्जैन और इंदौर',
      duration: 'Full Day',
      type: 'Local + Outstation',
      image: '/images/indore.webp',
      fallbackImage: '/images/indore.jpg',
      highlights: ['Mahakaleshwar', 'Rajwada Palace', 'Khajrana Ganesh', 'Lal Bagh Palace', 'Sarafa Bazaar'],
      vehicles: ['Dzire', 'Ertiga', 'Innova'],
      inclusions: ['Pickup & Drop', 'Driver', 'Fuel', 'Toll'],
      exclusions: ['Entry Fees', 'Meals', 'Shopping'],
      description:
        'Combine the spiritual capital Ujjain with the food and heritage capital Indore in one convenient day trip.',
    },
    {
      id: 'p4',
      name: 'Omkareshwar & Maheshwar',
      subtitle: 'नर्मदा किनारे दर्शन',
      duration: '1–2 Days',
      type: 'Outstation',
      image: '/images/omkareshwar.webp',
      fallbackImage: '/images/omkareshwar.jpg',
      highlights: ['Omkareshwar Temple', 'Maheshwar Fort', 'Ahilya Ghat', 'Narmada Aarti', 'Maheshwar Sarees'],
      vehicles: ['Ertiga', 'Innova', 'Urbania'],
      inclusions: ['Pickup & Drop', 'Driver Charges', 'Fuel', 'Tolls'],
      exclusions: ['Hotel Stay', 'Meals', 'Entry Fees', 'Boat'],
      description:
        'A scenic two-destination trip covering two sacred Narmada heritage sites — Omkareshwar and Maheshwar.',
    },
    {
      id: 'p5',
      name: 'Baglamukhi Mata Darshan',
      subtitle: 'माँ बगलामुखी दर्शन',
      duration: 'Half / Full Day',
      type: 'Outstation',
      image: '/images/baglamukhi.webp',
      fallbackImage: '/images/baglamukhi.jpg',
      highlights: ['Baglamukhi Shakti Peeth', 'Nalkheda Temple', 'Havan & Puja', 'Local Darshan'],
      vehicles: ['Dzire', 'Eeco', 'Ertiga', 'Innova'],
      inclusions: ['Pickup & Drop', 'Driver', 'Fuel', 'Toll'],
      exclusions: ['Puja & Havan Charges', 'Prasad', 'Personal Expenses'],
      description:
        'Seek blessings at the revered Maa Baglamukhi Shakti Peeth in Nalkheda, near Shajapur.',
    },
    {
      id: 'p6',
      name: 'Ujjain to Dewas',
      subtitle: 'देवास माता दर्शन',
      duration: 'Half / Full Day',
      type: 'Local',
      image: '/images/dewas.webp',
      fallbackImage: '/images/dewas.jpg',
      highlights: ['Maa Chamunda Temple', 'Tulja Bhavani Mandir', 'Dewas Tekri', 'Scenic Hill View'],
      vehicles: ['Dzire', 'Eeco', 'Ertiga'],
      inclusions: ['Pickup & Drop', 'Driver', 'Fuel'],
      exclusions: ['Temple Charges', 'Prasad', 'Meals'],
      description:
        'Visit the famous Maa Chamunda and Tulja Bhavani temples atop the scenic Dewas Tekri hill.',
    },
    {
      id: 'p7',
      name: 'Khatu Shyam & Salasar Balaji',
      subtitle: 'राजस्थान तीर्थ यात्रा',
      duration: '2–3 Days',
      type: 'Outstation',
      image: '/images/mahakaldarshan.webp',
      fallbackImage: '/images/mahakaldarshan.png',
      highlights: ['Khatu Shyam Mandir', 'Salasar Balaji', 'Sikar', 'Jhunjhunu'],
      vehicles: ['Innova', 'Urbania', 'Traveller'],
      inclusions: ['Pickup & Drop', 'Driver Charges', 'Fuel', 'Tolls'],
      exclusions: ['Hotel Stay', 'Meals', 'Entry Fees'],
      description:
        'Multi-day pilgrimage to Khatu Shyam Ji and Salasar Balaji in Rajasthan — popular with families and groups.',
    },
    {
      id: 'p8',
      name: 'Somnath Jyotirlinga Yatra',
      subtitle: 'सोमनाथ ज्योतिर्लिंग',
      duration: '3–4 Days',
      type: 'Outstation',
      image: '/images/somnath.webp',
      fallbackImage: '/images/somnath.jpg',
      highlights: ['Somnath Temple', 'Gir National Park', 'Diu Island', 'Junagarh'],
      vehicles: ['Innova', 'Urbania', 'Traveller'],
      inclusions: ['Pickup & Drop', 'Driver', 'Fuel', 'Tolls', 'Parking'],
      exclusions: ['Hotel', 'Meals', 'Entry Fees', 'Ferry'],
      description:
        'A sacred all-India journey to the first of the 12 Jyotirlingas — Somnath on the Gujarat coast.',
    },
    {
      id: 'p9',
      name: 'Pavagadh Navratri Special',
      subtitle: 'पावागढ़ माँ काली',
      duration: '1–2 Days',
      type: 'Outstation',
      image: '/images/baglamukhi.webp',
      fallbackImage: '/images/baglamukhi.jpg',
      highlights: ['Pavagadh Temple', 'Champaner Heritage', 'Maa Kalika Darshan', 'Ropeway'],
      vehicles: ['Innova', 'Ertiga', 'Urbania'],
      inclusions: ['Pickup & Drop', 'Driver', 'Fuel', 'Tolls'],
      exclusions: ['Ropeway Charges', 'Hotel', 'Meals', 'Entry Fees'],
      description:
        'Visit Maa Mahakali at Pavagadh — especially popular during Navratri alongside the Champaner heritage zone.',
    },
  ],

  destinations: [
    {
      id: 'd1',
      name: 'Mahakaleshwar Temple',
      hindi: 'महाकालेश्वर मंदिर',
      city: 'Ujjain',
      desc: 'One of the 12 sacred Jyotirlingas, famous for Bhasma Aarti. Book taxi for Mahakal darshan from Ujjain, Indore or Dewas.',
      image: '/images/mahakal.webp',
      fallbackImage: '/images/mahakal.jpg',
    },
    {
      id: 'd2',
      name: 'Omkareshwar',
      hindi: 'ओंकारेश्वर',
      city: 'Khandwa',
      desc: 'Island-shaped Jyotirlinga on the sacred Narmada river. Book Ujjain to Omkareshwar cab package.',
      image: '/images/omkareshwar.webp',
      fallbackImage: '/images/omkareshwar.jpg',
    },
    {
      id: 'd3',
      name: 'Maa Baglamukhi',
      hindi: 'माँ बगलामुखी',
      city: 'Nalkheda',
      desc: 'Revered Shakti Peeth attracting devotees year-round. Book taxi from Ujjain to Baglamukhi Mata.',
      image: '/images/baglamukhi.webp',
      fallbackImage: '/images/baglamukhi.jpg',
    },
    {
      id: 'd4',
      name: 'Dewas Temples',
      hindi: 'देवास माता',
      city: 'Dewas',
      desc: 'Twin hilltop shrines — Maa Chamunda and Tulja Bhavani on Dewas Tekri. Book Ujjain to Dewas taxi.',
      image: '/images/dewas.webp',
      fallbackImage: '/images/dewas.jpg',
    },
    {
      id: 'd5',
      name: 'Indore City',
      hindi: 'इन्दौर',
      city: 'Indore',
      desc: 'Heart of MP — Rajwada Palace, Khajrana Ganesh, Sarafa Bazaar & Airport transfers from Ujjain.',
      image: '/images/indore.webp',
      fallbackImage: '/images/indore.jpg',
    },
    {
      id: 'd6',
      name: 'Somnath Jyotirlinga',
      hindi: 'सोमनाथ',
      city: 'Gujarat',
      desc: 'First of the 12 Jyotirlingas, on the coast of Gujarat. Book multi-day all-India pilgrimage cab.',
      image: '/images/somnath.webp',
      fallbackImage: '/images/somnath.jpg',
    },
  ],

  testimonials: [
    {
      id: 1,
      name: 'Ramesh Sharma',
      city: 'Indore',
      rating: 5,
      review:
        'Bahut achha anubhav raha. Sandeep ji ne hamare poore parivaar ko Mahakal darshan ke liye samay par liya aur gadi bhi bilkul saaf thi. Zaroor recommend karunga!',
      verified: true,
    },
    {
      id: 2,
      name: 'Priya Patel',
      city: 'Dewas',
      rating: 5,
      review:
        'Excellent service! Booked Innova for Omkareshwar trip. Driver was very knowledgeable about the route and extremely polite. Will book again.',
      verified: true,
    },
    {
      id: 3,
      name: 'Suresh Meena',
      city: 'Ujjain',
      rating: 5,
      review:
        'Bhasma aarti ke liye 3 baje ghar se pickup kiya, samay par pahunche. Gadi saaf thi aur driver bahut cooperative tha. 5 star service!',
      verified: true,
    },
    {
      id: 4,
      name: 'Anjali Singh',
      city: 'Bhopal',
      rating: 5,
      review:
        'Hired Urbania for family trip to Khatu Shyam. Everything was perfect — AC, cleanliness, driver behaviour. Highly recommended for group travel.',
      verified: true,
    },
    {
      id: 5,
      name: 'Vikram Rathore',
      city: 'Ratlam',
      rating: 5,
      review:
        'Best cab service in this region! Transparent pricing, no hidden charges, friendly driver. Booked for Baglamukhi darshan — amazing experience.',
      verified: true,
    },
    {
      id: 6,
      name: 'Kavita Joshi',
      city: 'Indore',
      rating: 4,
      review:
        'Good service overall. Driver was on time and vehicle was comfortable. Slight delay in return but they communicated well. Would recommend.',
      verified: true,
    },
  ],

  whyChooseUs: [
    { icon: 'Car', title: 'Multiple Vehicle Options', desc: 'From sedans to group travellers — well-kept vehicles for every group size and budget.' },
    { icon: 'MapPin', title: 'Local Route Knowledge', desc: 'Deep knowledge of Ujjain, Indore, Dewas and MP pilgrimage routes.' },
    { icon: 'MessageSquare', title: 'Easy WhatsApp Booking', desc: 'Book your cab directly via WhatsApp — no app download needed.' },
    { icon: 'Receipt', title: 'Transparent Pricing', desc: 'Clear fare quotes shared upfront before your trip begins.' },
    { icon: 'Clock', title: '24×7 Availability', desc: 'Round-the-clock dispatch including 2:30–3:00 AM Bhasma Aarti pickups.' },
    { icon: 'Users', title: 'Family & Group Friendly', desc: 'Experienced with comfortable family pilgrimages and group yatras.' },
    { icon: 'ShieldCheck', title: 'Experienced Drivers', desc: 'Licensed drivers familiar with temple timings and highway safety.' },
    { icon: 'FileText', title: 'GST Invoices', desc: 'Proper GST invoices available for corporate and business bookings.' },
  ],

  faqs: [
    {
      q: 'How do I book a cab for Mahakal Darshan?',
      a: 'Simply click the WhatsApp button or call us. Share your pickup location, date and time. We will confirm your booking immediately.',
    },
    {
      q: 'Do you provide early morning pickup for Bhasma Aarti?',
      a: 'Yes! We provide pickup as early as 2:30–3:00 AM for Bhasma Aarti at Mahakaleshwar Temple.',
    },
    {
      q: 'What vehicles are available for Omkareshwar trip?',
      a: 'For Omkareshwar, we offer Dzire, Ertiga, Toyota Innova and Force Urbania for groups.',
    },
    {
      q: 'Do you charge extra for night trips?',
      a: 'Night charges may apply for trips after 10 PM. Please confirm at the time of booking.',
    },
    {
      q: 'Can I book a cab for outstation one-way trip?',
      a: 'Yes, we provide both one-way and round-trip outstation services across MP and all India.',
    },
    {
      q: 'Is GST invoice available for corporate bookings?',
      a: 'Yes, we provide proper GST invoices for all corporate and business bookings.',
    },
    {
      q: 'Can I customize a tour package?',
      a: 'Absolutely! We specialize in custom pilgrimage and tour packages. WhatsApp us your requirements.',
    },
    {
      q: 'How far in advance should I book?',
      a: 'For Bhasma Aarti and peak season trips, we recommend booking 2–3 days in advance. For regular trips, same-day booking is usually available.',
    },
  ],
};
