
import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'hi' | 'mr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Nav
    nav_home: 'Home',
    nav_properties: 'Properties',
    nav_agents: 'Agents',
    nav_contact: 'Contact',
    nav_admin: 'Admin Panel',
    nav_client_login: 'Login',
    nav_get_started: 'Get Started',
    nav_become_agent: 'Become An Agent',
    nav_search_placeholder: 'Search by city, neighborhood, or address...',
    
    // Client Portal
    client_portal: 'Login',
    client_login_desc: 'Access your property documents, payment history, and account details securely.',
    username: 'Username',
    password: 'Password',
    login: 'Login',
    logout: 'Logout',
    welcome_back: 'Welcome Back',
    your_property: 'Your Property',
    financial_statement: 'Financial Statement',
    documents: 'Documents',
    payment_history: 'Payment History',
    total_cost: 'Total Cost',
    amount_paid: 'Amount Paid',
    balance_due: 'Balance Due',
    date: 'Date',
    particulars: 'Particulars',
    vch_type: 'Vch Type',
    debit: 'Debit',
    credit: 'Credit',
    receipt: 'Receipt',
    payment_mode: 'Payment Mode',
    download: 'Download',
    no_docs: 'No documents uploaded yet.',
    
    // Hero
    hero_title_1: 'Discover Your Perfect',
    hero_title_2: 'Home',
    hero_subtitle: 'Your journey to finding the perfect property begins here. Explore our curated listings of exclusive homes.',
    
    // Common
    buy: 'Buy',
    rent: 'Rent',
    sale: 'Sale',
    search: 'Search',
    property_type: 'Property Type',
    view_all: 'View All',
    read_more: 'READ MORE',
    for_sale: 'For Sale',
    for_rent: 'For Rent',
    view_details: 'View Details',
    beds: 'Beds',
    baths: 'Baths',
    sqft: 'sqft',
    price_mo: '/mo',
    call_for_price: 'Call for Price',

    // Home Categories
    budget_homes: 'Budget Homes',
    luxury_homes: 'Luxury Homes',
    new_projects: 'New Projects',
    commercial: 'Commercial',
    featured_properties: 'Featured Properties',
    handpicked: 'Handpicked selections just for you',
    clients_say: 'What Our Clients Say',
    ready_journey: 'Ready to Start Your Journey?',
    cta_subtitle: 'Whether you\'re looking to buy, sell, or rent, our team of experts is here to guide you every step of the way.',
    contact_us_today: 'Contact Us Today',
    
    // Philosophy
    legacy_subtitle: 'LEGACY OF BUILDING REAL ESTATE SINCE 2018',
    philosophy_title: 'Our Philosophy',
    philosophy_intro: 'Ashray Group is one of India’s leading real estate companies.',
    philosophy_desc_1: 'Ashray Group has a long-standing heritage in real estate, rooted as far back as 2018. We create enduring homes that combine value and quality, consistently delivering properties that proliferate over time.',
    philosophy_desc_2: 'Founded with a vision of excellence, Ashray has grown steadily through quality workmanship and integrity. Over the years, we\'ve expanded our portfolio through strategic acquisitions and international ventures, reinforcing our reputation as a progressive force in the industry.',

    // Search Page
    filters: 'Filters',
    property_status: 'Property Status',
    all: 'All',
    max_price: 'Max Price',
    bedrooms: 'Bedrooms',
    any: 'Any',
    amenities: 'Amenities',
    showing: 'Showing',
    properties: 'properties',
    sort_by: 'Sort by',
    newest: 'Newest Added',
    price_low: 'Price: Low to High',
    price_high: 'Price: High to Low',
    no_results: 'No properties found',
    adjust_filters: 'Try adjusting your filters to find more results.',

    // Property Detail
    viewing_image: 'Viewing Image',
    description: 'Description',
    location_neighborhood: 'Location & Neighborhood',
    exact_location: 'Exact location in Nagpur. The blue circle represents the immediate neighborhood radius.',
    mortgage_calculator: 'Mortgage Calculator',
    down_payment: 'Down Payment',
    interest_rate: 'Interest Rate',
    loan_term: 'Loan Term (Years)',
    est_monthly_payment: 'Estimated Monthly Payment',
    call_agent: 'Call Agent',
    whatsapp: 'WhatsApp',
    schedule_tour: 'Schedule a Tour',
    your_name: 'Your Name',
    email_address: 'Email Address',
    phone_number: 'Phone Number',
    message: 'Message',
    send_request: 'Send Request',
    similar_properties: 'Similar Properties You Might Like',
    property_not_found: 'Property not found',

    // Agents
    meet_experts: 'Meet Our Experts',
    experts_desc: 'Our team of experienced real estate professionals is dedicated to helping you achieve your real estate goals with confidence.',
    senior_agent: 'Senior Real Estate Agent',
    experience: 'Experience',
    active_listings: 'Active Listings',
    contact_agent: 'Contact Agent',
    join_team: 'Join Our Team',
    become_agent: 'Become an Agent',
    become_agent_desc: 'Are you passionate about real estate? Join Ashray Group and build a rewarding career with the best in the industry.',
    apply_now: 'Apply Now',
    application_form: 'Agent Application Form',
    submit_application: 'Submit Application',
    why_join_us: 'Why Join Us?',
    full_name: 'Full Name',
    experience_years: 'Years of Experience',

    // Contact
    get_in_touch: 'Get in Touch',
    contact_desc: 'Have questions about buying, selling, or renting? We\'d love to hear from you. Our team is always here to help.',
    phone: 'Phone',
    email: 'Email',
    office: 'Office',
    operating_hours: 'Operating Hours: Mon - Fri, 9am - 6pm',
    send_message: 'Send us a Message',
    first_name: 'First Name',
    last_name: 'Last Name',
    subject: 'Subject',
    btn_send_message: 'Send Message',
    buying_property: 'Buying a Property',
    selling_property: 'Selling a Property',
    renting: 'Renting',
    general_inquiry: 'General Inquiry',
    help_placeholder: 'How can we help you?',

    // Footer
    footer_about: 'We help you find the perfect place to call home. Luxury properties, expert agents, and seamless transactions.',
    quick_links: 'Quick Links',
    property_types: 'Property Types',
    luxury_villas: 'Luxury Villas',
    modern_apartments: 'Modern Apartments',
    commercial_offices: 'Commercial Offices',
    vacation_homes: 'Vacation Homes',
    contact_info: 'Contact Info',
    rights_reserved: 'All rights reserved.',

    // Lead Capture
    join_club: 'Join the Elite Club',
    club_desc: 'Get exclusive access to off-market listings and weekly market insights.',
    subscribe: 'Subscribe Now',
    privacy: 'We respect your privacy. Unsubscribe at any time.',
  },
  hi: {
    // Nav
    nav_home: 'मुख्य पृष्ठ',
    nav_properties: 'प्रॉपर्टीज',
    nav_agents: 'एजेंट्स',
    nav_contact: 'संपर्क',
    nav_admin: 'एडमिन पैनल',
    nav_client_login: 'लॉगिन',
    nav_get_started: 'शुरू करें',
    nav_become_agent: 'एजेंट बनें',
    nav_search_placeholder: 'शहर, पड़ोस या पता खोजें...',
    
    // Client Portal
    client_portal: 'लॉगिन',
    client_login_desc: 'अपने संपत्ति दस्तावेज, भुगतान इतिहास और खाता विवरण को सुरक्षित रूप से एक्सेस करें।',
    username: 'उपयोगकर्ता नाम',
    password: 'पासवर्ड',
    login: 'लॉगिन',
    logout: 'लॉगआउट',
    welcome_back: 'वापसी पर स्वागत है',
    your_property: 'आपकी संपत्ति',
    financial_statement: 'वित्तीय विवरण',
    documents: 'दस्तावेज़',
    payment_history: 'भुगतान इतिहास',
    total_cost: 'कुल लागत',
    amount_paid: 'भुगतान की गई राशि',
    balance_due: 'बकाया राशि',
    date: 'दिनांक',
    particulars: 'विवरण',
    vch_type: 'वाउचर प्रकार',
    debit: 'डेबिट',
    credit: 'क्रेडिट',
    receipt: 'रसीद',
    payment_mode: 'भुगतान मोड',
    download: 'डाउनलोड',
    no_docs: 'अभी तक कोई दस्तावेज अपलोड नहीं किया गया।',

    // Hero
    hero_title_1: 'अपना आदर्श',
    hero_title_2: 'घर खोजें',
    hero_subtitle: 'संपत्ति खोजने का आपका सफर यहाँ से शुरू होता है। हमारे विशेष घरों की सूची देखें।',
    
    // Common
    buy: 'खरीदें',
    rent: 'किराये पर',
    sale: 'बिक्री',
    search: 'खोजें',
    property_type: 'संपत्ति का प्रकार',
    view_all: 'सभी देखें',
    read_more: 'और पढ़ें',
    for_sale: 'बिक्री के लिए',
    for_rent: 'किराये के लिए',
    view_details: 'विवरण देखें',
    beds: 'बेड',
    baths: 'बाथ',
    sqft: 'वर्ग फुट',
    price_mo: '/माह',
    call_for_price: 'कीमत के लिए कॉल करें',

    // Home Categories
    budget_homes: 'बजट घर',
    luxury_homes: 'लग्जरी घर',
    new_projects: 'नई परियोजनाएं',
    commercial: 'कमर्शियल',
    featured_properties: 'विशेष संपत्तियां',
    handpicked: 'सिर्फ आपके लिए चुनी गई',
    clients_say: 'हमारे ग्राहक क्या कहते हैं',
    ready_journey: 'क्या आप अपनी यात्रा शुरू करने के लिए तैयार हैं?',
    cta_subtitle: 'चाहे आप खरीदना, बेचना या किराए पर लेना चाहते हों, हमारी विशेषज्ञों की टीम हर कदम पर आपका मार्गदर्शन करने के लिए यहाँ है।',
    contact_us_today: 'आज ही संपर्क करें',

    // Philosophy
    legacy_subtitle: '2018 से रियल एस्टेट बनाने की विरासत',
    philosophy_title: 'हमारा दर्शन',
    philosophy_intro: 'आश्रय ग्रुप भारत की अग्रणी रियल एस्टेट कंपनियों में से एक है।',
    philosophy_desc_1: 'आश्रय ग्रुप की रियल एस्टेट में एक लंबी विरासत है, जो 2018 तक पुरानी है। हम ऐसे घर बनाते हैं जो मूल्य और गुणवत्ता को जोड़ते हैं।',
    philosophy_desc_2: 'उत्कृष्टता के दृष्टिकोण के साथ स्थापित, आश्रय गुणवत्तापूर्ण कारीगरी और अखंडता के माध्यम से लगातार बढ़ा है।',

    // Search Page
    filters: 'फिल्टर',
    property_status: 'संपत्ति की स्थिति',
    all: 'सभी',
    max_price: 'अधिकतम मूल्य',
    bedrooms: 'बेडरूम',
    any: 'कोई भी',
    amenities: 'सुविधाएं',
    showing: 'दिखा रहे हैं',
    properties: 'संपत्तियां',
    sort_by: 'क्रमबद्ध करें',
    newest: 'नवीनतम जोड़े गए',
    price_low: 'मूल्य: कम से ज्यादा',
    price_high: 'मूल्य: ज्यादा से कम',
    no_results: 'कोई संपत्ति नहीं मिली',
    adjust_filters: 'अधिक परिणाम खोजने के लिए अपने फिल्टर समायोजित करने का प्रयास करें।',

    // Property Detail
    viewing_image: 'छवि देख रहे हैं',
    description: 'विवरण',
    location_neighborhood: 'स्थान और पड़ोस',
    exact_location: 'नागपुर में सटीक स्थान। नीला घेरा तत्काल पड़ोस के दायरे का प्रतिनिधित्व करता है।',
    mortgage_calculator: 'मॉर्टगेज कैलकुलेटर',
    down_payment: 'डाउन पेमेंट',
    interest_rate: 'ब्याज दर',
    loan_term: 'ऋण अवधि (वर्ष)',
    est_monthly_payment: 'अनुमानित मासिक भुगतान',
    call_agent: 'एजेंट को कॉल करें',
    whatsapp: 'व्हाट्सएप',
    schedule_tour: 'टूर शेड्यूल करें',
    your_name: 'आपका नाम',
    email_address: 'ईमेल पता',
    phone_number: 'फोन नंबर',
    message: 'संदेश',
    send_request: 'अनुरोध भेजें',
    similar_properties: 'समान संपत्तियां जो आपको पसंद आ सकती हैं',
    property_not_found: 'संपत्ति नहीं मिली',

    // Agents
    meet_experts: 'हमारे विशेषज्ञों से मिलें',
    experts_desc: 'अनुभवी रियल एस्टेट पेशेवरों की हमारी टीम आत्मविश्वास के साथ आपके रियल एस्टेट लक्ष्यों को प्राप्त करने में आपकी मदद करने के लिए समर्पित है।',
    senior_agent: 'वरिष्ठ रियल एस्टेट एजेंट',
    experience: 'अनुभव',
    active_listings: 'सक्रिय लिस्टिंग',
    contact_agent: 'एजेंट से संपर्क करें',
    join_team: 'हमारी टीम में शामिल हों',
    become_agent: 'एजेंट बनें',
    become_agent_desc: 'क्या आप रियल एस्टेट के प्रति जुनूनी हैं? आश्रय ग्रुप से जुड़ें और उद्योग में सर्वश्रेष्ठ के साथ एक पुरस्कृत करियर बनाएं।',
    apply_now: 'अभी आवेदन करें',
    application_form: 'एजेंट आवेदन पत्र',
    submit_application: 'आवेदन जमा करें',
    why_join_us: 'हमारे साथ क्यों जुड़ें?',
    full_name: 'पूरा नाम',
    experience_years: 'अनुभव के वर्ष',

    // Contact
    get_in_touch: 'संपर्क करें',
    contact_desc: 'खरीदने, बेचने या किराए पर लेने के बारे में प्रश्न हैं? हमें आपसे सुनना अच्छा लगेगा। हमारी टीम हमेशा मदद के लिए यहाँ है।',
    phone: 'फोन',
    email: 'ईमेल',
    office: 'कार्यालय',
    operating_hours: 'कार्य के घंटे: सोम - शुक्र, सुबह 9 बजे - शाम 6 बजे',
    send_message: 'हमें संदेश भेजें',
    first_name: 'पहला नाम',
    last_name: 'अंतिम नाम',
    subject: 'विषय',
    btn_send_message: 'संदेश भेजें',
    buying_property: 'संपत्ति खरीदना',
    selling_property: 'संपत्ति बेचना',
    renting: 'किराये पर लेना',
    general_inquiry: 'सामान्य पूछताछ',
    help_placeholder: 'हम आपकी कैसे मदद कर सकते हैं?',

    // Footer
    footer_about: 'हम आपको घर कहने के लिए सही जगह खोजने में मदद करते हैं। लग्जरी संपत्तियां, विशेषज्ञ एजेंट और निर्बाध लेनदेन।',
    quick_links: 'त्वरित लिंक',
    property_types: 'संपत्ति के प्रकार',
    luxury_villas: 'लग्जरी विला',
    modern_apartments: 'आधुनिक अपार्टमेंट',
    commercial_offices: 'वाणिज्यिक कार्यालय',
    vacation_homes: 'अवकाश गृह',
    contact_info: 'संपर्क जानकारी',
    rights_reserved: 'सर्वाधिकार सुरक्षित।',

    // Lead Capture
    join_club: 'एलीट क्लब में शामिल हों',
    club_desc: 'ऑफ-मार्केट लिस्टिंग और साप्ताहिक बाजार अंतर्दृष्टि तक विशेष पहुंच प्राप्त करें।',
    subscribe: 'अभी सदस्यता लें',
    privacy: 'हम आपकी गोपनीयता का सम्मान करते हैं। कभी भी सदस्यता समाप्त करें।',
  },
  mr: {
    // Nav
    nav_home: 'मुख्यपृष्ठ',
    nav_properties: 'मालमत्ता',
    nav_agents: 'एजंट्स',
    nav_contact: 'संपर्क',
    nav_admin: 'अडमिन पॅनेल',
    nav_client_login: 'लॉगिन',
    nav_get_started: 'सुरु करा',
    nav_become_agent: 'एजंट बना',
    nav_search_placeholder: 'शहर, परिसर किंवा पत्ता शोधा...',
    
    // Client Portal
    client_portal: 'लॉगिन',
    client_login_desc: 'तुमची मालमत्ता कागदपत्रे, पेमेंट इतिहास आणि खाते तपशीलांमध्ये सुरक्षितपणे प्रवेश करा.',
    username: 'वापरकर्ता नाव',
    password: 'पासवर्ड',
    login: 'लॉगिन',
    logout: 'लॉगआउट',
    welcome_back: 'परत स्वागत आहे',
    your_property: 'तुमची मालमत्ता',
    financial_statement: 'आर्थिक विवरण',
    documents: 'कागदपत्रे',
    payment_history: 'पेमेंट इतिहास',
    total_cost: 'एकूण खर्च',
    amount_paid: 'भरलेली रक्कम',
    balance_due: 'शिल्लक रक्कम',
    date: 'दिनांक',
    particulars: 'तपशील',
    vch_type: 'व्हाउचर प्रकार',
    debit: 'डेबिट',
    credit: 'क्रेडिट',
    receipt: 'पावती',
    payment_mode: 'पेमेंट मोड',
    download: 'डाउनलोड',
    no_docs: 'अद्याप कोणतीही कागदपत्रे अपलोड केलेली नाहीत.',

    // Hero
    hero_title_1: 'तुमचे स्वप्नातील',
    hero_title_2: 'घर शोधा',
    hero_subtitle: 'तुमच्या स्वप्नातील घर शोधण्याचा प्रवास येथून सुरू होतो. आमच्या खास घरांची यादी पहा.',
    
    // Common
    buy: 'खरेदी',
    rent: 'भाड्याने',
    sale: 'विक्री',
    search: 'शोधा',
    property_type: 'मालमत्तेचा प्रकार',
    view_all: 'सर्व पहा',
    read_more: 'अधिक वाचा',
    for_sale: 'विक्रीसाठी',
    for_rent: 'विक्रीसाठी',
    view_details: 'तपशील पहा',
    beds: 'बेड',
    baths: 'बाथ',
    sqft: 'चौ.फूट',
    price_mo: '/महिना',
    call_for_price: 'किंमतीसाठी कॉल करा',

    // Home Categories
    budget_homes: 'बजेट घरे',
    luxury_homes: 'लक्झरी घरे',
    new_projects: 'नवीन प्रकल्प',
    commercial: 'व्यावसायिक',
    featured_properties: 'विशेष मालमत्ता',
    handpicked: 'फक्त तुमच्यासाठी निवडलेले',
    clients_say: 'आमचे ग्राहक काय म्हणतात',
    ready_journey: 'आपला प्रवास सुरू करण्यास तयार आहात?',
    cta_subtitle: 'तुम्ही खरेदी, विक्री किंवा भाड्याने देण्याचा विचार करत असाल, आमची तज्ञांची टीम तुम्हाला प्रत्येक टप्प्यावर मार्गदर्शन करण्यासाठी येथे आहे.',
    contact_us_today: 'आजच संपर्क करा',

    // Philosophy
    legacy_subtitle: '२०१८ पासून रिअल इस्टेट उभारण्याचा वारसा',
    philosophy_title: 'आमचे तत्वज्ञान',
    philosophy_intro: 'आश्रय ग्रुप ही भारतातील आघाडीच्या रिअल इस्टेट कंपन्यांपैकी एक आहे.',
    philosophy_desc_1: 'आश्रय ग्रुपला रिअल इस्टेटमध्ये दीर्घ वारसा लाभला आहे, जो २०१८ पासूनचा आहे. आम्ही अशी घरे बनवतो जी मूल्य आणि गुणवत्ता एकत्र करतात.',
    philosophy_desc_2: 'उत्कृष्टतेच्या दृष्टीकोनातून स्थापित, आश्रय गुणवत्तापूर्ण कारागिरी आणि सचोटीद्वारे सातत्याने वाढला आहे.',

    // Search Page
    filters: 'फिल्टर',
    property_status: 'मालमत्ता स्थिती',
    all: 'सर्व',
    max_price: 'जास्तीत जास्त किंमत',
    bedrooms: 'बेडरूम्स',
    any: 'कोणतेही',
    amenities: 'सुविधा',
    showing: 'दाखवत आहे',
    properties: 'मालमत्ता',
    sort_by: 'क्रमवारी लावा',
    newest: 'नवीनतम जोडलेले',
    price_low: 'किंमत: कमी ते जास्त',
    price_high: 'किंमत: जास्त ते कमी',
    no_results: 'कोणतीही मालमत्ता सापडली नाही',
    adjust_filters: 'अधिक परिणाम शोधण्यासाठी तुमचे फिल्टर समायोजित करण्याचा प्रयत्न करा.',

    // Property Detail
    viewing_image: 'प्रतिमा पाहत आहे',
    description: 'वर्णन',
    location_neighborhood: 'स्थान आणि परिसर',
    exact_location: 'नागपूरमधील अचूक ठिकाण. निळे वर्तुळ परिसराची व्याप्ती दर्शवते.',
    mortgage_calculator: 'कर्ज कॅल्क्युलेटर',
    down_payment: 'डाऊन पेमेंट',
    interest_rate: 'व्याज दर',
    loan_term: 'कर्जाचा कालावधी (वर्षे)',
    est_monthly_payment: 'अंदाजे मासिक हप्ता',
    call_agent: 'एजंटला कॉल करें',
    whatsapp: 'व्हॉट्सॲप',
    schedule_tour: 'भेट निश्चित करा',
    your_name: 'तुमचे नाव',
    email_address: 'ईमेल पत्ता',
    phone_number: 'फोन नंबर',
    message: 'संदेश',
    send_request: 'विनंती पाठवा',
    similar_properties: 'तुम्हाला आवडू शकतील अशा समान मालमत्ता',
    property_not_found: 'मालमत्ता सापडली नाही',

    // Agents
    meet_experts: 'आमच्या तज्ञांना भेटा',
    experts_desc: 'अनुभवी रिअल इस्टेट व्यावसायिकांची आमची टीम आत्मविश्वासाने तुमचे रिअल इस्टेट ध्येय साध्य करण्यात मदत करण्यासाठी समर्पित आहे.',
    senior_agent: 'वरिष्ठ रिअल इस्टेट एजंट',
    experience: 'अनुभव',
    active_listings: 'सक्रिय लिस्टिंग',
    contact_agent: 'एजंटशी संपर्क साधा',
    join_team: 'आमच्या टीममध्ये सामील व्हा',
    become_agent: 'एजंट बना',
    become_agent_desc: 'तुम्हाला रिअल इस्टेटबद्दल उत्कटता आहे का? आश्रय ग्रुपमध्ये सामील व्हा आणि उद्योगातील सर्वोत्कृष्ट लोकांसह करिअर करा.',
    apply_now: 'आता अर्ज करा',
    application_form: 'एजंट अर्ज फॉर्म',
    submit_application: 'अर्ज सबमिट करा',
    why_join_us: 'आमच्यात का सामील व्हावे?',
    full_name: 'पूर्ण नाव',
    experience_years: 'अनुभवाची वर्षे',

    // Contact
    get_in_touch: 'संपर्क साधा',
    contact_desc: 'खरेदी, विक्री किंवा भाड्याने देण्याबद्दल प्रश्न आहेत? आम्हाला तुमच्याकडून ऐकायला आवडेल. आमची टीम मदतीसाठी सदैव तत्पर आहे.',
    phone: 'फोन',
    email: 'ईमेल',
    office: 'कार्यालय',
    operating_hours: 'कामाच्या वेळा: सोम - शुक्र, सकाळी ९ - संध्याकाळी ६',
    send_message: 'आम्हाला संदेश पाठवा',
    first_name: 'पहिले नाव',
    last_name: 'आडनाव',
    subject: 'विषय',
    btn_send_message: 'संदेश पाठवा',
    buying_property: 'मालमत्ता खरेदी',
    selling_property: 'मालमत्ता विक्री',
    renting: 'भाड्याने घेणे',
    general_inquiry: 'सामान्य चौकशी',
    help_placeholder: 'आम्ही तुम्हाला कशी मदत करू शकतो?',

    // Footer
    footer_about: 'आम्ही तुम्हाला घरासाठी योग्य जागा शोधण्यात मदत करतो. लक्झरी मालमत्ता, तज्ञ एजंट आणि अखंड व्यवहार.',
    quick_links: 'क्विक लिंक्स',
    property_types: 'मालमत्ता प्रकार',
    luxury_villas: 'लक्झरी व्हिला',
    modern_apartments: 'आधुनिक अपार्टमेंट',
    commercial_offices: 'व्यावसायिक कार्यालये',
    vacation_homes: 'सुट्टीतील घरे',
    contact_info: 'संपर्क माहिती',
    rights_reserved: 'सर्व हक्क राखीव.',

    // Lead Capture
    join_club: 'एलीट क्लबमध्ये सामील व्हा',
    club_desc: 'ऑफ-मार्केट लिस्टिंग आणि साप्ताहिक मार्केट माहितीमध्ये विशेष प्रवेश मिळवा.',
    subscribe: 'आत्ताच सदस्यता घ्या',
    privacy: 'आम्ही तुमच्या गोपनीयतेचा आदर करतो. कधीही सदस्यता रद्द करा.',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};