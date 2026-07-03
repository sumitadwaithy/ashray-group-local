export interface LocaleString {
  en: string;
  hi: string;
  mr: string;
}

export interface VillageData {
  name: LocaleString;
  pincode: string;
}

export interface TehsilData {
  name: LocaleString;
  villages: VillageData[];
}

export interface DistrictData {
  name: LocaleString;
  tehsils: TehsilData[];
}

export interface StateData {
  id: string;
  name: LocaleString;
  districts: DistrictData[];
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPREHENSIVE INDIA GEODATA
// Maharashtra & Madhya Pradesh: Full districts → tehsils → villages + pincodes
// All other States/UTs: Full district list (tehsils/villages can be expanded)
// ─────────────────────────────────────────────────────────────────────────────

export const INDIAN_STATES: StateData[] = [

  // ═══════════════════════════════════════════════════════════
  // MAHARASHTRA — Full districts, tehsils, villages + pincodes
  // ═══════════════════════════════════════════════════════════
  {
    id: "Maharashtra",
    name: { en: "Maharashtra", hi: "महाराष्ट्र", mr: "महाराष्ट्र" },
    districts: [
      // ── Nagpur ────────────────────────────────────────────
      {
        name: { en: "Nagpur", hi: "नागपुर", mr: "नागपूर" },
        tehsils: [
          {
            name: { en: "Nagpur Rural", hi: "नागपुर ग्रामीण", mr: "नागपूर ग्रामीण" },
            villages: [
              { name: { en: "Ghogali", hi: "घोगली", mr: "घोगली" }, pincode: "441111" },
              { name: { en: "Lonkheri", hi: "लोनखेरी", mr: "लोणखेरी" }, pincode: "441111" },
              { name: { en: "Besa", hi: "बेसा", mr: "बेसा" }, pincode: "440037" },
              { name: { en: "Jamtha", hi: "जामथा", mr: "जामठा" }, pincode: "441122" },
              { name: { en: "Pipla", hi: "पिपला", mr: "पिपळा" }, pincode: "440034" },
              { name: { en: "Shankarpur", hi: "शंकरपुर", mr: "शंकरपूर" }, pincode: "441108" },
              { name: { en: "Hudkeshwar", hi: "हुडकेश्वर", mr: "हुडकेश्वर" }, pincode: "440034" },
              { name: { en: "Godhani", hi: "गोधनी", mr: "गोधनी" }, pincode: "441123" },
              { name: { en: "Bokhara", hi: "बोखारा", mr: "बोखारा" }, pincode: "441111" },
              { name: { en: "Narsala", hi: "नरसाला", mr: "नरसाळा" }, pincode: "440034" },
              { name: { en: "Dighori", hi: "दिघोरी", mr: "दिघोरी" }, pincode: "440024" },
              { name: { en: "Khaperkheda", hi: "खापरखेड़ा", mr: "खापरखेडा" }, pincode: "441102" },
              { name: { en: "Butibori", hi: "बुटीबोरी", mr: "बुटीबोरी" }, pincode: "441108" },
              { name: { en: "Wathoda", hi: "वाठोडा", mr: "वाठोडा" }, pincode: "440008" },
              { name: { en: "Manewada", hi: "मानेवाडा", mr: "मानेवाडा" }, pincode: "440027" }
            ]
          },
          {
            name: { en: "Nagpur City", hi: "नागपुर शहर", mr: "नागपूर शहर" },
            villages: [
              { name: { en: "Dharampeth", hi: "धरमपेठ", mr: "धरमपेठ" }, pincode: "440010" },
              { name: { en: "Sitabuldi", hi: "सीताबर्डी", mr: "सीताबर्डी" }, pincode: "440012" },
              { name: { en: "Sadar", hi: "सदर", mr: "सदर" }, pincode: "440001" },
              { name: { en: "Gandhibagh", hi: "गांधीबाग", mr: "गांधीबाग" }, pincode: "440002" },
              { name: { en: "Itwari", hi: "इतवारी", mr: "इतवारी" }, pincode: "440008" },
              { name: { en: "Mahal", hi: "महाल", mr: "महाल" }, pincode: "440032" },
              { name: { en: "Lashkaribagh", hi: "लश्करीबाग", mr: "लश्करीबाग" }, pincode: "440004" },
              { name: { en: "Pratap Nagar", hi: "प्रताप नगर", mr: "प्रताप नगर" }, pincode: "440022" },
              { name: { en: "Nandanvan", hi: "नंदनवन", mr: "नंदनवन" }, pincode: "440009" },
              { name: { en: "Trimurti Nagar", hi: "त्रिमूर्ती नगर", mr: "त्रिमूर्ती नगर" }, pincode: "440022" }
            ]
          },
          {
            name: { en: "Hingna", hi: "हिंगना", mr: "हिंगणा" },
            villages: [
              { name: { en: "Hingna", hi: "हिंगना", mr: "हिंगणा" }, pincode: "441110" },
              { name: { en: "Waddhamna", hi: "वाढमना", mr: "वाढमणा" }, pincode: "440023" },
              { name: { en: "Niladoh", hi: "नीलडोह", mr: "नीलडोह" }, pincode: "440016" },
              { name: { en: "Digdoh", hi: "डिगडोह", mr: "डिगडोह" }, pincode: "440016" },
              { name: { en: "Sonegaon", hi: "सोनेगाव", mr: "सोनेगाव" }, pincode: "440025" },
              { name: { en: "Kalmeshwar", hi: "कळमेश्वर", mr: "कळमेश्वर" }, pincode: "441501" },
              { name: { en: "Nildoh", hi: "नीलडोह", mr: "नीळडोह" }, pincode: "440016" }
            ]
          },
          {
            name: { en: "Kamptee", hi: "कामठी", mr: "कामठी" },
            villages: [
              { name: { en: "Kamptee", hi: "कामठी", mr: "कामठी" }, pincode: "441001" },
              { name: { en: "Kanhan", hi: "कणहान", mr: "कणहान" }, pincode: "441002" },
              { name: { en: "Ranala", hi: "रनाला", mr: "रनाळा" }, pincode: "441001" },
              { name: { en: "Kuhi", hi: "कुही", mr: "कुही" }, pincode: "441210" },
              { name: { en: "Mouda", hi: "मौदा", mr: "मौदा" }, pincode: "441104" }
            ]
          },
          {
            name: { en: "Umred", hi: "उमरेड", mr: "उमरेड" },
            villages: [
              { name: { en: "Umred", hi: "उमरेड", mr: "उमरेड" }, pincode: "441203" },
              { name: { en: "Bhiwapur", hi: "भिवापुर", mr: "भिवापूर" }, pincode: "441201" },
              { name: { en: "Kuhi", hi: "कुही", mr: "कुही" }, pincode: "441210" },
              { name: { en: "Bhandara Road", hi: "भंडारा रोड", mr: "भंडारा रोड" }, pincode: "441204" }
            ]
          },
          {
            name: { en: "Saoner", hi: "सावनेर", mr: "सावनेर" },
            villages: [
              { name: { en: "Saoner", hi: "सावनेर", mr: "सावनेर" }, pincode: "441107" },
              { name: { en: "Khapa", hi: "खापा", mr: "खापा" }, pincode: "441112" },
              { name: { en: "Narkhed", hi: "नरखेड", mr: "नरखेड" }, pincode: "441304" },
              { name: { en: "Parseoni", hi: "पारसेओनी", mr: "पारसेओनी" }, pincode: "441105" }
            ]
          },
          {
            name: { en: "Katol", hi: "काटोल", mr: "काटोल" },
            villages: [
              { name: { en: "Katol", hi: "काटोल", mr: "काटोल" }, pincode: "441302" },
              { name: { en: "Narkhed", hi: "नरखेड", mr: "नरखेड" }, pincode: "441304" },
              { name: { en: "Kalmeshwar", hi: "कळमेश्वर", mr: "कळमेश्वर" }, pincode: "441501" }
            ]
          },
          {
            name: { en: "Ramtek", hi: "रामटेक", mr: "रामटेक" },
            villages: [
              { name: { en: "Ramtek", hi: "रामटेक", mr: "रामटेक" }, pincode: "441106" },
              { name: { en: "Mansar", hi: "मानसर", mr: "मानसर" }, pincode: "441106" },
              { name: { en: "Khapa", hi: "खापा", mr: "खापा" }, pincode: "441112" }
            ]
          },
          {
            name: { en: "Kalmeshwar", hi: "कलमेश्वर", mr: "कळमेश्वर" },
            villages: [
              { name: { en: "Kalmeshwar", hi: "कलमेश्वर", mr: "कळमेश्वर" }, pincode: "441501" },
              { name: { en: "Mohpa", hi: "मोहपा", mr: "मोहपा" }, pincode: "441502" },
              { name: { en: "Ghorad", hi: "घोरड", mr: "घोरड" }, pincode: "441501" },
              { name: { en: "Ubali", hi: "उबाळी", mr: "उबाळी" }, pincode: "441501" },
              { name: { en: "Kohli", hi: "कोहली", mr: "कोहली" }, pincode: "441501" }
            ]
          },
          {
            name: { en: "Narkhed", hi: "नरखेड", mr: "नरखेड" },
            villages: [
              { name: { en: "Narkhed", hi: "नरखेड", mr: "नरखेड" }, pincode: "441304" },
              { name: { en: "Mowad", hi: "मोवाद", mr: "मोवाद" }, pincode: "441304" },
              { name: { en: "Jalalkheda", hi: "जलालखेडा", mr: "जलालखेडा" }, pincode: "441301" },
              { name: { en: "Sawargaon", hi: "सावरगाव", mr: "सावरगाव" }, pincode: "441304" },
              { name: { en: "Kharsoli", hi: "खरसोली", mr: "खरसोली" }, pincode: "441304" }
            ]
          },
          {
            name: { en: "Parseoni", hi: "पारशिवनी", mr: "पारशिवनी" },
            villages: [
              { name: { en: "Parseoni", hi: "पारशिवनी", mr: "पारशिवनी" }, pincode: "441105" },
              { name: { en: "Mansar", hi: "मानसर", mr: "मानसर" }, pincode: "441106" },
              { name: { en: "Itadoh", hi: "इतडोह", mr: "इतडोह" }, pincode: "441105" },
              { name: { en: "Kanhadevi", hi: "कान्हादेवी", mr: "कान्हादेवी" }, pincode: "441105" },
              { name: { en: "Sillari", hi: "सिल्लारी", mr: "सिल्लारी" }, pincode: "441105" }
            ]
          },
          {
            name: { en: "Mauda", hi: "मौदा", mr: "मौदा" },
            villages: [
              { name: { en: "Mauda", hi: "मौदा", mr: "मौदा" }, pincode: "441104" },
              { name: { en: "Chirwa", hi: "चिरव्हा", mr: "चिरव्हा" }, pincode: "441104" },
              { name: { en: "Kumbhari", hi: "कुंभारी", mr: "कुंभारी" }, pincode: "441104" },
              { name: { en: "Khat", hi: "खात", mr: "खात" }, pincode: "441104" },
              { name: { en: "Mathani", hi: "माथनी", mr: "माथनी" }, pincode: "441104" }
            ]
          },
          {
            name: { en: "Kuhi", hi: "कुही", mr: "कुही" },
            villages: [
              { name: { en: "Kuhi", hi: "कुही", mr: "कुही" }, pincode: "441210" },
              { name: { en: "Mandhal", hi: "मंधाल", mr: "मंधाळ" }, pincode: "441210" },
              { name: { en: "Salwa", hi: "सलवा", mr: "सलवा" }, pincode: "441210" },
              { name: { en: "Titur", hi: "तितूर", mr: "तितूर" }, pincode: "441210" },
              { name: { en: "Rajola", hi: "राजोला", mr: "राजोला" }, pincode: "441210" }
            ]
          },
          {
            name: { en: "Bhiwapur", hi: "भिवापूर", mr: "भिवापूर" },
            villages: [
              { name: { en: "Bhiwapur", hi: "भिवापूर", mr: "भिवापूर" }, pincode: "441201" },
              { name: { en: "Tas", hi: "तास", mr: "तास" }, pincode: "441201" },
              { name: { en: "Boardha", hi: "बोर्डा", mr: "बोर्डा" }, pincode: "441201" },
              { name: { en: "Karegaon", hi: "कारेगाव", mr: "कारेगाव" }, pincode: "441201" },
              { name: { en: "Somnala", hi: "सोमनाला", mr: "सोमनाला" }, pincode: "441201" }
            ]
          }
        ]
      },

      // ── Wardha ────────────────────────────────────────────
      {
        name: { en: "Wardha", hi: "वर्धा", mr: "वर्धा" },
        tehsils: [
          {
            name: { en: "Wardha", hi: "वर्धा", mr: "वर्धा" },
            villages: [
              { name: { en: "Wardha City", hi: "वर्धा शहर", mr: "वर्धा शहर" }, pincode: "442001" },
              { name: { en: "Sindi", hi: "सिंदी", mr: "सिंदी" }, pincode: "442001" },
              { name: { en: "Seloo", hi: "सेलू", mr: "सेलू" }, pincode: "442104" },
              { name: { en: "Talegaon", hi: "टाळेगाव", mr: "टाळेगाव" }, pincode: "442302" }
            ]
          },
          {
            name: { en: "Arvi", hi: "आर्वी", mr: "आर्वी" },
            villages: [
              { name: { en: "Arvi", hi: "आर्वी", mr: "आर्वी" }, pincode: "442201" },
              { name: { en: "Karanja", hi: "करंजा", mr: "करंजा" }, pincode: "442202" },
              { name: { en: "Pulgaon", hi: "पुलगाव", mr: "पुळगाव" }, pincode: "442302" }
            ]
          },
          {
            name: { en: "Hinganghat", hi: "हिंगणघाट", mr: "हिंगणघाट" },
            villages: [
              { name: { en: "Hinganghat", hi: "हिंगणघाट", mr: "हिंगणघाट" }, pincode: "442301" },
              { name: { en: "Deoli", hi: "देओली", mr: "देवळी" }, pincode: "442401" },
              { name: { en: "Pulgaon", hi: "पुलगाव", mr: "पुळगाव" }, pincode: "442302" }
            ]
          },
          {
            name: { en: "Deoli", hi: "देओली", mr: "देवळी" },
            villages: [
              { name: { en: "Deoli", hi: "देओली", mr: "देवळी" }, pincode: "442401" },
              { name: { en: "Samudrapur", hi: "समुद्रपुर", mr: "समुद्रपूर" }, pincode: "442305" }
            ]
          },
          {
            name: { en: "Ashti", hi: "आष्टी", mr: "आष्टी" },
            villages: [
              { name: { en: "Ashti", hi: "आष्टी", mr: "आष्टी" }, pincode: "442202" },
              { name: { en: "Bral", hi: "ब्राळ", mr: "ब्राळ" }, pincode: "442202" },
              { name: { en: "Hingani", hi: "हिंगणी", mr: "हिंगणी" }, pincode: "442202" },
              { name: { en: "Kawath", hi: "कावठ", mr: "कावठ" }, pincode: "442202" },
              { name: { en: "Nahal", hi: "नहळ", mr: "नहळ" }, pincode: "442202" }
            ]
          },
          {
            name: { en: "Karanja", hi: "करंजा", mr: "करंजा" },
            villages: [
              { name: { en: "Karanja", hi: "करंजा", mr: "करंजा" }, pincode: "442202" },
              { name: { en: "Gadegaon", hi: "गडेगाव", mr: "गडेगाव" }, pincode: "442202" },
              { name: { en: "Mangrul", hi: "मांगरूळ", mr: "मांगरूळ" }, pincode: "442202" },
              { name: { en: "Wath", hi: "वाठ", mr: "वाठ" }, pincode: "442202" }
            ]
          },
        ]
      },

      // ── Amravati ──────────────────────────────────────────
      {
        name: { en: "Amravati", hi: "अमरावती", mr: "अमरावती" },
        tehsils: [
          {
            name: { en: "Amravati", hi: "अमरावती", mr: "अमरावती" },
            villages: [
              { name: { en: "Amravati City", hi: "अमरावती शहर", mr: "अमरावती शहर" }, pincode: "444601" },
              { name: { en: "Nandgaon Peth", hi: "नंदगाव पेठ", mr: "नंदगाव पेठ" }, pincode: "444723" },
              { name: { en: "Badnera", hi: "बडनेरा", mr: "बडनेरा" }, pincode: "444701" },
              { name: { en: "Mhasala", hi: "म्हासाला", mr: "म्हासाला" }, pincode: "444601" },
              { name: { en: "Walgaon", hi: "वाळगाव", mr: "वाळगाव" }, pincode: "444601" },
              { name: { en: "Malkhed", hi: "माळखेड", mr: "माळखेड" }, pincode: "444601" }
            ]
          },
          {
            name: { en: "Achalpur", hi: "अचलपुर", mr: "अचलपूर" },
            villages: [
              { name: { en: "Achalpur", hi: "अचलपुर", mr: "अचलपूर" }, pincode: "444805" },
              { name: { en: "Paratwada", hi: "परतवाडा", mr: "परतवाडा" }, pincode: "444805" },
              { name: { en: "Bramhapuri", hi: "ब्रम्हपूरी", mr: "ब्रम्हपूरी" }, pincode: "444805" },
              { name: { en: "Jarud", hi: "जरूड", mr: "जरूड" }, pincode: "444805" },
              { name: { en: "Dharani", hi: "धारणी", mr: "धारणी" }, pincode: "444805" }
            ]
          },
          {
            name: { en: "Daryapur", hi: "दर्यापुर", mr: "दर्यापूर" },
            villages: [
              { name: { en: "Daryapur", hi: "दर्यापुर", mr: "दर्यापूर" }, pincode: "444803" },
              { name: { en: "Anjangaon Surji", hi: "अंजनगाव सुर्जी", mr: "अंजनगाव सुर्जी" }, pincode: "444705" },
              { name: { en: "Rithpur", hi: "रिठपूर", mr: "रिठपूर" }, pincode: "444803" },
              { name: { en: "Chikhal", hi: "चिखळ", mr: "चिखळ" }, pincode: "444803" },
              { name: { en: "Pimpri", hi: "पिंपरी", mr: "पिंपरी" }, pincode: "444803" }
            ]
          },
          {
            name: { en: "Morshi", hi: "मोर्शी", mr: "मोर्शी" },
            villages: [
              { name: { en: "Morshi", hi: "मोर्शी", mr: "मोर्शी" }, pincode: "444905" },
              { name: { en: "Warud", hi: "वरुड", mr: "वरुड" }, pincode: "444906" },
              { name: { en: "Bh就走", hi: "भांडारा", mr: "भांडारा" }, pincode: "444905" },
              { name: { en: "Kharab", hi: "खरब", mr: "खरब" }, pincode: "444905" },
              { name: { en: "Sawargaon", hi: "सावरगाव", mr: "सावरगाव" }, pincode: "444905" }
            ]
          },
          {
            name: { en: "Chandur Bazar", hi: "चांदूर बाजार", mr: "चांदूर बाजार" },
            villages: [
              { name: { en: "Chandur Bazar", hi: "चांदूर बाजार", mr: "चांदूर बाजार" }, pincode: "444904" },
              { name: { en: "Nandgaon Khandeshwar", hi: "नंदगाव खंडेश्वर", mr: "नंदगाव खंडेश्वर" }, pincode: "444708" },
              { name: { en: "Dharmapur", hi: "धर्मापूर", mr: "धर्मापूर" }, pincode: "444904" },
              { name: { en: "Ghungho", hi: "घूंघो", mr: "घूंघो" }, pincode: "444904" }
            ]
          },
          {
            name: { en: "Tiosa", hi: "तिओसा", mr: "तिवसा" },
            villages: [
              { name: { en: "Tiosa", hi: "तिओसा", mr: "तिवसा" }, pincode: "444720" },
              { name: { en: "Bhimkund", hi: "भिमकुंड", mr: "भिमकुंड" }, pincode: "444720" },
              { name: { en: "Kurha", hi: "कुर्हा", mr: "कुर्हा" }, pincode: "444720" },
              { name: { en: "Matkher", hi: "माटखेर", mr: "माटखेर" }, pincode: "444720" }
            ]
          },
          {
            name: { en: "Bhatkuni", hi: "भटकुनी", mr: "भटकुनी" },
            villages: [
              { name: { en: "Bhatkuni", hi: "भटकुनी", mr: "भटकुनी" }, pincode: "444721" },
              { name: { en: "Devi", hi: "देवी", mr: "देवी" }, pincode: "444721" },
              { name: { en: "Hirapur", hi: "हिरापूर", mr: "हिरापूर" }, pincode: "444721" }
            ]
          },
        ]
      },

      // ── Yavatmal ──────────────────────────────────────────
      {
        name: { en: "Yavatmal", hi: "यवतमाल", mr: "यवतमाळ" },
        tehsils: [
          {
            name: { en: "Yavatmal", hi: "यवतमाल", mr: "यवतमाळ" },
            villages: [
              { name: { en: "Yavatmal City", hi: "यवतमाल शहर", mr: "यवतमाळ शहर" }, pincode: "445001" },
              { name: { en: "Darwha", hi: "दारव्हा", mr: "दारव्हा" }, pincode: "445202" },
              { name: { en: "Babhang", hi: "बाभळगाव", mr: "बाभळगाव" }, pincode: "445001" },
              { name: { en: "Maregaon", hi: "मारेगाव", mr: "मारेगाव" }, pincode: "445001" },
              { name: { en: "Pahad", hi: "पहाड", mr: "पहाड" }, pincode: "445001" }
            ]
          },
          {
            name: { en: "Wani", hi: "वणी", mr: "वणी" },
            villages: [
              { name: { en: "Wani", hi: "वणी", mr: "वणी" }, pincode: "445304" },
              { name: { en: "Ghatanji", hi: "घाटंजी", mr: "घाटंजी" }, pincode: "445301" },
              { name: { en: "Klem", hi: "कळेम", mr: "कळेम" }, pincode: "445304" },
              { name: { en: "Ner", hi: "नेर", mr: "नेर" }, pincode: "445304" },
              { name: { en: "Sawargaon", hi: "सावरगाव", mr: "सावरगाव" }, pincode: "445304" }
            ]
          },
          {
            name: { en: "Pusad", hi: "पुसद", mr: "पुसद" },
            villages: [
              { name: { en: "Pusad", hi: "पुसद", mr: "पुसद" }, pincode: "445204" },
              { name: { en: "Umarkhed", hi: "उमरखेड", mr: "उमरखेड" }, pincode: "445206" },
              { name: { en: "Digras", hi: "दिग्रस", mr: "दिग्रस" }, pincode: "445203" },
              { name: { en: "Mahagaon", hi: "महागाव", mr: "महागाव" }, pincode: "445203" },
              { name: { en: "Kini", hi: "किनी", mr: "किनी" }, pincode: "445204" }
            ]
          },
          {
            name: { en: "Ralegaon", hi: "राळेगाव", mr: "राळेगाव" },
            villages: [
              { name: { en: "Ralegaon", hi: "राळेगाव", mr: "राळेगाव" }, pincode: "445402" },
              { name: { en: "Kand", hi: "कांड", mr: "कांड" }, pincode: "445402" },
              { name: { en: "Sonegaon", hi: "सोनेगाव", mr: "सोनेगाव" }, pincode: "445402" },
              { name: { en: "Gurude", hi: "गुरुदे", mr: "गुरुदे" }, pincode: "445402" }
            ]
          },
          {
            name: { en: "Kalamb", hi: "कळंब", mr: "कळंब" },
            villages: [
              { name: { en: "Kalamb", hi: "कळंब", mr: "कळंब" }, pincode: "445401" },
              { name: { en: "Yavatmal", hi: "यवतमाल", mr: "यवतमाळ" }, pincode: "445401" },
              { name: { en: "Warud", hi: "वरुड", mr: "वरुड" }, pincode: "445401" },
              { name: { en: "Zari", hi: "झरी", mr: "झरी" }, pincode: "445401" }
            ]
          },
        ]
      },

      // ── Akola ─────────────────────────────────────────────
      {
        name: { en: "Akola", hi: "अकोला", mr: "अकोला" },
        tehsils: [
          {
            name: { en: "Akola", hi: "अकोला", mr: "अकोला" },
            villages: [
              { name: { en: "Akola City", hi: "अकोला शहर", mr: "अकोला शहर" }, pincode: "444001" },
              { name: { en: "Akot", hi: "अकोट", mr: "अकोट" }, pincode: "444101" },
              { name: { en: "Murtizapur", hi: "मुर्तिजापुर", mr: "मूर्तिजापूर" }, pincode: "444107" },
              { name: { en: "Patur", hi: "पातुर", mr: "पातूर" }, pincode: "444501" },
              { name: { en: "Telhara", hi: "तेलहारा", mr: "तेलहारा" }, pincode: "444108" },
              { name: { en: "Barshitakli", hi: "बारशितकली", mr: "बारशितकली" }, pincode: "444001" }
            ]
          },
          {
            name: { en: "Akot", hi: "अकोट", mr: "अकोट" },
            villages: [
              { name: { en: "Akot", hi: "अकोट", mr: "अकोट" }, pincode: "444101" },
              { name: { en: "Telhara", hi: "तेलहारा", mr: "तेलहारा" }, pincode: "444108" },
              { name: { en: "Shenola", hi: "शेनोळा", mr: "शेनोळा" }, pincode: "444101" },
              { name: { en: "Kajwal", hi: "कजवल", mr: "कजवल" }, pincode: "444101" },
              { name: { en: "Jalgaon", hi: "जळगाव", mr: "जळगाव" }, pincode: "444101" }
            ]
          },
          {
            name: { en: "Balapur", hi: "बालापुर", mr: "बाळापूर" },
            villages: [
              { name: { en: "Balapur", hi: "बालापुर", mr: "बाळापूर" }, pincode: "444302" },
              { name: { en: "Jalgaon", hi: "जळगाव", mr: "जळगाव" }, pincode: "444302" },
              { name: { en: "Mohanpur", hi: "मोहनपूर", mr: "मोहनपूर" }, pincode: "444302" },
              { name: { en: "Khadki", hi: "खडकी", mr: "खडकी" }, pincode: "444302" }
            ]
          },
          {
            name: { en: "Murtizapur", hi: "मुर्तिजापुर", mr: "मूर्तिजापूर" },
            villages: [
              { name: { en: "Murtizapur", hi: "मुर्तिजापुर", mr: "मूर्तिजापूर" }, pincode: "444107" },
              { name: { en: "Khed", hi: "खेड", mr: "खेड" }, pincode: "444107" },
              { name: { en: "Dap", hi: "दाप", mr: "दाप" }, pincode: "444107" },
              { name: { en: "Lakh", hi: "ळख", mr: "ळख" }, pincode: "444107" },
              { name: { en: "Panch", hi: "पंच", mr: "पंच" }, pincode: "444107" }
            ]
          },
          {
            name: { en: "Patur", hi: "पातुर", mr: "पातूर" },
            villages: [
              { name: { en: "Patur", hi: "पातुर", mr: "पातूर" }, pincode: "444501" },
              { name: { en: "Mangali", hi: "मंगळी", mr: "मंगळी" }, pincode: "444501" },
              { name: { en: "Himalpur", hi: "हिमालपूर", mr: "हिमालपूर" }, pincode: "444501" },
              { name: { en: "Khadki", hi: "खडकी", mr: "खडकी" }, pincode: "444501" }
            ]
          },
        ]
      },

      // ── Washim ────────────────────────────────────────────
      {
        name: { en: "Washim", hi: "वाशिम", mr: "वाशीम" },
        tehsils: [
          {
            name: { en: "Washim", hi: "वाशिम", mr: "वाशीम" },
            villages: [
              { name: { en: "Washim City", hi: "वाशिम शहर", mr: "वाशीम शहर" }, pincode: "444505" },
              { name: { en: "Malegaon", hi: "मालेगाव", mr: "मालेगाव" }, pincode: "444503" },
              { name: { en: "Karanja", hi: "करंजा", mr: "करंजा" }, pincode: "444105" },
              { name: { en: "Mangrulpir", hi: "मंग्रुलपीर", mr: "मंग्रुळपीर" }, pincode: "444403" },
              { name: { en: "Risod", hi: "रिसोड", mr: "रिसोड" }, pincode: "444506" },
              { name: { en: "Shrirampur", hi: "श्रीरामपुर", mr: "श्रीरामपूर" }, pincode: "444505" }
            ]
          },
          {
            name: { en: "Risod", hi: "रिसोड", mr: "रिसोड" },
            villages: [
              { name: { en: "Risod", hi: "रिसोड", mr: "रिसोड" }, pincode: "444506" },
              { name: { en: "Kalam", hi: "कलम", mr: "कलम" }, pincode: "444506" },
              { name: { en: "Shel", hi: "शेल", mr: "शेल" }, pincode: "444506" },
              { name: { en: "Wadegaon", hi: "वडेगाव", mr: "वडेगाव" }, pincode: "444506" }
            ]
          },
          {
            name: { en: "Karanja", hi: "करंजा", mr: "करंजा" },
            villages: [
              { name: { en: "Karanja", hi: "करंजा", mr: "करंजा" }, pincode: "444105" },
              { name: { en: "Mhas", hi: "म्हास", mr: "म्हास" }, pincode: "444105" },
              { name: { en: "Kawath", hi: "कावठ", mr: "कावठ" }, pincode: "444105" },
              { name: { en: "Hingni", hi: "हिंगणी", mr: "हिंगणी" }, pincode: "444105" }
            ]
          },
          {
            name: { en: "Mangrulpir", hi: "मंग्रुलपीर", mr: "मंग्रुळपीर" },
            villages: [
              { name: { en: "Mangrulpir", hi: "मंग्रुलपीर", mr: "मंग्रुळपीर" }, pincode: "444403" },
              { name: { en: "Pangri", hi: "पांगरी", mr: "पांगरी" }, pincode: "444403" },
              { name: { en: "Warud", hi: "वरुड", mr: "वरुड" }, pincode: "444403" },
              { name: { en: "Jamb", hi: "जांब", mr: "जांब" }, pincode: "444403" }
            ]
          },
        ]
      },

      // ── Bhandara ──────────────────────────────────────────
      {
        name: { en: "Bhandara", hi: "भंडारा", mr: "भंडारा" },
        tehsils: [
          {
            name: { en: "Bhandara", hi: "भंडारा", mr: "भंडारा" },
            villages: [
              { name: { en: "Bhandara City", hi: "भंडारा शहर", mr: "भंडारा शहर" }, pincode: "441904" },
              { name: { en: "Tumsar", hi: "तुमसर", mr: "तुमसर" }, pincode: "441912" },
              { name: { en: "Pauni", hi: "पावनी", mr: "पवनी" }, pincode: "441910" },
              { name: { en: "Sakoli", hi: "साकोली", mr: "साकोली" }, pincode: "441802" },
              { name: { en: "Mohadi", hi: "मोहाडी", mr: "मोहाडी" }, pincode: "441906" },
              { name: { en: "Lakhani", hi: "लखनी", mr: "लखनी" }, pincode: "441904" }
            ]
          },
          {
            name: { en: "Tumsar", hi: "तुमसर", mr: "तुमसर" },
            villages: [
              { name: { en: "Tumsar", hi: "तुमसर", mr: "तुमसर" }, pincode: "441912" },
              { name: { en: "Pauni", hi: "पावनी", mr: "पवनी" }, pincode: "441910" },
              { name: { en: "Bhoura", hi: "भोरा", mr: "भोरा" }, pincode: "441912" },
              { name: { en: "Makardhwaj", hi: "मकरध्वज", mr: "मकरध्वज" }, pincode: "441912" }
            ]
          },
          {
            name: { en: "Sakoli", hi: "साकोली", mr: "साकोली" },
            villages: [
              { name: { en: "Sakoli", hi: "साकोली", mr: "साकोली" }, pincode: "441802" },
              { name: { en: "Bez", hi: "बेळ", mr: "बेळ" }, pincode: "441802" },
              { name: { en: "Khandsa", hi: "खंडसा", mr: "खंडसा" }, pincode: "441802" },
              { name: { en: "Sawangi", hi: "सावंगी", mr: "सावंगी" }, pincode: "441802" }
            ]
          },
          {
            name: { en: "Mohadi", hi: "मोहाडी", mr: "मोहाडी" },
            villages: [
              { name: { en: "Mohadi", hi: "मोहाडी", mr: "मोहाडी" }, pincode: "441906" },
              { name: { en: "Pimparla", hi: "पिंपरळा", mr: "पिंपरळा" }, pincode: "441906" },
              { name: { en: "Nakrapet", hi: "नाक्रापेत", mr: "नाक्रापेत" }, pincode: "441906" },
              { name: { en: "Nandapc", hi: "नांदपूर", mr: "नांदपूर" }, pincode: "441906" }
            ]
          },
        ]
      },

      // ── Buldhana ───────────────────────────────────────────
      {
        name: { en: "Buldhana", hi: "बुलढाणा", mr: "बुलढाणा" },
        tehsils: [
          {
            name: { en: "Buldhana", hi: "बुलढाणा", mr: "बुलढाणा" },
            villages: [
              { name: { en: "Buldhana City", hi: "बुलढाणा शहर", mr: "बुलढाणा शहर" }, pincode: "443001" },
              { name: { en: "Dhad", hi: "ढाड", mr: "ढाड" }, pincode: "443001" },
              { name: { en: "Wadegaon", hi: "वडेगाव", mr: "वडेगाव" }, pincode: "443001" },
              { name: { en: "Pishore", hi: "पिशोरे", mr: "पिशोरे" }, pincode: "443001" },
              { name: { en: "Bibi", hi: "बिबी", mr: "बिबी" }, pincode: "443001" }
            ]
          },
          {
            name: { en: "Chikhli", hi: "चिकली", mr: "चिकली" },
            villages: [
              { name: { en: "Chikhli", hi: "चिकली", mr: "चिकली" }, pincode: "443201" },
              { name: { en: "Adgaon", hi: "आडगाव", mr: "आडगाव" }, pincode: "443201" },
              { name: { en: "Dongaon", hi: "डोंगाव", mr: "डोंगाव" }, pincode: "443201" },
              { name: { en: "Kakarda", hi: "काकर्डा", mr: "काकर्डा" }, pincode: "443201" },
              { name: { en: "Shelsur", hi: "शेलसूर", mr: "शेलसूर" }, pincode: "443201" }
            ]
          },
          {
            name: { en: "Deulgaon Raja", hi: "देउलगाव राजा", mr: "देउलगाव राजा" },
            villages: [
              { name: { en: "Deulgaon Raja", hi: "देउलगाव राजा", mr: "देउलगाव राजा" }, pincode: "443204" },
              { name: { en: "Deulgaon Mahi", hi: "देउलगाव माही", mr: "देउलगाव माही" }, pincode: "443204" },
              { name: { en: "Gajarkhand", hi: "गजरखंड", mr: "गजरखंड" }, pincode: "443204" },
              { name: { en: "Wadner", hi: "वाडनेर", mr: "वाडनेर" }, pincode: "443204" }
            ]
          },
          {
            name: { en: "Jalgaon", hi: "जळगाव", mr: "जळगाव" },
            villages: [
              { name: { en: "Jalgaon", hi: "जळगाव", mr: "जळगाव" }, pincode: "443402" },
              { name: { en: "Jamod", hi: "जामोद", mr: "जामोद" }, pincode: "443402" },
              { name: { en: "Sangrampur", hi: "संग्रामपुर", mr: "संग्रामपुर" }, pincode: "443402" },
              { name: { en: "Shirud", hi: "शिरूड", mr: "शिरूड" }, pincode: "443402" }
            ]
          },
          {
            name: { en: "Khamgaon", hi: "खामगाव", mr: "खामगाव" },
            villages: [
              { name: { en: "Khamgaon", hi: "खामगाव", mr: "खामगाव" }, pincode: "444303" },
              { name: { en: "Pimpalgaon", hi: "पिंपळगाव", mr: "पिंपळगाव" }, pincode: "444303" },
              { name: { en: "Waranga", hi: "वरंगा", mr: "वरंगा" }, pincode: "444303" },
              { name: { en: "Bhokardan", hi: "भोकरदन", mr: "भोकरदन" }, pincode: "444303" }
            ]
          },
          {
            name: { en: "Lonar", hi: "लोणार", mr: "लोणार" },
            villages: [
              { name: { en: "Lonar", hi: "लोणार", mr: "लोणार" }, pincode: "443106" },
              { name: { en: "Gawandargaon", hi: "गवंदारगाव", mr: "गवंदारगाव" }, pincode: "443106" },
              { name: { en: "Mahmoodpur", hi: "महमूदपुर", mr: "महमूदपूर" }, pincode: "443106" }
            ]
          },
          {
            name: { en: "Malkapur", hi: "माल्कापुर", mr: "माल्कापुर" },
            villages: [
              { name: { en: "Malkapur", hi: "माल्कापुर", mr: "माल्कापुर" }, pincode: "443101" },
              { name: { en: "Khadki", hi: "खडकी", mr: "खडकी" }, pincode: "443101" },
              { name: { en: "MIDC Area", hi: "एमआयडीसी एरिया", mr: "एमआयडीसी एरिया" }, pincode: "443101" }
            ]
          },
          {
            name: { en: "Mehkar", hi: "मेहकर", mr: "मेहकर" },
            villages: [
              { name: { en: "Mehkar", hi: "मेहकर", mr: "मेहकर" }, pincode: "445303" },
              { name: { en: "Dhanora", hi: "धनोरा", mr: "धनोरा" }, pincode: "445303" },
              { name: { en: "Khed", hi: "खेड", mr: "खेड" }, pincode: "445303" },
              { name: { en: "Belra", hi: "बेलरा", mr: "बेलरा" }, pincode: "445303" }
            ]
          },
          {
            name: { en: "Motala", hi: "मोताला", mr: "मोताला" },
            villages: [
              { name: { en: "Motala", hi: "मोताला", mr: "मोताला" }, pincode: "443105" },
              { name: { en: "Malkapur", hi: "माल्कापुर", mr: "माल्कापुर" }, pincode: "443105" },
              { name: { en: "Nandura", hi: "नंदुरा", mr: "नंदुरा" }, pincode: "443105" }
            ]
          },
          {
            name: { en: "Nandura", hi: "नंदुरा", mr: "नंदुरा" },
            villages: [
              { name: { en: "Nandura", hi: "नंदुरा", mr: "नंदुरा" }, pincode: "443102" },
              { name: { en: "Bibi", hi: "बिबी", mr: "बिबी" }, pincode: "443102" },
              { name: { en: "Shivar", hi: "शिवर", mr: "शिवर" }, pincode: "443102" }
            ]
          },
          {
            name: { en: "Nuapada", hi: "नुआपाडा", mr: "नुआपाडा" },
            villages: [
              { name: { en: "Nuapada", hi: "नुआपाडा", mr: "नुआपाडा" }, pincode: "443104" },
              { name: { en: "Wasadi", hi: "वसडी", mr: "वसडी" }, pincode: "443104" },
              { name: { en: "Sarola", hi: "सरोळा", mr: "सरोळा" }, pincode: "443104" }
            ]
          },
          {
            name: { en: "Saval", hi: "सावल", mr: "सावल" },
            villages: [
              { name: { en: "Saval", hi: "सावल", mr: "सावल" }, pincode: "443203" },
              { name: { en: "Wadner Bhuyang", hi: "वाडनेर भुयंग", mr: "वाडनेर भुयंग" }, pincode: "443203" }
            ]
          },
          {
            name: { en: "Shegaon", hi: "शेगाव", mr: "शेगाव" },
            villages: [
              { name: { en: "Shegaon", hi: "शेगाव", mr: "शेगाव" }, pincode: "444203" },
              { name: { en: "Abegaon", hi: "आबेगाव", mr: "आबेगाव" }, pincode: "444203" },
              { name: { en: "Jambh", hi: "जांभ", mr: "जांभ" }, pincode: "444203" }
            ]
          },
          {
            name: { en: "Sindkhed Raja", hi: "सिंदखेड राजा", mr: "सिंदखेड राजा" },
            villages: [
              { name: { en: "Sindkhed Raja", hi: "सिंदखेड राजा", mr: "सिंदखेड राजा" }, pincode: "443202" },
              { name: { en: "Dhotre", hi: "धोटरे", mr: "धोटरे" }, pincode: "443202" },
              { name: { en: "Kegaon", hi: "केगाव", mr: "केगाव" }, pincode: "443202" }
            ]
          }
        ]
      },

      // ── Chandrapur ────────────────────────────────────────
      {
        name: { en: "Gondia", hi: "गोंदिया", mr: "गोंदिया" },
        tehsils: [
          {
            name: { en: "Gondia", hi: "गोंदिया", mr: "गोंदिया" },
            villages: [
              { name: { en: "Gondia City", hi: "गोंदिया शहर", mr: "गोंदिया शहर" }, pincode: "441601" },
              { name: { en: "Tirora", hi: "तिरोरा", mr: "तिरोडा" }, pincode: "441911" },
              { name: { en: "Amgaon", hi: "आमगाव", mr: "आमगाव" }, pincode: "441902" },
              { name: { en: "Goregaon", hi: "गोरेगाव", mr: "गोरेगाव" }, pincode: "441801" },
              { name: { en: "Deori", hi: "देओरी", mr: "देवरी" }, pincode: "441901" },
              { name: { en: "Sadak", hi: "सडक", mr: "सडक" }, pincode: "441601" }
            ]
          },
          {
            name: { en: "Amgaon", hi: "आमगाव", mr: "आमगाव" },
            villages: [
              { name: { en: "Amgaon", hi: "आमगाव", mr: "आमगाव" }, pincode: "441902" },
              { name: { en: "Chandpur", hi: "चांदपूर", mr: "चांदपूर" }, pincode: "441902" },
              { name: { en: "K为首", hi: "कवई", mr: "कवई" }, pincode: "441902" },
              { name: { en: "Nandpur", hi: "नंदपूर", mr: "नंदपूर" }, pincode: "441902" }
            ]
          },
          {
            name: { en: "Goregaon", hi: "गोरेगाव", mr: "गोरेगाव" },
            villages: [
              { name: { en: "Goregaon", hi: "गोरेगाव", mr: "गोरेगाव" }, pincode: "441801" },
              { name: { en: "Bhendra", hi: "भेंड्रा", mr: "भेंड्रा" }, pincode: "441801" },
              { name: { en: "Ganraj", hi: "गणराज", mr: "गणराज" }, pincode: "441801" },
              { name: { en: "Pindkepar", hi: "पिंडकेपार", mr: "पिंडकेपार" }, pincode: "441801" }
            ]
          },
          {
            name: { en: "Deori", hi: "देओरी", mr: "देवरी" },
            villages: [
              { name: { en: "Deori", hi: "देओरी", mr: "देवरी" }, pincode: "441901" },
              { name: { en: "Pus", hi: "पूस", mr: "पूस" }, pincode: "441901" },
              { name: { en: "Khirai", hi: "खिऱाई", mr: "खिऱाई" }, pincode: "441901" },
              { name: { en: "Mangur", hi: "मांगूर", mr: "मांगूर" }, pincode: "441901" }
            ]
          },
        ]
      },

      // ── Chandrapur ────────────────────────────────────────
      {
        name: { en: "Chandrapur", hi: "चंद्रपुर", mr: "चंद्रपूर" },
        tehsils: [
{
            name: { en: "Chandrapur", hi: "चंद्रपुर", mr: "चंद्रपूर" },
            villages: [
              { name: { en: "Chandrapur City", hi: "चंद्रपुर शहर", mr: "चंद्रपूर शहर" }, pincode: "442401" },
              { name: { en: "Warora", hi: "वरोरा", mr: "वरोरा" }, pincode: "442907" },
              { name: { en: "Ballarpur", hi: "बल्लारपुर", mr: "बल्लारपूर" }, pincode: "442701" },
              { name: { en: "Bramhapuri", hi: "ब्रम्हपुरी", mr: "ब्रह्मपुरी" }, pincode: "441206" },
              { name: { en: "Gadchiroli", hi: "गडचिरोली", mr: "गडचिरोली" }, pincode: "442605" },
              { name: { en: "Rajura", hi: "राजुरा", mr: "राजुरा" }, pincode: "442905" }
            ]
          },
          {
            name: { en: "Ballarpur", hi: "बल्लारपुर", mr: "बल्लारपूर" },
            villages: [
              { name: { en: "Ballarpur", hi: "बल्लारपुर", mr: "बल्लारपूर" }, pincode: "442701" },
              { name: { en: "Kouthan", hi: "कौथान", mr: "कौथान" }, pincode: "442701" },
              { name: { en: "Nalwada", hi: "नळवाडा", mr: "नळवाडा" }, pincode: "442701" },
              { name: { en: "Pombhurna", hi: "पोंभूर्णा", mr: "पोंभूर्णा" }, pincode: "442701" }
            ]
          },
          {
            name: { en: "Gadchiroli", hi: "गडचिरोली", mr: "गडचिरोली" },
            villages: [
              { name: { en: "Gadchiroli", hi: "गडचिरोली", mr: "गडचिरोली" }, pincode: "442605" },
              { name: { en: "Desaiganj", hi: "देसाईगंज", mr: "देसाईगंज" }, pincode: "442605" },
              { name: { en: "Armori", hi: "आरमोरी", mr: "आरमोरी" }, pincode: "442605" },
              { name: { en: "Mul", hi: "मूल", mr: "मूल" }, pincode: "442605" }
            ]
          },
          {
            name: { en: "Rajura", hi: "राजुरा", mr: "राजुरा" },
            villages: [
              { name: { en: "Rajura", hi: "राजुरा", mr: "राजुरा" }, pincode: "442905" },
              { name: { en: "Korpana", hi: "कोरपना", mr: "कोरपना" }, pincode: "442905" },
              { name: { en: "Jiwati", hi: "जिवती", mr: "जिवती" }, pincode: "442905" },
              { name: { en: "Chimur", hi: "चिमूर", mr: "चिमूर" }, pincode: "442905" }
            ]
          },
          {
            name: { en: "Warora", hi: "वरोरा", mr: "वरोरा" },
            villages: [
              { name: { en: "Warora", hi: "वरोरा", mr: "वरोरा" }, pincode: "442907" },
              { name: { en: "Brahmapuri", hi: "ब्रम्हपुरी", mr: "ब्रह्मपुरी" }, pincode: "441206" },
              { name: { en: "Sawali", hi: "सावळी", mr: "सावळी" }, pincode: "442907" },
              { name: { en: "Sakhra", hi: "साखरा", mr: "साखरा" }, pincode: "442907" }
            ]
          },
        ]
      },

      // ── Gadchiroli ────────────────────────────────────────
      {
        name: { en: "Gadchiroli", hi: "गडचिरोली", mr: "गडचिरोली" },
        tehsils: [
          {
            name: { en: "Gadchiroli", hi: "गडचिरोली", mr: "गडचिरोली" },
            villages: [
              { name: { en: "Gadchiroli City", hi: "गडचिरोली शहर", mr: "गडचिरोली शहर" }, pincode: "442605" },
              { name: { en: "Aheri", hi: "आहेरी", mr: "आहेरी" }, pincode: "442705" },
              { name: { en: "Etapalli", hi: "एटापल्ली", mr: "एटापल्ली" }, pincode: "442705" },
              { name: { en: "Desaiganj", hi: "देसाईगंज", mr: "देसाईगंज" }, pincode: "442605" },
              { name: { en: "Armori", hi: "आरमोरी", mr: "आरमोरी" }, pincode: "441208" }
            ]
          },
          {
            name: { en: "Aheri", hi: "आहेरी", mr: "आहेरी" },
            villages: [
              { name: { en: "Aheri", hi: "आहेरी", mr: "आहेरी" }, pincode: "442705" },
              { name: { en: "Bhamragad", hi: "भामरागड", mr: "भामरागड" }, pincode: "442705" },
              { name: { en: "Kawat", hi: "कवाट", mr: "कवाट" }, pincode: "442705" },
              { name: { en: "Markh", hi: "मरक", mr: "मरक" }, pincode: "442705" }
            ]
          },
          {
            name: { en: "Etapalli", hi: "एटापल्ली", mr: "एटापल्ली" },
            villages: [
              { name: { en: "Etapalli", hi: "एटापल्ली", mr: "एटापल्ली" }, pincode: "442705" },
              { name: { en: "Bhamragad", hi: "भामरागड", mr: "भामरागड" }, pincode: "442705" },
              { name: { en: "Goya", hi: "गोया", mr: "गोया" }, pincode: "442705" },
              { name: { en: "H才会", hi: "हरक", mr: "हरक" }, pincode: "442705" }
            ]
          },
        ]
      },

      // ── Pune ──────────────────────────────────────────────
      {
        name: { en: "Pune", hi: "पुणे", mr: "पुणे" },
        tehsils: [
          {
            name: { en: "Haveli", hi: "हवेली", mr: "हवेली" },
            villages: [
              { name: { en: "Wagholi", hi: "वाघोली", mr: "वाघोली" }, pincode: "412207" },
              { name: { en: "Hadapsar", hi: "हडपसर", mr: "हडपसर" }, pincode: "411028" },
              { name: { en: "Kharadi", hi: "खराडी", mr: "खराडी" }, pincode: "411014" },
              { name: { en: "Manjri", hi: "मांजरी", mr: "मांजरी" }, pincode: "412307" },
              { name: { en: "Lohegaon", hi: "लोहेगाव", mr: "लोहेगाव" }, pincode: "411047" },
              { name: { en: "Mundhwa", hi: "मुंधवा", mr: "मुंधवा" }, pincode: "411036" },
              { name: { en: "Wanowrie", hi: "वणवणी", mr: "वणवणी" }, pincode: "411040" },
              { name: { en: "Ghorpadi", hi: "घोरपडी", mr: "घोरपडी" }, pincode: "411001" },
              { name: { en: "Fatimanagar", hi: "फातिमानगर", mr: "फातिमानगर" }, pincode: "411001" },
              { name: { en: "Sasoon Road", hi: "सासून रोड", mr: "सासून रोड" }, pincode: "411001" },
              { name: { en: "Camp", hi: "कॅम्प", mr: "कॅम्प" }, pincode: "411001" },
              { name: { en: "Yerawada", hi: "यरवडा", mr: "यरवडा" }, pincode: "411006" },
              { name: { en: "Kalas", hi: "कळस", mr: "कळस" }, pincode: "411015" },
              { name: { en: "Awhalwadi", hi: "अहलवाडी", mr: "अहलवाडी" }, pincode: "412207" },
              { name: { en: "Pisoli", hi: "पिसोळी", mr: "पिसोळी" }, pincode: "411028" },
              { name: { en: "Tukaram Nagar", hi: "तुकाराम नगर", mr: "तुकाराम नगर" }, pincode: "411014" }
            ]
          },
          {
            name: { en: "Mulshi", hi: "मुळशी", mr: "मुळशी" },
            villages: [
              { name: { en: "Hinjawadi", hi: "हिंजेवाड़ी", mr: "हिंजवडी" }, pincode: "411057" },
              { name: { en: "Pirangut", hi: "पिरंगुट", mr: "पिरंगुट" }, pincode: "412115" },
              { name: { en: "Lavale", hi: "लावले", mr: "लावळे" }, pincode: "412115" }
            ]
          },
          {
            name: { en: "Pune City", hi: "पुणे शहर", mr: "पुणे शहर" },
            villages: [
              { name: { en: "Shivajinagar", hi: "शिवाजीनगर", mr: "शिवाजीनगर" }, pincode: "411005" },
              { name: { en: "Deccan", hi: "डेक्कन", mr: "डेक्कन" }, pincode: "411004" },
              { name: { en: "Kothrud", hi: "कोथरूड", mr: "कोथरूड" }, pincode: "411038" },
              { name: { en: "Baner", hi: "बाणेर", mr: "बाणेर" }, pincode: "411045" },
              { name: { en: "Aundh", hi: "औंध", mr: "औंध" }, pincode: "411007" }
            ]
          },
          {
            name: { en: "Khed", hi: "खेड", mr: "खेड" },
            villages: [
              { name: { en: "Chakan", hi: "चाकण", mr: "चाकण" }, pincode: "410501" },
              { name: { en: "Rajgurunagar", hi: "राजगुरुनगर", mr: "राजगुरुनगर" }, pincode: "410505" }
            ]
          },
          {
            name: { en: "Shirur", hi: "शिरूर", mr: "शिरूर" },
            villages: [
              { name: { en: "Shirur", hi: "शिरूर", mr: "शिरूर" }, pincode: "412210" },
              { name: { en: "Ranjangaon", hi: "रांजणगाव", mr: "रांजणगाव" }, pincode: "412220" },
              { name: { en: "Shirur", hi: "शिरूर", mr: "शिरूर" }, pincode: "412210" },
              { name: { en: "Kardequ", hi: "करडेक", mr: "करडेक" }, pincode: "412210" },
              { name: { en: "Padoshahar", hi: "पडोशाहर", mr: "पडोशाहर" }, pincode: "412210" }
            ]
          },
          {
            name: { en: "Daund", hi: "दौंड", mr: "दौंड" },
            villages: [
              { name: { en: "Daund", hi: "दौंड", mr: "दौंड" }, pincode: "413801" },
              { name: { en: "Karmala", hi: "करमाळा", mr: "करमाळा" }, pincode: "413802" },
              { name: { en: "Indapur", hi: "इंदापुर", mr: "इंदापूर" }, pincode: "413103" },
              { name: { en: "Malegaon", hi: "मालेगाव", mr: "मालेगाव" }, pincode: "413802" },
              { name: { en: "Navi Peth", hi: "नवी पेठ", mr: "नवी पेठ" }, pincode: "413801" },
              { name: { en: "Kurkumbh", hi: "कुरकुम्भ", mr: "कुरकुम्भ" }, pincode: "413802" }
            ]
          },
          {
            name: { en: "Baramati", hi: "बारामती", mr: "बारामती" },
            villages: [
              { name: { en: "Baramati", hi: "बारामती", mr: "बारामती" }, pincode: "413102" },
              { name: { en: "Indapur", hi: "इंदापुर", mr: "इंदापूर" }, pincode: "413106" }
            ]
          },
          {
            name: { en: "Bhor", hi: "भोर", mr: "भोर" },
            villages: [
              { name: { en: "Bhor", hi: "भोर", mr: "भोर" }, pincode: "412206" }
            ]
          },
          {
            name: { en: "Junnar", hi: "जुन्नर", mr: "जुन्नर" },
            villages: [
              { name: { en: "Junnar", hi: "जुन्नर", mr: "जुन्नर" }, pincode: "410502" },
              { name: { en: "Otur", hi: "ओतूर", mr: "ओतूर" }, pincode: "410504" }
            ]
          },
          {
            name: { en: "Ambegaon", hi: "आंबेगाव", mr: "आंबेगाव" },
            villages: [
              { name: { en: "Ghodegaon", hi: "घोडेगाव", mr: "घोडेगाव" }, pincode: "410503" }
            ]
          },
          {
            name: { en: "Maval", hi: "मावळ", mr: "मावळ" },
            villages: [
              { name: { en: "Talegaon Dabhade", hi: "तळेगाव दाभाडे", mr: "तळेगाव दाभाडे" }, pincode: "410506" },
              { name: { en: "Vadgaon Maval", hi: "वडगाव मावळ", mr: "वडगाव मावळ" }, pincode: "410507" }
            ]
          },
          {
            name: { en: "Purandar", hi: "पुरंदर", mr: "पुरंदर" },
            villages: [
              { name: { en: "Saswad", hi: "सासवड", mr: "सासवड" }, pincode: "412301" },
              { name: { en: "Jejuri", hi: "जेजुरी", mr: "जेजुरी" }, pincode: "412303" }
            ]
          },
          {
            name: { en: "Velhe", hi: "वेल्हे", mr: "वेल्हे" },
            villages: [
              { name: { en: "Velhe", hi: "वेल्हे", mr: "वेल्हे" }, pincode: "412212" }
            ]
          }
        ]
      },

      // ── Nashik ────────────────────────────────────────────
      {
        name: { en: "Nashik", hi: "नाशिक", mr: "नाशिक" },
        tehsils: [
          {
            name: { en: "Nashik", hi: "नाशिक", mr: "नाशिक" },
            villages: [
              { name: { en: "Nashik City", hi: "नाशिक शहर", mr: "नाशिक शहर" }, pincode: "422001" },
              { name: { en: "Deolali", hi: "देवलाली", mr: "देवळाली" }, pincode: "422401" },
              { name: { en: "Gangapur", hi: "गंगापुर", mr: "गंगापूर" }, pincode: "422222" },
              { name: { en: "Meri", hi: "मेरी", mr: "मेरी" }, pincode: "422001" },
              { name: { en: "Panchavati", hi: "पंचवटी", mr: "पंचवटी" }, pincode: "422003" },
              { name: { en: "Nashik Road", hi: "नाशिक रोड", mr: "नाशिक रोड" }, pincode: "422101" },
              { name: { en: "Cidco", hi: "सिडको", mr: "सिडको" }, pincode: "422008" },
              { name: { en: "Govind Nagar", hi: "गोविंद नगर", mr: "गोविंद नगर" }, pincode: "422009" },
              { name: { en: "Sharanpur", hi: "शारदापूर", mr: "शारदापूर" }, pincode: "422002" },
              { name: { en: "Canada Corner", hi: "कॅनडा कॉर्नर", mr: "कॅनडा कॉर्नर" }, pincode: "422002" },
              { name: { en: "Nashikgaon", hi: "नाशिकगाव", mr: "नाशिकगाव" }, pincode: "422101" }
            ]
          },
          {
            name: { en: "Malegaon", hi: "मालेगाव", mr: "मालेगाव" },
            villages: [
              { name: { en: "Malegaon City", hi: "मालेगाव शहर", mr: "मालेगाव शहर" }, pincode: "423203" },
              { name: { en: "Malegaon Camp", hi: "मालेगाव कॅम्प", mr: "मालेगाव कॅम्प" }, pincode: "423105" },
              { name: { en: "Nandgaon", hi: "नंदगाव", mr: "नंदगाव" }, pincode: "423106" },
              { name: { en: "Khadka", hi: "खडका", mr: "खडका" }, pincode: "423203" },
              { name: { en: "Dahidi", hi: "दाहिडी", mr: "दाहिडी" }, pincode: "423108" },
              { name: { en: "Borpe", hi: "बोरपे", mr: "बोरपे" }, pincode: "423203" },
              { name: { en: "Pimpalgaon", hi: "पिंपळगाव", mr: "पिंपळगाव" }, pincode: "423106" }
            ]
          },
          {
            name: { en: "Manmad", hi: "मनमद", mr: "मनमद" },
            villages: [
              { name: { en: "Manmad", hi: "मनमद", mr: "मनमद" }, pincode: "423104" },
              { name: { en: "Khamgaon", hi: "खामगाव", mr: "खामगाव" }, pincode: "423104" },
              { name: { en: "Lashkar", hi: "लश्कर", mr: "लश्कर" }, pincode: "423104" },
              { name: { en: "Dongaon", hi: "डोंगाव", mr: "डोंगाव" }, pincode: "423104" },
              { name: { en: "Nandgaonschool", hi: "नंदगाव स्कूल", mr: "नंदगाव स्कूल" }, pincode: "423106" }
            ]
          },
          {
            name: { en: "Igatpuri", hi: "इगतपुरी", mr: "इगतपुरी" },
            villages: [
              { name: { en: "Igatpuri", hi: "इगतपुरी", mr: "इगतपुरी" }, pincode: "422403" },
              { name: { en: "Ghoti", hi: "घोटी", mr: "घोटी" }, pincode: "422402" }
            ]
          },
          {
            name: { en: "Sinnar", hi: "सिन्नर", mr: "सिन्नर" },
            villages: [
              { name: { en: "Sinnar", hi: "सिन्नर", mr: "सिन्नर" }, pincode: "422103" }
            ]
          },
          {
            name: { en: "Niphad", hi: "निफाड", mr: "निफाड" },
            villages: [
              { name: { en: "Niphad", hi: "निफाड", mr: "निफाड" }, pincode: "422303" },
              { name: { en: "Lasalgaon", hi: "लासलगाव", mr: "लासलगाव" }, pincode: "422306" }
            ]
          },
          {
            name: { en: "Dindori", hi: "डिंडोरी", mr: "डिंडोरी" },
            villages: [
              { name: { en: "Dindori", hi: "डिंडोरी", mr: "डिंडोरी" }, pincode: "422202" }
            ]
          },
          {
            name: { en: "Chandwad", hi: "चांदवड", mr: "चांदवड" },
            villages: [
              { name: { en: "Chandwad", hi: "चांदवड", mr: "चांदवड" }, pincode: "423101" }
            ]
          },
          {
            name: { en: "Yeola", hi: "येओला", mr: "येवला" },
            villages: [
              { name: { en: "Yeola", hi: "येओला", mr: "येवला" }, pincode: "423401" }
            ]
          },
          {
            name: { en: "Baglan", hi: "बागलान", mr: "बागलाण" },
            villages: [
              { name: { en: "Satana", hi: "सटाणा", mr: "सटाणा" }, pincode: "423301" }
            ]
          },
          {
            name: { en: "Kalwan", hi: "कळवण", mr: "कळवण" },
            villages: [
              { name: { en: "Kalwan", hi: "कळवण", mr: "कळवण" }, pincode: "423501" }
            ]
          },
          {
            name: { en: "Surgana", hi: "सुरगाणा", mr: "सुरगाणा" },
            villages: [
              { name: { en: "Surgana", hi: "सुरगाणा", mr: "सुरगाणा" }, pincode: "422211" }
            ]
          },
          {
            name: { en: "Peth", hi: "पेठ", mr: "पेठ" },
            villages: [
              { name: { en: "Peth", hi: "पेठ", mr: "पेठ" }, pincode: "422208" }
            ]
          },
          {
            name: { en: "Trimbakeshwar", hi: "त्र्यंबकेश्वर", mr: "त्र्यंबकेश्वर" },
            villages: [
              { name: { en: "Trimbak", hi: "त्र्यंबक", mr: "त्र्यंबक" }, pincode: "422212" }
            ]
          }
        ]
      },

      // ── Aurangabad (Chhatrapati Sambhajinagar) ────────────
      {
        name: { en: "Aurangabad", hi: "औरंगाबाद", mr: "औरंगाबाद" },
        tehsils: [
          {
            name: { en: "Aurangabad", hi: "औरंगाबाद", mr: "औरंगाबाद" },
            villages: [
              { name: { en: "Aurangabad City", hi: "औरंगाबाद शहर", mr: "औरंगाबाद शहर" }, pincode: "431001" },
              { name: { en: "Cidco", hi: "सिडको", mr: "सिडको" }, pincode: "431003" },
              { name: { en: "Garkheda", hi: "गारखेडा", mr: "गारखेडा" }, pincode: "431009" }
            ]
          },
          {
            name: { en: "Paithan", hi: "पैठण", mr: "पैठण" },
            villages: [
              { name: { en: "Paithan", hi: "पैठण", mr: "पैठण" }, pincode: "431107" }
            ]
          },
          {
            name: { en: "Gangapur", hi: "गंगापुर", mr: "गंगापूर" },
            villages: [
              { name: { en: "Gangapur", hi: "गंगापुर", mr: "गंगापूर" }, pincode: "431109" }
            ]
          },
          {
            name: { en: "Vaijapur", hi: "वैजापुर", mr: "वैजापूर" },
            villages: [
              { name: { en: "Vaijapur", hi: "वैजापुर", mr: "वैजापूर" }, pincode: "423701" }
            ]
          },
          {
            name: { en: "Sillod", hi: "सिल्लोड", mr: "सिल्लोड" },
            villages: [
              { name: { en: "Sillod", hi: "सिल्लोड", mr: "सिल्लोड" }, pincode: "431112" }
            ]
          },
          {
            name: { en: "Soygaon", hi: "सोयगाव", mr: "सोयगाव" },
            villages: [
              { name: { en: "Soygaon", hi: "सोयगाव", mr: "सोयगाव" }, pincode: "431113" }
            ]
          },
          {
            name: { en: "Phulambri", hi: "फुलंब्री", mr: "फुलंब्री" },
            villages: [
              { name: { en: "Phulambri", hi: "फुलंब्री", mr: "फुलंब्री" }, pincode: "431111" }
            ]
          },
          {
            name: { en: "Kannad", hi: "कन्नड", mr: "कन्नड" },
            villages: [
              { name: { en: "Kannad", hi: "कन्नड", mr: "कन्नड" }, pincode: "431103" }
            ]
          },
          {
            name: { en: "Khultabad", hi: "खुल्ताबाद", mr: "खुल्ताबाद" },
            villages: [
              { name: { en: "Khultabad", hi: "खुल्ताबाद", mr: "खुल्ताबाद" }, pincode: "431101" }
            ]
          }
        ]
      },

      // ── Jalna ─────────────────────────────────────────────
      {
        name: { en: "Jalna", hi: "जालना", mr: "जालना" },
        tehsils: [
          {
            name: { en: "Jalna", hi: "जालना", mr: "जालना" },
            villages: [
              { name: { en: "Jalna City", hi: "जालना शहर", mr: "जालना शहर" }, pincode: "431203" },
              { name: { en: "Ambad", hi: "अंबड", mr: "अंबड" }, pincode: "431204" }
            ]
          },
          {
            name: { en: "Partur", hi: "परतुर", mr: "परतूर" },
            villages: [
              { name: { en: "Partur", hi: "परतुर", mr: "परतूर" }, pincode: "431501" }
            ]
          },
          {
            name: { en: "Bhokardan", hi: "भोकरदन", mr: "भोकरदन" },
            villages: [
              { name: { en: "Bhokardan", hi: "भोकरदन", mr: "भोकरदन" }, pincode: "431114" }
            ]
          },
          {
            name: { en: "Jafrabad", hi: "जाफराबाद", mr: "जाफराबाद" },
            villages: [
              { name: { en: "Jafrabad", hi: "जाफराबाद", mr: "जाफराबाद" }, pincode: "431206" }
            ]
          }
        ]
      },

      // ── Nanded ────────────────────────────────────────────
      {
        name: { en: "Nanded", hi: "नांदेड", mr: "नांदेड" },
        tehsils: [
          {
            name: { en: "Nanded", hi: "नांदेड", mr: "नांदेड" },
            villages: [
              { name: { en: "Nanded City", hi: "नांदेड शहर", mr: "नांदेड शहर" }, pincode: "431601" },
              { name: { en: "Vazirabad", hi: "वझिराबाद", mr: "वझिराबाद" }, pincode: "431601" },
              { name: { en: "MIDC", hi: "एमआयडीसी", mr: "एमआयडीसी" }, pincode: "431601" },
              { name: { en: "Shivaji Nagar", hi: "शिवाजी नगर", mr: "शिवाजी नगर" }, pincode: "431601" },
              { name: { en: "Gurudwara", hi: "गुरुद्वारा", mr: "गुरुद्वारा" }, pincode: "431601" },
              { name: { en: "Sarola", hi: "सरोळ", mr: "सरोळ" }, pincode: "431601" }
            ]
          },
          {
            name: { en: "Biloli", hi: "बिलोली", mr: "बिलोली" },
            villages: [
              { name: { en: "Biloli", hi: "बिलोली", mr: "बिलोली" }, pincode: "431702" },
              { name: { en: "Chikhli", hi: "चिखली", mr: "चिखली" }, pincode: "431702" },
              { name: { en: "Khandar", hi: "खांदर", mr: "खांदर" }, pincode: "431702" },
              { name: { en: "Sawargaon", hi: "सावरगाव", mr: "सावरगाव" }, pincode: "431702" }
            ]
          },
          {
            name: { en: "Deglur", hi: "देगलूर", mr: "देगलूर" },
            villages: [
              { name: { en: "Deglur", hi: "देगलूर", mr: "देगलूर" }, pincode: "431717" },
              { name: { en: "Tembhurni", hi: "तेम्भूर्णी", mr: "तेम्भूर्णी" }, pincode: "431717" },
              { name: { en: "Gadga", hi: "गडगा", mr: "गडगा" }, pincode: "431717" },
              { name: { en: "Mangrul", hi: "मांगरूळ", mr: "मांगरूळ" }, pincode: "431717" }
            ]
          },
          {
            name: { en: "Mukhed", hi: "मुखेड", mr: "मुखेड" },
            villages: [
              { name: { en: "Mukhed", hi: "मुखेड", mr: "मुखेड" }, pincode: "431715" },
              { name: { en: "Renapur", hi: "रेनापूर", mr: "रेनापूर" }, pincode: "431715" },
              { name: { en: "Waghala", hi: "वाघळा", mr: "वाघळा" }, pincode: "431715" },
              { name: { en: "Digha", hi: "दिघा", mr: "दिघा" }, pincode: "431715" }
            ]
          },
          {
            name: { en: "Dharmabad", hi: "धर्माबाद", mr: "धर्माबाद" },
            villages: [
              { name: { en: "Dharmabad", hi: "धर्माबाद", mr: "धर्माबाद" }, pincode: "431704" },
              { name: { en: "Kautha", hi: "कौठा", mr: "कौठा" }, pincode: "431704" },
              { name: { en: "Shyam", hi: "श्याम", mr: "श्याम" }, pincode: "431704" },
              { name: { en: "Wathar", hi: "वाठार", mr: "वाठार" }, pincode: "431704" }
            ]
          },
          {
            name: { en: "Hadgaon", hi: "हदगाव", mr: "हदगाव" },
            villages: [
              { name: { en: "Hadgaon", hi: "हदगाव", mr: "हदगाव" }, pincode: "431712" },
              { name: { en: "Kupti", hi: "कुपती", mr: "कुपती" }, pincode: "431712" },
              { name: { en: "Mau", hi: "मौ", mr: "मौ" }, pincode: "431712" },
              { name: { en: "Sawali", hi: "सावळी", mr: "सावळी" }, pincode: "431712" }
            ]
          },
          {
            name: { en: "Loha", hi: "लोणा", mr: "लोणा" },
            villages: [
              { name: { en: "Loha", hi: "लोणा", mr: "लोणा" }, pincode: "431708" },
              { name: { en: "Kandhar", hi: "कांधर", mr: "कांधर" }, pincode: "431708" },
              { name: { en: "Dongargaon", hi: "डोंगरगाव", mr: "डोंगरगाव" }, pincode: "431708" },
              { name: { en: "Halda", hi: "हळदा", mr: "हळदा" }, pincode: "431708" }
            ]
          },
          {
            name: { en: "Kandhar", hi: "कांधर", mr: "कांधर" },
            villages: [
              { name: { en: "Kandhar", hi: "कांधर", mr: "कांधर" }, pincode: "431714" },
              { name: { en: "Bhokar", hi: "भोकर", mr: "भोकर" }, pincode: "431714" },
              { name: { en: "Ardhapur", hi: "अर्धापूर", mr: "अर्धापूर" }, pincode: "431714" },
              { name: { en: "PilODurga", hi: "पिलोडुर्गा", mr: "पिलोडुर्गा" }, pincode: "431714" }
            ]
          },
        ]
      },

      // ── Latur ─────────────────────────────────────────────
      {
        name: { en: "Latur", hi: "लातूर", mr: "लातूर" },
        tehsils: [
          {
            name: { en: "Latur", hi: "लातूर", mr: "लातूर" },
            villages: [
              { name: { en: "Latur City", hi: "लातूर शहर", mr: "लातूर शहर" }, pincode: "413512" },
              { name: { en: "MIDC", hi: "एमआयडीसी", mr: "एमआयडीसी" }, pincode: "413512" },
              { name: { en: "Ausa", hi: "औसा", mr: "औसा" }, pincode: "413520" },
              { name: { en: "Bhoom", hi: "भूम", mr: "भूम" }, pincode: "413504" },
              { name: { en: "Killar", hi: "किल्लार", mr: "किल्लार" }, pincode: "413512" },
              { name: { en: "Makhtmalke", hi: "मखतमल्के", mr: "मखतमल्के" }, pincode: "413512" }
            ]
          },
          {
            name: { en: "Udgir", hi: "उदगीर", mr: "उदगीर" },
            villages: [
              { name: { en: "Udgir", hi: "उदगीर", mr: "उदगीर" }, pincode: "413517" },
              { name: { en: "Bidar", hi: "बीदर", mr: "बीदर" }, pincode: "413517" },
              { name: { en: "Dhanegaon", hi: "धानेगाव", mr: "धानेगाव" }, pincode: "413517" },
              { name: { en: "Hiwra", hi: "हिवरा", mr: "हिवरा" }, pincode: "413517" },
              { name: { en: "Kundal", hi: "कुंडळ", mr: "कुंडळ" }, pincode: "413517" }
            ]
          },
          {
            name: { en: "Nilanga", hi: "निलंगा", mr: "निलंगा" },
            villages: [
              { name: { en: "Nilanga", hi: "निलंगा", mr: "निलंगा" }, pincode: "413521" },
              { name: { en: "N原始", hi: "नांदेड", mr: "नांदेड" }, pincode: "413521" },
              { name: { en: "Kalam", hi: "कलम", mr: "कलम" }, pincode: "413521" },
              { name: { en: "Shirshad", hi: "शिरशहद", mr: "शिरशहद" }, pincode: "413521" },
              { name: { en: "Wadhawala", hi: "वढवाला", mr: "वढवाला" }, pincode: "413521" }
            ]
          },
          {
            name: { en: "Chakur", hi: "चाकूर", mr: "चाकूर" },
            villages: [
              { name: { en: "Chakur", hi: "चाकूर", mr: "चाकूर" }, pincode: "413515" },
              { name: { en: "Deoni", hi: "देओनी", mr: "देओनी" }, pincode: "413515" },
              { name: { en: "Jalkot", hi: "जळकोट", mr: "जळकोट" }, pincode: "413515" },
              { name: { en: "Shirsup", hi: "शिरशुप", mr: "शिरशुप" }, pincode: "413515" }
            ]
          },
          {
            name: { en: "Ahmedpur", hi: "अहमदपुर", mr: "अहमदपूर" },
            villages: [
              { name: { en: "Ahmedpur", hi: "अहमदपुर", mr: "अहमदपूर" }, pincode: "413515" },
              { name: { en: "Khadka", hi: "खडका", mr: "खडका" }, pincode: "413515" },
              { name: { en: "Mangrul", hi: "मांगरूळ", mr: "मांगरूळ" }, pincode: "413515" },
              { name: { en: "Sawari", hi: "सावरी", mr: "सावरी" }, pincode: "413515" },
              { name: { en: "Wathar", hi: "वाठार", mr: "वाठार" }, pincode: "413515" }
            ]
          },
          {
            name: { en: "Ausa", hi: "औसा", mr: "औसा" },
            villages: [
              { name: { en: "Ausa", hi: "औसा", mr: "औसा" }, pincode: "413520" },
              { name: { en: "Bhoom", hi: "भूम", mr: "भूम" }, pincode: "413520" },
              { name: { en: "Lohara", hi: "लोहारा", mr: "लोहारा" }, pincode: "413520" },
              { name: { en: "Madans", hi: "मदंस", mr: "मदंस" }, pincode: "413520" }
            ]
          },
        ]
      },

      // ── Osmanabad ─────────────────────────────────────────
      {
        name: { en: "Osmanabad", hi: "उस्मानाबाद", mr: "उस्मानाबाद" },
        tehsils: [
          {
            name: { en: "Osmanabad", hi: "उस्मानाबाद", mr: "उस्मानाबाद" },
            villages: [
              { name: { en: "Osmanabad City", hi: "उस्मानाबाद शहर", mr: "उस्मानाबाद शहर" }, pincode: "413501" },
              { name: { en: "Tuljapur", hi: "तुळजापूर", mr: "तुळजापूर" }, pincode: "413601" },
              { name: { en: "Murum", hi: "मुरूम", mr: "मुरूम" }, pincode: "413501" },
              { name: { en: "Kwat", hi: "कवट", mr: "कवट" }, pincode: "413501" },
              { name: { en: "Waghd", hi: "वाघड", mr: "वाघड" }, pincode: "413501" }
            ]
          },
          {
            name: { en: "Tuljapur", hi: "तुळजापूर", mr: "तुळजापूर" },
            villages: [
              { name: { en: "Tuljapur", hi: "तुळजापूर", mr: "तुळजापूर" }, pincode: "413601" },
              { name: { en: "Omerga", hi: "उमरगा", mr: "उमरगा" }, pincode: "413606" },
              { name: { en: "Naldurg", hi: "नाळदूर्ग", mr: "नाळदूर्ग" }, pincode: "413601" },
              { name: { en: "Murum", hi: "मुरूम", mr: "मुरूम" }, pincode: "413601" },
              { name: { en: "Khas", hi: "खास", mr: "खास" }, pincode: "413601" }
            ]
          },
          {
            name: { en: "Paranda", hi: "परंडा", mr: "परंडा" },
            villages: [
              { name: { en: "Paranda", hi: "परंडा", mr: "परंडा" }, pincode: "413502" },
              { name: { en: "Akola", hi: "अकोला", mr: "अकोला" }, pincode: "413502" },
              { name: { en: "Gunjoti", hi: "गुंजोटी", mr: "गुंजोटी" }, pincode: "413502" },
              { name: { en: "Korta", hi: "कोरटा", mr: "कोरटा" }, pincode: "413502" }
            ]
          },
          {
            name: { en: "Bhum", hi: "भूम", mr: "भूम" },
            villages: [
              { name: { en: "Bhum", hi: "भूम", mr: "भूम" }, pincode: "413504" },
              { name: { en: "Wadshiv", hi: "वडशिव", mr: "वडशिव" }, pincode: "413504" },
              { name: { en: "Shirshad", hi: "शिरशहद", mr: "शिरशहद" }, pincode: "413504" },
              { name: { en: "Kundl", hi: "कुंडळ", mr: "कुंडळ" }, pincode: "413504" }
            ]
          },
          {
            name: { en: "Kalamb", hi: "कळंब", mr: "कळंब" },
            villages: [
              { name: { en: "Kalamb", hi: "कळंब", mr: "कळंब" }, pincode: "413507" },
              { name: { en: "Lohara", hi: "लोहारा", mr: "लोहारा" }, pincode: "413507" },
              { name: { en: "Yermala", hi: "यरमळ", mr: "यरमळ" }, pincode: "413507" },
              { name: { en: "Pangari", hi: "पांगरी", mr: "पांगरी" }, pincode: "413507" }
            ]
          },
        ]
      },

      // ── Solapur ───────────────────────────────────────────
      {
        name: { en: "Solapur", hi: "सोलापुर", mr: "सोलापूर" },
        tehsils: [
          {
            name: { en: "Solapur North", hi: "सोलापुर उत्तर", mr: "सोलापूर उत्तर" },
            villages: [
              { name: { en: "Solapur City", hi: "सोलापुर शहर", mr: "सोलापूर शहर" }, pincode: "413001" },
              { name: { en: "Market Yard", hi: "मार्केट यार्ड", mr: "मार्केट यार्ड" }, pincode: "413002" },
              { name: { en: "Railway Station", hi: "रेल्वे स्टेशन", mr: "रेल्वे स्टेशन" }, pincode: "413001" },
              { name: { en: "Shankar Nagar", hi: "शंकर नगर", mr: "शंकर नगर" }, pincode: "413001" },
              { name: { en: "Budhwapur", hi: "बुधवापुर", mr: "बुधवापूर" }, pincode: "413001" },
              { name: { en: "Siddheshwar", hi: "सिद्धेश्वर", mr: "सिद्धेश्वर" }, pincode: "413003" },
              { name: { en: "Jule", hi: "जुळे", mr: "जुळे" }, pincode: "413004" },
              { name: { en: "Taware", hi: "तावरे", mr: "तावरे" }, pincode: "413001" }
            ]
          },
          {
            name: { en: "Solapur South", hi: "सोलापुर दक्षिण", mr: "सोलापूर दक्षिण" },
            villages: [
              { name: { en: "Akkalkot", hi: "अक्कलकोट", mr: "अक्कलकोट" }, pincode: "413216" },
              { name: { en: "Mangalwedha", hi: "मंगलवेढा", mr: "मंगलवेढा" }, pincode: "413305" },
              { name: { en: "Siddheshwar", hi: "सिद्धेश्वर", mr: "सिद्धेश्वर" }, pincode: "413305" },
              { name: { en: "Kandalgaon", hi: "कांडलगाव", mr: "कांडलगाव" }, pincode: "413216" },
              { name: { en: "Wadwal", hi: "वाडवळ", mr: "वाडवळ" }, pincode: "413216" }
            ]
          },
          {
            name: { en: "Pandharpur", hi: "पंढरपुर", mr: "पंढरपूर" },
            villages: [
              { name: { en: "Pandharpur", hi: "पंढरपुर", mr: "पंढरपूर" }, pincode: "413304" },
              { name: { en: "B horiz", hi: "बिहोळ", mr: "बिहोळ" }, pincode: "413304" },
              { name: { en: "Sangola", hi: "संगोला", mr: "संगोला" }, pincode: "413307" },
              { name: { en: "P Hess", hi: "पुळे", mr: "पुळे" }, pincode: "413304" },
              { name: { en: "Jath", hi: "जाठ", mr: "जाठ" }, pincode: "413305" },
              { name: { en: "Vijaywada", hi: "विजयवाडा", mr: "विजयवाडा" }, pincode: "413304" }
            ]
          },
          {
            name: { en: "Barshi", hi: "बार्शी", mr: "बार्शी" },
            villages: [
              { name: { en: "Barshi", hi: "बार्शी", mr: "बार्शी" }, pincode: "413401" },
              { name: { en: "Yermal", hi: "यरमळ", mr: "यरमळ" }, pincode: "413401" },
              { name: { en: "Tembhurni", hi: "तेम्भूर्णी", mr: "तेम्भूर्णी" }, pincode: "413402" },
              { name: { en: "Osmanabad Road", hi: "उस्मानाबाद रोड", mr: "उस्मानाबाद रोड" }, pincode: "413401" },
              { name: { en: "Bavi", hi: "बावी", mr: "बावी" }, pincode: "413401" }
            ]
          },
          {
            name: { en: "Mangalvedha", hi: "मंगलवेढा", mr: "मंगलवेढा" },
            villages: [
              { name: { en: "Mangalvedha", hi: "मंगलवेढा", mr: "मंगलवेढा" }, pincode: "413305" },
              { name: { en: "Dighanchi", hi: "दिघांची", mr: "दिघांची" }, pincode: "413305" },
              { name: { en: "Wandre", hi: "वांद्रे", mr: "वांद्रे" }, pincode: "413305" },
              { name: { en: "Tardod", hi: "तारडोड", mr: "तारडोड" }, pincode: "413305" }
            ]
          },
          {
            name: { en: "Mohol", hi: "मोहोळ", mr: "मोहोळ" },
            villages: [
              { name: { en: "Mohol", hi: "मोहोळ", mr: "मोहोळ" }, pincode: "413213" },
              { name: { en: "Karkamb", hi: "कर्कंब", mr: "कर्कंब" }, pincode: "413213" },
              { name: { en: "P孤", hi: "पारळ", mr: "पारळ" }, pincode: "413213" },
              { name: { en: "Narkanda", hi: "नरकंडा", mr: "नरकंडा" }, pincode: "413213" }
            ]
          },
          {
            name: { en: "Sangole", hi: "संगोला", mr: "संगोला" },
            villages: [
              { name: { en: "Sangole", hi: "संगोला", mr: "संगोला" }, pincode: "413307" },
              { name: { en: "Shirambe", hi: "शिरांबे", mr: "शिरांबे" }, pincode: "413307" },
              { name: { en: "Valkha", hi: "वळखा", mr: "वळखा" }, pincode: "413307" },
              { name: { en: "Kavhe", hi: "काव्हे", mr: "काव्हे" }, pincode: "413307" },
              { name: { en: "Nimon", hi: "निमोण", mr: "निमोण" }, pincode: "413307" }
            ]
          },
          {
            name: { en: "Kagal", hi: "कागल", mr: "कागल" },
            villages: [
              { name: { en: "Kagal", hi: "कागल", mr: "कागल" }, pincode: "413224" },
              { name: { en: "Miraj", hi: "मिरज", mr: "मिरज" }, pincode: "416410" },
              { name: { en: "Uran", hi: "उरण", mr: "उरण" }, pincode: "413224" },
              { name: { en: "Kurli", hi: "कुर्ली", mr: "कुर्ली" }, pincode: "413224" }
            ]
          },
        ]
      },

      // ── Satara ────────────────────────────────────────────
      {
        name: { en: "Satara", hi: "सातारा", mr: "सातारा" },
        tehsils: [
          {
            name: { en: "Satara", hi: "सातारा", mr: "सातारा" },
            villages: [
              { name: { en: "Satara City", hi: "सातारा शहर", mr: "सातारा शहर" }, pincode: "415001" },
              { name: { en: "Sadar Bazaar", hi: "सदर बाजार", mr: "सदर बाजार" }, pincode: "415001" },
              { name: { en: "Kundan", hi: "कुंडण", mr: "कुंडण" }, pincode: "415001" },
              { name: { en: "MIDC", hi: "एमआयडीसी", mr: "एमआयडीसी" }, pincode: "415001" },
              { name: { en: "Kale", hi: "काळे", mr: "काळे" }, pincode: "415001" },
              { name: { en: "Wathar", hi: "वाठार", mr: "वाठार" }, pincode: "415001" }
            ]
          },
          {
            name: { en: "Karad", hi: "कराड", mr: "कराड" },
            villages: [
              { name: { en: "Karad", hi: "कराड", mr: "कराड" }, pincode: "415110" },
              { name: { en: "Kundal", hi: "कुंडळ", mr: "कुंडळ" }, pincode: "415110" },
              { name: { en: "Palone", hi: "पाळोणे", mr: "पाळोणे" }, pincode: "415110" },
              { name: { en: "Valke", hi: "वाळके", mr: "वाळके" }, pincode: "415110" },
              { name: { en: "Umbre", hi: "उम्बरे", mr: "उम्बरे" }, pincode: "415110" },
              { name: { en: "Mhasawad", hi: "म्हासावड", mr: "म्हासावड" }, pincode: "415110" }
            ]
          },
          {
            name: { en: "Patan", hi: "पाटण", mr: "पाटण" },
            villages: [
              { name: { en: "Patan", hi: "पाटण", mr: "पाटण" }, pincode: "415206" },
              { name: { en: "Bormati", hi: "बोरमती", mr: "बोरमती" }, pincode: "415206" },
              { name: { en: "Koregaon", hi: "कोरेगाव", mr: "कोरेगाव" }, pincode: "415206" },
              { name: { en: "Mavadi", hi: "मावडी", mr: "मावडी" }, pincode: "415206" },
              { name: { en: "Shirambe", hi: "शिरांबे", mr: "शिरांबे" }, pincode: "415206" }
            ]
          },
          {
            name: { en: "Wai", hi: "वाई", mr: "वाई" },
            villages: [
              { name: { en: "Wai", hi: "वाई", mr: "वाई" }, pincode: "412803" },
              { name: { en: "Kundal", hi: "कुंडळ", mr: "कुंडळ" }, pincode: "412803" },
              { name: { en: "Dhom", hi: "ढोम", mr: "ढोम" }, pincode: "412803" },
              { name: { en: "Bhimthadi", hi: "भिमथडी", mr: "भिमथडी" }, pincode: "412803" },
              { name: { en: "Koshi", hi: "कोशी", mr: "कोशी" }, pincode: "412803" }
            ]
          },
          {
            name: { en: "Mahabaleshwar", hi: "महाबलेश्वर", mr: "महाबळेश्वर" },
            villages: [
              { name: { en: "Mahabaleshwar", hi: "महाबलेश्वर", mr: "महाबळेश्वर" }, pincode: "412806" },
              { name: { en: "Panchgani", hi: "पंचगणी", mr: "पंचगणी" }, pincode: "412805" },
              { name: { en: "Koyna", hi: "कोयना", mr: "कोयना" }, pincode: "412806" },
              { name: { en: "Medha", hi: "मेढा", mr: "मेढा" }, pincode: "412806" },
              { name: { en: "Kas", hi: "कास", mr: "कास" }, pincode: "412806" }
            ]
          },
          {
            name: { en: "Koregaon", hi: "कोरेगाव", mr: "कोरेगाव" },
            villages: [
              { name: { en: "Koregaon", hi: "कोरेगाव", mr: "कोरेगाव" }, pincode: "415101" },
              { name: { en: "Brahma", hi: "ब्राह्म", mr: "ब्राह्म" }, pincode: "415101" },
              { name: { en: "Wakurdi", hi: "वाकूर्डी", mr: "वाकूर्डी" }, pincode: "415101" },
              { name: { en: "Kaledhon", hi: "काळेधन", mr: "काळेधन" }, pincode: "415101" }
            ]
          },
          {
            name: { en: "Phaltan", hi: "फलटण", mr: "फलटण" },
            villages: [
              { name: { en: "Phaltan", hi: "फलटण", mr: "फलटण" }, pincode: "415523" },
              { name: { en: "Nage", hi: "नागे", mr: "नागे" }, pincode: "415523" },
              { name: { en: "Pandharpur Road", hi: "पंढरपुर रोड", mr: "पंढरपुर रोड" }, pincode: "415523" },
              { name: { en: "Shirane", hi: "शिरणे", mr: "शिरणे" }, pincode: "415523" },
              { name: { en: "Nandal", hi: "नंदळ", mr: "नंदळ" }, pincode: "415523" }
            ]
          },
        ]
      },

      // ── Sangli ────────────────────────────────────────────
      {
        name: { en: "Sangli", hi: "सांगली", mr: "सांगली" },
        tehsils: [
          {
            name: { en: "Sangli", hi: "सांगली", mr: "सांगली" },
            villages: [
              { name: { en: "Sangli City", hi: "सांगली शहर", mr: "सांगली शहर" }, pincode: "416416" },
              { name: { en: "Miraj", hi: "मिरज", mr: "मिरज" }, pincode: "416410" }
            ]
          },
          {
            name: { en: "Islampur", hi: "इस्लामपुर", mr: "इस्लामपूर" },
            villages: [
              { name: { en: "Islampur", hi: "इस्लामपुर", mr: "इस्लामपूर" }, pincode: "415409" }
            ]
          },
          {
            name: { en: "Vita", hi: "विटा", mr: "विटा" },
            villages: [
              { name: { en: "Vita", hi: "विटा", mr: "विटा" }, pincode: "415311" }
            ]
          },
          {
            name: { en: "Tasgaon", hi: "तासगाव", mr: "तासगाव" },
            villages: [
              { name: { en: "Tasgaon", hi: "तासगाव", mr: "तासगाव" }, pincode: "416312" }
            ]
          }
        ]
      },

      // ── Kolhapur ──────────────────────────────────────────
      {
        name: { en: "Kolhapur", hi: "कोल्हापुर", mr: "कोल्हापूर" },
        tehsils: [
          {
            name: { en: "Kolhapur", hi: "कोल्हापुर", mr: "कोल्हापूर" },
            villages: [
              { name: { en: "Kolhapur City", hi: "कोल्हापुर शहर", mr: "कोल्हापूर शहर" }, pincode: "416001" },
              { name: { en: "Rankala", hi: "रंकाळा", mr: "रंकाळा" }, pincode: "416001" },
              { name: { en: "Mahadwar", hi: "महाद्वार", mr: "महाद्वार" }, pincode: "416002" },
              { name: { en: "R K Nagar", hi: "आर के नगर", mr: "आर के नगर" }, pincode: "416001" },
              { name: { en: "Udyam Nagar", hi: "उद्यम नगर", mr: "उद्यम नगर" }, pincode: "416001" },
              { name: { en: "Shivaji Peth", hi: "शिवाजी पेठ", mr: "शिवाजी पेठ" }, pincode: "416012" },
              { name: { en: "Bawada", hi: "बावडा", mr: "बावडा" }, pincode: "416006" }
            ]
          },
          {
            name: { en: "Ichalkaranji", hi: "इचलकरंजी", mr: "इचलकरंजी" },
            villages: [
              { name: { en: "Ichalkaranji", hi: "इचलकरंजी", mr: "इचलकरंजी" }, pincode: "416115" },
              { name: { en: "Hupari", hi: "हुपारी", mr: "हुपारी" }, pincode: "416116" },
              { name: { en: "Kagal", hi: "कागल", mr: "कागल" }, pincode: "416216" },
              { name: { en: "Murgwade", hi: "मुर्गवडे", mr: "मुर्गवडे" }, pincode: "416115" },
              { name: { en: "Kumbhargaon", hi: "कुम्भर्गाव", mr: "कुम्भर्गाव" }, pincode: "416115" },
              { name: { en: "Tamgaon", hi: "तांगाव", mr: "तांगाव" }, pincode: "416115" }
            ]
          },
          {
            name: { en: "Kagal", hi: "कागल", mr: "कागल" },
            villages: [
              { name: { en: "Kagal", hi: "कागल", mr: "कागल" }, pincode: "416216" },
              { name: { en: "Benikre", hi: "बेनीक्रे", mr: "बेनीक्रे" }, pincode: "416216" },
              { name: { en: "Harnwad", hi: "हर्णवड", mr: "हर्णवड" }, pincode: "416216" },
              { name: { en: "Kale", hi: "काळे", mr: "काळे" }, pincode: "416216" },
              { name: { en: "Kotus", hi: "कोतूस", mr: "कोतूस" }, pincode: "416216" },
              { name: { en: "Nangal", hi: "नांगल", mr: "नांगल" }, pincode: "416216" }
            ]
          },
          {
            name: { en: "Hatkangale", hi: "हातकणंगले", mr: "हातकणंगले" },
            villages: [
              { name: { en: "Hatkangale", hi: "हातकणंगले", mr: "हातकणंगले" }, pincode: "416109" },
              { name: { en: "Ichalkaranji", hi: "इचलकरंजी", mr: "इचलकरंजी" }, pincode: "416115" },
              { name: { en: "Vadder", hi: "वड्डर", mr: "वड्डर" }, pincode: "416109" },
              { name: { en: "Pingale", hi: "पिंगळे", mr: "पिंगळे" }, pincode: "416109" },
              { name: { en: "Shirol", hi: "शिरोळ", mr: "शिरोळ" }, pincode: "416103" }
            ]
          },
          {
            name: { en: "Karveer", hi: "करवीर", mr: "करवीर" },
            villages: [
              { name: { en: "Kolhapur", hi: "कोल्हापुर", mr: "कोल्हापूर" }, pincode: "416001" },
              { name: { en: "Panchganga", hi: "पंचगंगा", mr: "पंचगंगा" }, pincode: "416101" },
              { name: { en: "Kanchanwadi", hi: "कान्हानवाडी", mr: "कान्हानवाडी" }, pincode: "416101" },
              { name: { en: "Kandgaon", hi: "कांडगाव", mr: "कांडगाव" }, pincode: "416001" },
              { name: { en: "D后期", hi: "देऊळ", mr: "देऊळ" }, pincode: "416101" }
            ]
          },
          {
            name: { en: "Bhudargad", hi: "भूदग退", mr: "भूदगड" },
            villages: [
              { name: { en: "Bhudargad", hi: "भूदग退", mr: "भूदगड" }, pincode: "416209" },
              { name: { en: "Argam", hi: "अर्गम", mr: "अर्गम" }, pincode: "416209" },
              { name: { en: "Fadtare", hi: "फडतरे", mr: "फडतरे" }, pincode: "416209" },
              { name: { en: "Ganeshpimpari", hi: "गणेशपिंपरी", mr: "गणेशपिंपरी" }, pincode: "416209" },
              { name: { en: "Nandos", hi: "नांदोस", mr: "नांदोस" }, pincode: "416209" }
            ]
          },
          {
            name: { en: "Radhanagari", hi: "राधानगरी", mr: "राधानगरी" },
            villages: [
              { name: { en: "Radhanagari", hi: "राधानगरी", mr: "राधानगरी" }, pincode: "416212" },
              { name: { en: "Dhor", hi: "ढोर", mr: "ढोर" }, pincode: "416212" },
              { name: { en: "Kherade", hi: "खेरडे", mr: "खेरडे" }, pincode: "416212" },
              { name: { en: "Mhave", hi: "म्हावे", mr: "म्हावे" }, pincode: "416212" },
              { name: { en: "Tamdade", hi: "तामडे", mr: "तामडे" }, pincode: "416212" }
            ]
          },
          {
            name: { en: "Gadhinglaj", hi: "गडहिंग्लज", mr: "गडहिंग्लज" },
            villages: [
              { name: { en: "Gadhinglaj", hi: "गडहिंग्लज", mr: "गडहिंग्लज" }, pincode: "416502" },
              { name: { en: "Ajara", hi: "अजरा", mr: "अजरा" }, pincode: "416505" },
              { name: { en: "Chandgad", hi: "चंदगड", mr: "चंदगड" }, pincode: "416507" },
              { name: { en: "Kadgaon", hi: "काडगाव", mr: "काडगाव" }, pincode: "416502" },
              { name: { en: "Shirgaon", hi: "शिरगाव", mr: "शिरगाव" }, pincode: "416502" }
            ]
          },
        ]
      },

      // ── Ratnagiri ─────────────────────────────────────────
      {
        name: { en: "Ratnagiri", hi: "रत्नागिरी", mr: "रत्नागिरी" },
        tehsils: [
          {
            name: { en: "Ratnagiri", hi: "रत्नागिरी", mr: "रत्नागिरी" },
            villages: [
              { name: { en: "Ratnagiri City", hi: "रत्नागिरी शहर", mr: "रत्नागिरी शहर" }, pincode: "415612" },
              { name: { en: "Rajapur", hi: "राजापूर", mr: "राजापूर" }, pincode: "415702" },
              { name: { en: "Pawas", hi: "पावस", mr: "पावस" }, pincode: "415612" },
              { name: { en: "Khed", hi: "खेड", mr: "खेड" }, pincode: "415709" },
              { name: { en: "Marul", hi: "मरुळ", mr: "मरुळ" }, pincode: "415612" }
            ]
          },
          {
            name: { en: "Chiplun", hi: "चिपळूण", mr: "चिपळूण" },
            villages: [
              { name: { en: "Chiplun", hi: "चिपळूण", mr: "चिपळूण" }, pincode: "415605" },
              { name: { en: "Khervi", hi: "खेरवी", mr: "खेरवी" }, pincode: "415605" },
              { name: { en: "Pophali", hi: "पोफळी", mr: "पोफळी" }, pincode: "415605" },
              { name: { en: "K Devi", hi: "कृष्णा देवी", mr: "कृष्णा देवी" }, pincode: "415605" },
              { name: { en: "Guhagar", hi: "गुहागर", mr: "गुहागर" }, pincode: "415703" }
            ]
          },
          {
            name: { en: "Khed", hi: "खेड", mr: "खेड" },
            villages: [
              { name: { en: "Khed", hi: "खेड", mr: "खेड" }, pincode: "415709" },
              { name: { en: "Dapoli", hi: "दापोली", mr: "दापोली" }, pincode: "415712" },
              { name: { en: "Mandangad", hi: "मंडणगड", mr: "मंडणगड" }, pincode: "415203" },
              { name: { en: "Unhavare", hi: "उंवहारे", mr: "उंवहारे" }, pincode: "415709" },
              { name: { en: "Koynanagar", hi: "कोयना नगर", mr: "कोयना नगर" }, pincode: "415709" }
            ]
          },
          {
            name: { en: "Guhagar", hi: "गुहागर", mr: "गुहागर" },
            villages: [
              { name: { en: "Guhagar", hi: "गुहागर", mr: "गुहागर" }, pincode: "415703" },
              { name: { en: "Anjanari", hi: "अंजनारी", mr: "अंजनारी" }, pincode: "415703" },
              { name: { en: "Burond", hi: "बुरोंड", mr: "बुरोंड" }, pincode: "415703" },
              { name: { en: "Harnai", hi: "हर्णै", mr: "हर्णै" }, pincode: "415703" },
              { name: { en: "Kelshi", hi: "केंळशी", mr: "केंळशी" }, pincode: "415703" }
            ]
          },
          {
            name: { en: "Dapoli", hi: "दापोली", mr: "दापोली" },
            villages: [
              { name: { en: "Dapoli", hi: "दापोली", mr: "दापोली" }, pincode: "415712" },
              { name: { en: "Adare", hi: "आडरे", mr: "आडरे" }, pincode: "415712" },
              { name: { en: "Kankavli", hi: "कांकवली", mr: "कांकवली" }, pincode: "415712" },
              { name: { en: "Kudal", hi: "कुडाळ", mr: "कुडाळ" }, pincode: "415712" },
              { name: { en: "Vengurla", hi: "वेंगुर्ला", mr: "वेंगुर्ला" }, pincode: "415812" }
            ]
          },
          {
            name: { en: "Mandangad", hi: "मंडणगड", mr: "मंडणगड" },
            villages: [
              { name: { en: "Mandangad", hi: "मंडणगड", mr: "मंडणगड" }, pincode: "415203" },
              { name: { en: "Tamhash", hi: "तामाश", mr: "तामाश" }, pincode: "415203" },
              { name: { en: "Musalwadi", hi: "मुसळवाडी", mr: "मुसळवाडी" }, pincode: "415203" },
              { name: { en: "Wavana", hi: "वावणा", mr: "वावणा" }, pincode: "415203" }
            ]
          },
        ]
      },

      // ── Sindhudurg ────────────────────────────────────────
      {
        name: { en: "Sindhudurg", hi: "सिंधुदुर्ग", mr: "सिंधुदुर्ग" },
        tehsils: [
          {
            name: { en: "Sindhudurg", hi: "सिंधुदुर्ग", mr: "सिंधुदुर्ग" },
            villages: [
              { name: { en: "Sawantwadi", hi: "सावंतवाडी", mr: "सावंतवाडी" }, pincode: "416510" },
              { name: { en: "Kudal", hi: "कुडाळ", mr: "कुडाळ" }, pincode: "416520" },
              { name: { en: "Malvan", hi: "मालवण", mr: "मालवण" }, pincode: "416606" },
              { name: { en: "Vengurla", hi: "वेंगुर्ला", mr: "वेंगुर्ला" }, pincode: "416516" },
              { name: { en: "Kankavli", hi: "कांकवली", mr: "कांकवली" }, pincode: "416602" },
              { name: { en: "Dodamarg", hi: "दोडामार्ग", mr: "दोडामार्ग" }, pincode: "416512" }
            ]
          },
          {
            name: { en: "Sawantwadi", hi: "सावंतवाडी", mr: "सावंतवाडी" },
            villages: [
              { name: { en: "Sawantwadi", hi: "सावंतवाडी", mr: "सावंतवाडी" }, pincode: "416510" },
              { name: { en: "Tala", hi: "तळा", mr: "तळा" }, pincode: "416510" },
              { name: { en: "Velgam", hi: "वेलगाम", mr: "वेलगाम" }, pincode: "416510" },
              { name: { en: "Mancade", hi: "मांचदे", mr: "मांचदे" }, pincode: "416510" }
            ]
          },
          {
            name: { en: "Kudal", hi: "कुडाळ", mr: "कुडाळ" },
            villages: [
              { name: { en: "Kudal", hi: "कुडाळ", mr: "कुडाळ" }, pincode: "416520" },
              { name: { en: "Kasal", hi: "कासे", mr: "कासे" }, pincode: "416520" },
              { name: { en: "Masure", hi: "मासूरे", mr: "मासूरे" }, pincode: "416520" },
              { name: { en: "Sutra", hi: "सुत्रा", mr: "सुत्रा" }, pincode: "416520" }
            ]
          },
          {
            name: { en: "Malvan", hi: "मालवण", mr: "मालवण" },
            villages: [
              { name: { en: "Malvan", hi: "मालवण", mr: "मालवण" }, pincode: "416606" },
              { name: { en: "Tondav", hi: "तोणडव", mr: "तोणडव" }, pincode: "416606" },
              { name: { en: "Kalse", hi: "कळसे", mr: "कळसे" }, pincode: "416606" },
              { name: { en: "Sarjekot", hi: "सार्जेकोट", mr: "सार्जेकोट" }, pincode: "416606" }
            ]
          },
          {
            name: { en: "Vengurla", hi: "वेंगुर्ला", mr: "वेंगुर्ला" },
            villages: [
              { name: { en: "Vengurla", hi: "वेंगुर्ला", mr: "वेंगुर्ला" }, pincode: "416516" },
              { name: { en: "Shiroda", hi: "शिरोडा", mr: "शिरोडा" }, pincode: "416516" },
              { name: { en: "Mhopa", hi: "म्होपा", mr: "म्होपा" }, pincode: "416516" },
              { name: { en: "Naroshi", hi: "नरोशी", mr: "नरोशी" }, pincode: "416516" }
            ]
          }
        ]
      },

      // ── Raigad ────────────────────────────────────────────
      {
        name: { en: "Raigad", hi: "रायगड", mr: "रायगड" },
        tehsils: [
          {
            name: { en: "Alibag", hi: "अलिबाग", mr: "अलिबाग" },
            villages: [
              { name: { en: "Alibag", hi: "अलिबाग", mr: "अलिबाग" }, pincode: "402201" },
              { name: { en: "Chafer", hi: "चेफर", mr: "चेफर" }, pincode: "402201" },
              { name: { en: "Nagaon", hi: "नागाव", mr: "नागाव" }, pincode: "402201" },
              { name: { en: "Thergaon", hi: "थेरगाव", mr: "थेरगाव" }, pincode: "402201" }
            ]
          },
          {
            name: { en: "Panvel", hi: "पनवेल", mr: "पनवेल" },
            villages: [
              { name: { en: "Panvel", hi: "पनवेल", mr: "पनवेल" }, pincode: "410206" },
              { name: { en: "Kharghar", hi: "खारघर", mr: "खारघर" }, pincode: "410210" },
              { name: { en: "Kamothe", hi: "कामोठे", mr: "कामोठे" }, pincode: "410206" },
              { name: { en: "New Panvel", hi: "न्यू पनवेल", mr: "न्यू पनवेल" }, pincode: "410206" },
              { name: { en: "Taloja", hi: "तलोजा", mr: "तलोजा" }, pincode: "410208" },
              { name: { en: "Ulwe", hi: "उळवे", mr: "उळवे" }, pincode: "410206" }
            ]
          },
          {
            name: { en: "Pen", hi: "पेण", mr: "पेण" },
            villages: [
              { name: { en: "Pen", hi: "पेण", mr: "पेण" }, pincode: "402107" },
              { name: { en: "Khalapur", hi: "खालापूर", mr: "खालापूर" }, pincode: "402107" },
              { name: { en: "Nere", hi: "नेरे", mr: "नेरे" }, pincode: "402107" },
              { name: { en: "Dapoli", hi: "दापोली", mr: "दापोली" }, pincode: "402107" },
              { name: { en: "Borlipanch", hi: "बोरळीपांच", mr: "बोरळीपांच" }, pincode: "402107" }
            ]
          },
          {
            name: { en: "Roha", hi: "रोहा", mr: "रोहा" },
            villages: [
              { name: { en: "Roha", hi: "रोहा", mr: "रोहा" }, pincode: "402109" },
              { name: { en: "Matheran", hi: "माथेरन", mr: "माथेरन" }, pincode: "402102" },
              { name: { en: "Khopoli", hi: "खोपोली", mr: "खोपोली" }, pincode: "410203" },
              { name: { en: "Karjat", hi: "कर्जत", mr: "कर्जत" }, pincode: "410201" },
              { name: { en: "Ulah", hi: "उळह", mr: "उळह" }, pincode: "402109" }
            ]
          },
          {
            name: { en: "Mahad", hi: "महाड", mr: "महाड" },
            villages: [
              { name: { en: "Mahad", hi: "महाड", mr: "महाड" }, pincode: "402301" },
              { name: { en: "Poladpur", hi: "पोलादपूर", mr: "पोलादपूर" }, pincode: "402302" },
              { name: { en: "Rajapeth", hi: "राजापेठ", mr: "राजापेठ" }, pincode: "402301" },
              { name: { en: "Birwadi", hi: "बिरवाडी", mr: "बिरवाडी" }, pincode: "402301" },
              { name: { en: "Wadhav", hi: "वडाख", mr: "वडाख" }, pincode: "402301" }
            ]
          },
          {
            name: { en: "Mangaon", hi: "मांगणाव", mr: "मांगणाव" },
            villages: [
              { name: { en: "Mangaon", hi: "मांगणाव", mr: "मांगणाव" }, pincode: "402104" },
              { name: { en: "Tala", hi: "तळा", mr: "तळा" }, pincode: "402104" },
              { name: { en: "Keve", hi: "केवे", mr: "केवे" }, pincode: "402104" },
              { name: { en: "Wadk", hi: "वडक", mr: "वडक" }, pincode: "402104" }
            ]
          },
        ]
      },

      // ── Thane ─────────────────────────────────────────────
      {
        name: { en: "Thane", hi: "ठाणे", mr: "ठाणे" },
        tehsils: [
          {
            name: { en: "Thane City", hi: "ठाणे शहर", mr: "ठाणे शहर" },
            villages: [
              { name: { en: "Thane", hi: "ठाणे", mr: "ठाणे" }, pincode: "400601" },
              { name: { en: "Naupada", hi: "नौपाडा", mr: "नौपाडा" }, pincode: "400602" },
              { name: { en: "Wagle Estate", hi: "वाघले इस्टेट", mr: "वाघले इस्टेट" }, pincode: "400604" },
              { name: { en: "Kopri", hi: "कोप्री", mr: "कोप्री" }, pincode: "400603" },
              { name: { en: "Uthalsar", hi: "उथळसर", mr: "उथळसर" }, pincode: "400601" },
              { name: { en: "Majiwada", hi: "माजीवाडा", mr: "माजीवाडा" }, pincode: "400601" }
            ]
          },
          {
            name: { en: "Kalyan", hi: "कल्याण", mr: "कल्याण" },
            villages: [
              { name: { en: "Kalyan", hi: "कल्याण", mr: "कल्याण" }, pincode: "421301" },
              { name: { en: "Dombivli", hi: "डोंबिवली", mr: "डोंबिवली" }, pincode: "421201" },
              { name: { en: "Ulhasnagar", hi: "उल्हासनगर", mr: "उल्हासनगर" }, pincode: "421001" },
              { name: { en: "Shahad", hi: "शाहड", mr: "शाहड" }, pincode: "421301" },
              { name: { en: "Ambarnath", hi: "अंबरनाथ", mr: "अंबरनाथ" }, pincode: "421501" },
              { name: { en: "Badlapur", hi: "बदलापुर", mr: "बदलापूर" }, pincode: "421503" },
              { name: { en: "Titwala", hi: "टिटवाळा", mr: "टिटवाळा" }, pincode: "421605" }
            ]
          },
          {
            name: { en: "Bhiwandi", hi: "भिवंडी", mr: "भिवंडी" },
            villages: [
              { name: { en: "Bhiwandi", hi: "भिवंडी", mr: "भिवंडी" }, pincode: "421302" },
              { name: { en: "Nizampur", hi: "निजामपूर", mr: "निजामपूर" }, pincode: "421302" },
              { name: { en: "Khadki", hi: "खडकी", mr: "खडकी" }, pincode: "421302" },
              { name: { en: "Vashi", hi: "वाशी", mr: "वाशी" }, pincode: "421302" },
              { name: { en: "Kalher", hi: "कळ्हेर", mr: "कळ्हेर" }, pincode: "421302" }
            ]
          },
          {
            name: { en: "Murbad", hi: "मुरबाड", mr: "मुरबाड" },
            villages: [
              { name: { en: "Murbad", hi: "मुरबाड", mr: "मुरबाड" }, pincode: "421401" },
              { name: { en: "Khandpe", hi: "खंडपे", mr: "खंडपे" }, pincode: "421401" },
              { name: { en: "Shahapur", hi: "शहापुर", mr: "शहापूर" }, pincode: "421601" },
              { name: { en: "Atgaon", hi: "अतगाव", mr: "अतगाव" }, pincode: "421401" },
              { name: { en: "Khutti", hi: "खुट्टी", mr: "खुट्टी" }, pincode: "421401" }
            ]
          },
          {
            name: { en: "Shahapur", hi: "शहापुर", mr: "शहापूर" },
            villages: [
              { name: { en: "Shahapur", hi: "शहापुर", mr: "शहापूर" }, pincode: "421601" },
              { name: { en: "Asangaon", hi: "आसांगाव", mr: "आसांगाव" }, pincode: "421601" },
              { name: { en: "Khadambe", hi: "खडंबे", mr: "खडंबे" }, pincode: "421601" },
              { name: { en: "Vasheti", hi: "वाशेटी", mr: "वाशेटी" }, pincode: "421601" },
              { name: { en: "Palghar", hi: "पाळणंव", mr: "पाळणंव" }, pincode: "421601" }
            ]
          },
          {
            name: { en: "Ambarnath", hi: "अंबरनाथ", mr: "अंबरनाथ" },
            villages: [
              { name: { en: "Ambarnath", hi: "अंबरनाथ", mr: "अंबरनाथ" }, pincode: "421501" },
              { name: { en: "Badlapur", hi: "बदलापुर", mr: "बदलापूर" }, pincode: "421503" },
              { name: { en: "Kulgaon", hi: "कुळगाव", mr: "कुळगाव" }, pincode: "421503" },
              { name: { en: "Turel", hi: "तुरेल", mr: "तुरेल" }, pincode: "421501" },
              { name: { en: "Chikhl", hi: "चिखल", mr: "चिखल" }, pincode: "421501" }
            ]
          },
        ]
      },

      // ── Mumbai City ───────────────────────────────────────
      {
        name: { en: "Mumbai City", hi: "मुंबई शहर", mr: "मुंबई शहर" },
        tehsils: [
          {
            name: { en: "Mumbai City", hi: "मुंबई शहर", mr: "मुंबई शहर" },
            villages: [
              { name: { en: "Fort", hi: "फोर्ट", mr: "फोर्ट" }, pincode: "400001" },
              { name: { en: "Colaba", hi: "कोलाबा", mr: "कुलाबा" }, pincode: "400005" },
              { name: { en: "Dadar", hi: "दादर", mr: "दादर" }, pincode: "400014" },
              { name: { en: "Worli", hi: "वर्ली", mr: "वरळी" }, pincode: "400018" },
              { name: { en: "Byculla", hi: "भायखला", mr: "भायखळा" }, pincode: "400027" },
              { name: { en: "Masjid Bunder", hi: "मस्जिद बंदर", mr: "मस्जिद बंदर" }, pincode: "400003" },
              { name: { en: "Parel", hi: "परेल", mr: "परळ" }, pincode: "400012" },
              { name: { en: "CST", hi: "सीएसटी", mr: "सीएसटी" }, pincode: "400001" },
              { name: { en: "Marine Lines", hi: "मरीन लाइन्स", mr: "मरीन लाइन्स" }, pincode: "400002" },
              { name: { en: "Cumballa Hill", hi: "कंबुना हिल", mr: "कंबुना हिल" }, pincode: "400026" },
              { name: { en: "Walkeshwar", hi: "वाळकेश्वर", mr: "वाळकेश्वर" }, pincode: "400006" },
              { name: { en: "Malabar Hill", hi: "मलबार हिल", mr: "मलबार हिल" }, pincode: "400006" }
            ]
          }
        ]
      },

      // ── Mumbai Suburban ───────────────────────────────────
      {
        name: { en: "Mumbai Suburban", hi: "मुंबई उपनगर", mr: "मुंबई उपनगर" },
        tehsils: [
          {
            name: { en: "Andheri", hi: "अंधेरी", mr: "अंधेरी" },
            villages: [
              { name: { en: "Andheri East", hi: "अंधेरी पूर्व", mr: "अंधेरी पूर्व" }, pincode: "400069" },
              { name: { en: "Andheri West", hi: "अंधेरी पश्चिम", mr: "अंधेरी पश्चिम" }, pincode: "400058" },
              { name: { en: "Jogeshwari", hi: "जोगेश्वरी", mr: "जोगेश्वरी" }, pincode: "400060" },
              { name: { en: "Goregaon", hi: "गोरेगाव", mr: "गोरेगाव" }, pincode: "400063" }
            ]
          },
          {
            name: { en: "Borivali", hi: "बोरीवली", mr: "बोरीवली" },
            villages: [
              { name: { en: "Borivali East", hi: "बोरीवली पूर्व", mr: "बोरीवली पूर्व" }, pincode: "400066" },
              { name: { en: "Borivali West", hi: "बोरीवली पश्चिम", mr: "बोरीवली पश्चिम" }, pincode: "400092" },
              { name: { en: "Malad", hi: "मालाड", mr: "मालाड" }, pincode: "400064" },
              { name: { en: "Kandivali", hi: "कांदिवली", mr: "कांदिवली" }, pincode: "400067" },
              { name: { en: "Dahisar", hi: "दहिसर", mr: "दहिसर" }, pincode: "400068" }
            ]
          },
          {
            name: { en: "Kurla", hi: "कुर्ला", mr: "कुर्ला" },
            villages: [
              { name: { en: "Kurla", hi: "कुर्ला", mr: "कुर्ला" }, pincode: "400070" },
              { name: { en: "Chembur", hi: "चेंबूर", mr: "चेंबूर" }, pincode: "400071" },
              { name: { en: "Ghatkopar", hi: "घाटकोपर", mr: "घाटकोपर" }, pincode: "400075" },
              { name: { en: "Vikhroli", hi: "विक्रोळी", mr: "विक्रोळी" }, pincode: "400079" }
            ]
          }
        ]
      },

      // ── Palghar ───────────────────────────────────────────
      {
        name: { en: "Palghar", hi: "पालघर", mr: "पालघर" },
        tehsils: [
          {
            name: { en: "Palghar", hi: "पालघर", mr: "पालघर" },
            villages: [
              { name: { en: "Palghar Town", hi: "पालघर शहर", mr: "पालघर शहर" }, pincode: "401404" },
              { name: { en: "Boisar", hi: "बोइसर", mr: "बोइसर" }, pincode: "401501" },
              { name: { en: "Tarapur", hi: "तारापूर", mr: "तारापूर" }, pincode: "401502" },
              { name: { en: "Mahim", hi: "माहीम", mr: "माहीम" }, pincode: "401404" },
              { name: { en: "Kelve", hi: "कळवे", mr: "कळवे" }, pincode: "401404" },
              { name: { en: "Saphale", hi: "सफाळे", mr: "सफाळे" }, pincode: "401102" }
            ]
          },
          {
            name: { en: "Vasai", hi: "वसई", mr: "वसई" },
            villages: [
              { name: { en: "Vasai", hi: "वसई", mr: "वसई" }, pincode: "401201" },
              { name: { en: "Virar", hi: "विरार", mr: "विरार" }, pincode: "401303" },
              { name: { en: "Nalasopara", hi: "नालासोपारा", mr: "नालासोपारा" }, pincode: "401209" },
              { name: { en: "Chimgaon", hi: "चिंचगाव", mr: "चिंचगाव" }, pincode: "401201" },
              { name: { en: "Ambadi", hi: "आंबडी", mr: "आंबडी" }, pincode: "401201" }
            ]
          },
          {
            name: { en: "Dahanu", hi: "डहाणू", mr: "डहाणू" },
            villages: [
              { name: { en: "Dahanu", hi: "डहाणू", mr: "डहाणू" }, pincode: "401602" },
              { name: { en: "Talwade", hi: "तळवडे", mr: "तळवडे" }, pincode: "401602" },
              { name: { en: "Gholvade", hi: "घोळवडे", mr: "घोळवडे" }, pincode: "401602" },
              { name: { en: "Chikni", hi: "चिकणी", mr: "चिकणी" }, pincode: "401602" },
              { name: { en: "Kasa", hi: "कासा", mr: "कासा" }, pincode: "401603" }
            ]
          },
          {
            name: { en: "Wada", hi: "वाडा", mr: "वाडा" },
            villages: [
              { name: { en: "Wada", hi: "वाडा", mr: "वाडा" }, pincode: "421312" },
              { name: { en: "Kelve", hi: "कळवे", mr: "कळवे" }, pincode: "421312" },
              { name: { en: "Tembh", hi: "तेंभ", mr: "तेंभ" }, pincode: "421312" },
              { name: { en: "Kharek", hi: "खारेक", mr: "खारेक" }, pincode: "421312" }
            ]
          },
          {
            name: { en: "Talasari", hi: "तलासरी", mr: "तलासरी" },
            villages: [
              { name: { en: "Talasari", hi: "तलासरी", mr: "तलासरी" }, pincode: "401606" },
              { name: { en: "Usgaon", hi: "उसगाव", mr: "उसगाव" }, pincode: "401606" },
              { name: { en: "Palghar", hi: "पालघर", mr: "पालघर" }, pincode: "401606" },
              { name: { en: "Vangaon", hi: "वांगाव", mr: "वांगाव" }, pincode: "401606" }
            ]
          },
        ]
      },

      // ── Dhule ─────────────────────────────────────────────
      {
        name: { en: "Dhule", hi: "धुले", mr: "धुळे" },
        tehsils: [
          {
            name: { en: "Dhule", hi: "धुले", mr: "धुळे" },
            villages: [
              { name: { en: "Dhule City", hi: "धुले शहर", mr: "धुळे शहर" }, pincode: "424001" },
              { name: { en: "Shirpur", hi: "शिरपुर", mr: "शिरपूर" }, pincode: "425405" },
              { name: { en: "Sakri", hi: "साकरी", mr: "साक्री" }, pincode: "424304" },
              { name: { en: "Sindkheda", hi: "सिंदखेड", mr: "सिंदखेडा" }, pincode: "425406" },
              { name: { en: "Dondaicha", hi: "दोंडेईचा", mr: "दोंडेईचा" }, pincode: "425408" }
            ]
          },
          {
            name: { en: "Shirpur", hi: "शिरपुर", mr: "शिरपूर" },
            villages: [
              { name: { en: "Shirpur", hi: "शिरपुर", mr: "शिरपूर" }, pincode: "425405" },
              { name: { en: "Nashib", hi: "नशीब", mr: "नशीब" }, pincode: "425405" },
              { name: { en: "Varadi", hi: "वरडी", mr: "वरडी" }, pincode: "425405" },
              { name: { en: "Khadki", hi: "खडकी", mr: "खडकी" }, pincode: "425405" }
            ]
          },
          {
            name: { en: "Sakri", hi: "साकरी", mr: "साक्री" },
            villages: [
              { name: { en: "Sakri", hi: "साकरी", mr: "साक्री" }, pincode: "424304" },
              { name: { en: "Dondaicha", hi: "दोंडेईचा", mr: "दोंडेईचा" }, pincode: "424304" },
              { name: { en: "Nimzari", hi: "निम्झारी", mr: "निम्झारी" }, pincode: "424304" },
              { name: { en: "Shelb", hi: "शेलब", mr: "शेलब" }, pincode: "424304" }
            ]
          },
          {
            name: { en: "Sindkheda", hi: "सिंदखेड", mr: "सिंदखेडा" },
            villages: [
              { name: { en: "Sindkheda", hi: "सिंदखेड", mr: "सिंदखेडा" }, pincode: "425406" },
              { name: { en: "Dhanora", hi: "धानोरा", mr: "धानोरा" }, pincode: "425406" },
              { name: { en: "Bahal", hi: "बहाळ", mr: "बहाळ" }, pincode: "425406" },
              { name: { en: "Nizampur", hi: "निजामपूर", mr: "निजामपूर" }, pincode: "425406" }
            ]
          },
        ]
      },

      // ── Nandurbar ─────────────────────────────────────────
      {
        name: { en: "Nandurbar", hi: "नंदुरबार", mr: "नंदुरबार" },
        tehsils: [
          {
            name: { en: "Nandurbar", hi: "नंदुरबार", mr: "नंदुरबार" },
            villages: [
              { name: { en: "Nandurbar City", hi: "नंदुरबार शहर", mr: "नंदुरबार शहर" }, pincode: "425412" },
              { name: { en: "Shahada", hi: "शहादा", mr: "शहादा" }, pincode: "425409" },
              { name: { en: "Taloda", hi: "तळोदा", mr: "तळोदा" }, pincode: "425413" },
              { name: { en: "Akkalkuwa", hi: "अक्कलकुवा", mr: "अक्कलकुवा" }, pincode: "425415" },
              { name: { en: "Nawapada", hi: "नवापाडा", mr: "नवापाडा" }, pincode: "425412" }
            ]
          },
          {
            name: { en: "Shahada", hi: "शहादा", mr: "शहादा" },
            villages: [
              { name: { en: "Shahada", hi: "शहादा", mr: "शहादा" }, pincode: "425409" },
              { name: { en: "Bhambra", hi: "भामरा", mr: "भामरा" }, pincode: "425409" },
              { name: { en: "Khambale", hi: "खाम्बळे", mr: "खाम्बळे" }, pincode: "425409" },
              { name: { en: "Nimzari", hi: "निम्झारी", mr: "निम्झारी" }, pincode: "425409" }
            ]
          },
          {
            name: { en: "Taloda", hi: "तळोदा", mr: "तळोदा" },
            villages: [
              { name: { en: "Taloda", hi: "तळोदा", mr: "तळोदा" }, pincode: "425413" },
              { name: { en: "Khatka", hi: "खाटका", mr: "खाटका" }, pincode: "425413" },
              { name: { en: "Khandbara", hi: "खांडबारा", mr: "खांडबारा" }, pincode: "425413" },
              { name: { en: "Dhanora", hi: "धानोरा", mr: "धानोरा" }, pincode: "425413" }
            ]
          },
          {
            name: { en: "Akkalkuwa", hi: "अक्कलकुवा", mr: "अक्कलकुवा" },
            villages: [
              { name: { en: "Akkalkuwa", hi: "अक्कलकुवा", mr: "अक्कलकुवा" }, pincode: "425415" },
              { name: { en: "Borvihir", hi: "बोरविहीर", mr: "बोरविहीर" }, pincode: "425415" },
              { name: { en: "Kakadbane", hi: "काकडबने", mr: "काकडबने" }, pincode: "425415" },
              { name: { en: "Undw", hi: "उंडव", mr: "उंडव" }, pincode: "425415" }
            ]
          },
        ]
      },

      // ── Jalgaon ───────────────────────────────────────────
      {
        name: { en: "Jalgaon", hi: "जळगाव", mr: "जळगाव" },
        tehsils: [
          {
            name: { en: "Jalgaon", hi: "जळगाव", mr: "जळगाव" },
            villages: [
              { name: { en: "Jalgaon City", hi: "जळगाव शहर", mr: "जळगाव शहर" }, pincode: "425001" },
              { name: { en: "Jalgaon Road", hi: "जळगाव रोड", mr: "जळगाव रोड" }, pincode: "425001" },
              { name: { en: "MIDC", hi: "एमआयडीसी", mr: "एमआयडीसी" }, pincode: "425001" },
              { name: { en: "Nhavi", hi: "झावी", mr: "झावी" }, pincode: "425001" },
              { name: { en: "Paldhi", hi: "पाळधी", mr: "पाळधी" }, pincode: "425001" },
              { name: { en: "Savda", hi: "सावडा", mr: "सावडा" }, pincode: "425001" }
            ]
          },
          {
            name: { en: "Bhusawal", hi: "भुसावल", mr: "भुसावळ" },
            villages: [
              { name: { en: "Bhusawal", hi: "भुसावल", mr: "भुसावळ" }, pincode: "425201" },
              { name: { en: "Bhusawal Road", hi: "भुसावल रोड", mr: "भुसावळ रोड" }, pincode: "425201" },
              { name: { en: "Kasark", hi: "कासर्क", mr: "कासर्क" }, pincode: "425201" },
              { name: { en: "Farkande", hi: "फारकंडे", mr: "फारकंडे" }, pincode: "425201" },
              { name: { en: "Patur", hi: "पातूर", mr: "पातूर" }, pincode: "425201" }
            ]
          },
          {
            name: { en: "Chalisgaon", hi: "चाळीसगाव", mr: "चाळीसगाव" },
            villages: [
              { name: { en: "Chalisgaon", hi: "चाळीसगाव", mr: "चाळीसगाव" }, pincode: "424101" },
              { name: { en: "Bhorg", hi: "भोरग", mr: "भोरग" }, pincode: "424101" },
              { name: { en: "Dongaon", hi: "डोंगाव", mr: "डोंगाव" }, pincode: "424101" },
              { name: { en: "Kazipur", hi: "काझिपूर", mr: "काझिपूर" }, pincode: "424101" },
              { name: { en: "Nalkop", hi: "नळकोप", mr: "नळकोप" }, pincode: "424101" },
              { name: { en: "Paldhi", hi: "पाळधी", mr: "पाळधी" }, pincode: "424101" }
            ]
          },
          {
            name: { en: "Pachora", hi: "पाचोरा", mr: "पाचोरा" },
            villages: [
              { name: { en: "Pachora", hi: "पाचोरा", mr: "पाचोरा" }, pincode: "424201" },
              { name: { en: "Bhakari", hi: "भाकरी", mr: "भाकरी" }, pincode: "424201" },
              { name: { en: "Jamer", hi: "जामर", mr: "जामर" }, pincode: "424201" },
              { name: { en: "Khadka", hi: "खडका", mr: "खडका" }, pincode: "424201" },
              { name: { en: "Nimboli", hi: "निंबोळी", mr: "निंबोळी" }, pincode: "424201" }
            ]
          },
          {
            name: { en: "Bodwad", hi: "बोदवड", mr: "बोदवड" },
            villages: [
              { name: { en: "Bodwad", hi: "बोदवड", mr: "बोदवड" }, pincode: "425310" },
              { name: { en: "Mhasawad", hi: "म्हासावड", mr: "म्हासावड" }, pincode: "425310" },
              { name: { en: "Khadgaon", hi: "खडगाव", mr: "खडगाव" }, pincode: "425310" },
              { name: { en: "Waghli", hi: "वाघळी", mr: "वाघळी" }, pincode: "425310" },
              { name: { en: "Pisol", hi: "पिसोळ", mr: "पिसोळ" }, pincode: "425310" }
            ]
          },
          {
            name: { en: "Amalner", hi: "अमळनेर", mr: "अमळनेर" },
            villages: [
              { name: { en: "Amalner", hi: "अमळनेर", mr: "अमळनेर" }, pincode: "425401" },
              { name: { en: "Dharangaon", hi: "धरणगाव", mr: "धरणगाव" }, pincode: "425401" },
              { name: { en: "Jalgaon", hi: "जळगाव", mr: "जळगाव" }, pincode: "425401" },
              { name: { en: "Maharashtra", hi: "महाराष्ट्र", mr: "महाराष्ट्र" }, pincode: "425401" },
              { name: { en: "Boradi", hi: "बोरडी", mr: "बोरडी" }, pincode: "425401" }
            ]
          },
          {
            name: { en: "Yaval", hi: "यावल", mr: "यावल" },
            villages: [
              { name: { en: "Yaval", hi: "यावल", mr: "यावल" }, pincode: "425403" },
              { name: { en: "Ranjangaon", hi: "रांजणगाव", mr: "रांजणगाव" }, pincode: "425403" },
              { name: { en: "Savda", hi: "सावडा", mr: "सावडा" }, pincode: "425403" },
              { name: { en: "Nimboli", hi: "निंबोळी", mr: "निंबोळी" }, pincode: "425403" }
            ]
          },
          {
            name: { en: "Raver", hi: "रावेर", mr: "रावेर" },
            villages: [
              { name: { en: "Raver", hi: "रावेर", mr: "रावेर" }, pincode: "425508" },
              { name: { en: "Nimbhore", hi: "निभोरे", mr: "निभोरे" }, pincode: "425508" },
              { name: { en: "Waghli", hi: "वाघळी", mr: "वाघळी" }, pincode: "425508" },
              { name: { en: "Muktainagar", hi: "मुक्ताईनगर", mr: "मुक्ताईनगर" }, pincode: "425508" },
              { name: { en: "Shindkheda", hi: "शिंदखेडा", mr: "शिंदखेडा" }, pincode: "425508" }
            ]
          },
          {
            name: { en: "Muktainagar", hi: "मुक्ताईनगर", mr: "मुक्ताईनगर" },
            villages: [
              { name: { en: "Muktainagar", hi: "मुक्ताईनगर", mr: "मुक्ताईनगर" }, pincode: "425309" },
              { name: { en: "Nimbhore", hi: "निभोरे", mr: "निभोरे" }, pincode: "425309" },
              { name: { en: "Dhanore", hi: "धनोरे", mr: "धनोरे" }, pincode: "425309" },
              { name: { en: "Khadka", hi: "खडका", mr: "खडका" }, pincode: "425309" }
            ]
          },
          {
            name: { en: "Parola", hi: "पारोळा", mr: "पारोळा" },
            villages: [
              { name: { en: "Parola", hi: "पारोळा", mr: "पारोळा" }, pincode: "425111" },
              { name: { en: "Dharangaon", hi: "धरणगाव", mr: "धरणगाव" }, pincode: "425111" },
              { name: { en: "Jalgavhan", hi: "जळगव्हाण", mr: "जळगव्हाण" }, pincode: "425111" },
              { name: { en: "Loni", hi: "लोणी", mr: "लोणी" }, pincode: "425111" },
              { name: { en: "Pimpalgaon", hi: "पिंपळगाव", mr: "पिंपळगाव" }, pincode: "425111" }
            ]
          },
        ]
      },

      // ── Ahmednagar ────────────────────────────────────────
      {
        name: { en: "Ahmednagar", hi: "अहमदनगर", mr: "अहमदनगर" },
        tehsils: [
          {
            name: { en: "Ahmednagar", hi: "अहमदनगर", mr: "अहमदनगर" },
            villages: [
              { name: { en: "Ahmednagar City", hi: "अहमदनगर शहर", mr: "अहमदनगर शहर" }, pincode: "414001" },
              { name: { en: "Ahmednagar Road", hi: "अहमदनगर रोड", mr: "अहमदनगर रोड" }, pincode: "414001" },
              { name: { en: "Taroda", hi: "तरोडा", mr: "तरोडा" }, pincode: "414001" },
              { name: { en: "Bhingi", hi: "भिंगी", mr: "भिंगी" }, pincode: "414001" },
              { name: { en: "Dhekane", hi: "ढेकणे", mr: "ढेकणे" }, pincode: "414001" },
              { name: { en: "Kukana", hi: "कुकणा", mr: "कुकणा" }, pincode: "414001" }
            ]
          },
          {
            name: { en: "Shrigonda", hi: "श्रीगोंदा", mr: "श्रीगोंदा" },
            villages: [
              { name: { en: "Shrigonda", hi: "श्रीगोंदा", mr: "श्रीगोंदा" }, pincode: "413702" },
              { name: { en: "Khandvi", hi: "खांडवी", mr: "खांडवी" }, pincode: "413702" },
              { name: { en: "Babhulgaon", hi: "बाबुलगाव", mr: "बाबुलगाव" }, pincode: "413702" },
              { name: { en: "Ghodegaon", hi: "घोडेगाव", mr: "घोडेगाव" }, pincode: "413702" },
              { name: { en: "Jeur", hi: "जेऊर", mr: "जेऊर" }, pincode: "413702" }
            ]
          },
          {
            name: { en: "Karjat", hi: "कर्जत", mr: "कर्जत" },
            villages: [
              { name: { en: "Karjat", hi: "कर्जत", mr: "कर्जत" }, pincode: "414402" },
              { name: { en: "Khandola", hi: "खांडोला", mr: "खांडोला" }, pincode: "414402" },
              { name: { en: "Mhaswad", hi: "म्हासवड", mr: "म्हासवड" }, pincode: "414402" },
              { name: { en: "Shengaon", hi: "शेंगाव", mr: "शेंगाव" }, pincode: "414402" }
            ]
          },
          {
            name: { en: "Jamkhed", hi: "जामखेड", mr: "जामखेड" },
            villages: [
              { name: { en: "Jamkhed", hi: "जामखेड", mr: "जामखेड" }, pincode: "413201" },
              { name: { en: "Sirsal", hi: "सिरसळ", mr: "सिरसळ" }, pincode: "413201" },
              { name: { en: "Kaudgaon", hi: "कौडगाव", mr: "कौडगाव" }, pincode: "413201" },
              { name: { en: "Pimplner", hi: "पिंपळनेर", mr: "पिंपळनेर" }, pincode: "413201" }
            ]
          },
          {
            name: { en: "Pathardi", hi: "पाथर्डी", mr: "पाथर्डी" },
            villages: [
              { name: { en: "Pathardi", hi: "पाथर्डी", mr: "पाथर्डी" }, pincode: "414102" },
              { name: { en: "Mundh", hi: "मुंध", mr: "मुंध" }, pincode: "414102" },
              { name: { en: "Shiralkhindi", hi: "शिराळखिंडी", mr: "शिराळखिंडी" }, pincode: "414102" },
              { name: { en: "Dhanore", hi: "धनोरे", mr: "धनोरे" }, pincode: "414102" }
            ]
          },
          {
            name: { en: "Rahuri", hi: "राहुरी", mr: "राहुरी" },
            villages: [
              { name: { en: "Rahuri", hi: "राहुरी", mr: "राहुरी" }, pincode: "413705" },
              { name: { en: "Rahuri Fact", hi: "राहुरी फॅक्ट", mr: "राहुरी फॅक्ट" }, pincode: "413706" },
              { name: { en: "Vambori", hi: "वांबोरी", mr: "वांबोरी" }, pincode: "413704" },
              { name: { en: "Nahal", hi: "नहळ", mr: "नहळ" }, pincode: "413705" },
              { name: { en: "Bor巫", hi: "बोरवण", mr: "बोरवण" }, pincode: "413705" },
              { name: { en: "Koregaon", hi: "कोरेगाव", mr: "कोरेगाव" }, pincode: "413705" },
              { name: { en: "Pagajhadi", hi: "पगझाडी", mr: "पगझाडी" }, pincode: "413706" },
              { name: { en: "Mundh", hi: "मुंध", mr: "मुंध" }, pincode: "413705" }
            ]
          },
          {
            name: { en: "Nevasa", hi: "नेवासा", mr: "नेवासा" },
            villages: [
              { name: { en: "Nevasa", hi: "नेवासा", mr: "नेवासा" }, pincode: "414603" },
              { name: { en: "Shani", hi: "शणी", mr: "शणी" }, pincode: "414603" },
              { name: { en: "Rampur", hi: "रामपुर", mr: "रामपूर" }, pincode: "414603" },
              { name: { en: "J稻", hi: "जळगाव", mr: "जळगाव" }, pincode: "414603" },
              { name: { en: "Nandur", hi: "नंदूर", mr: "नंदूर" }, pincode: "414603" },
              { name: { en: "Mhase", hi: "म्हासे", mr: "म्हासे" }, pincode: "414603" }
            ]
          },
          {
            name: { en: "Sangamner", hi: "संगमनेर", mr: "संगमनेर" },
            villages: [
              { name: { en: "Sangamner", hi: "संगमनेर", mr: "संगमनेर" }, pincode: "422605" },
              { name: { en: "Aghargaon", hi: "अघरगाव", mr: "अघरगाव" }, pincode: "422605" },
              { name: { en: "Brahmanagar", hi: "ब्राह्मण नगर", mr: "ब्राह्मण नगर" }, pincode: "422605" },
              { name: { en: "Ghunghali", hi: "घुंघली", mr: "घुंघली" }, pincode: "422605" },
              { name: { en: "Pargaon", hi: "पारगाव", mr: "पारगाव" }, pincode: "422605" },
              { name: { en: "Shiralkar Wadi", hi: "शिराळकर वाडी", mr: "शिराळकर वाडी" }, pincode: "422605" }
            ]
          },
          {
            name: { en: "Shrirampur", hi: "श्रीरामपुर", mr: "श्रीरामपूर" },
            villages: [
              { name: { en: "Shrirampur", hi: "श्रीरामपुर", mr: "श्रीरामपूर" }, pincode: "413709" },
              { name: { en: "Burhanagar", hi: "बुर्हान नगर", mr: "बुर्हान नगर" }, pincode: "413709" },
              { name: { en: "Nhavi", hi: "झावी", mr: "झावी" }, pincode: "413709" },
              { name: { en: "Bhum", hi: "भूम", mr: "भूम" }, pincode: "413709" },
              { name: { en: "Wadal", hi: "वाडाळ", mr: "वाडाळ" }, pincode: "413709" }
            ]
          },
          {
            name: { en: "Kopargaon", hi: "कोपरगाव", mr: "कोपरगाव" },
            villages: [
              { name: { en: "Kopargaon", hi: "कोपरगाव", mr: "कोपरगाव" }, pincode: "423601" },
              { name: { en: "Sawantwadi", hi: "सावंतवाडी", mr: "सावंतवाडी" }, pincode: "423601" },
              { name: { en: "Chapadi", hi: "चापडी", mr: "चापडी" }, pincode: "423601" },
              { name: { en: "Khadka", hi: "खडका", mr: "खडका" }, pincode: "423601" },
              { name: { en: "Nimon", hi: "निमोण", mr: "निमोण" }, pincode: "423601" }
            ]
          }
        ]
      },

      // ── Bid ───────────────────────────────────────────────
      {
        name: { en: "Bid", hi: "बीड", mr: "बीड" },
        tehsils: [
          {
            name: { en: "Bid", hi: "बीड", mr: "बीड" },
            villages: [
              { name: { en: "Bid City", hi: "बीड शहर", mr: "बीड शहर" }, pincode: "431122" },
              { name: { en: "Bid Road", hi: "बीड रोड", mr: "बीड रोड" }, pincode: "431122" },
              { name: { en: "MIDC", hi: "एमआयडीसी", mr: "एमआयडीसी" }, pincode: "431122" },
              { name: { en: "Sawangi", hi: "सावंगी", mr: "सावंगी" }, pincode: "431122" },
              { name: { en: "Wathar", hi: "वाठार", mr: "वाठार" }, pincode: "431122" },
              { name: { en: "Pargaon", hi: "पारगाव", mr: "पारगाव" }, pincode: "431122" }
            ]
          },
          {
            name: { en: "Ambejogai", hi: "अंबेजोगाई", mr: "अंबेजोगाई" },
            villages: [
              { name: { en: "Ambejogai", hi: "अंबेजोगाई", mr: "अंबेजोगाई" }, pincode: "431517" },
              { name: { en: "Dewar", hi: "देवर", mr: "देवर" }, pincode: "431517" },
              { name: { en: "Golegaon", hi: "गोळेगाव", mr: "गोळेगाव" }, pincode: "431517" },
              { name: { en: "Kada", hi: "काडा", mr: "काडा" }, pincode: "431517" },
              { name: { en: "Murud", hi: "मुरूड", mr: "मुरूड" }, pincode: "431517" }
            ]
          },
          {
            name: { en: "Georai", hi: "गेवराई", mr: "गेवराई" },
            villages: [
              { name: { en: "Georai", hi: "गेवराई", mr: "गेवराई" }, pincode: "431127" },
              { name: { en: "Pargaon", hi: "पारगाव", mr: "पारगाव" }, pincode: "431127" },
              { name: { en: "Ranjani", hi: "रांजणी", mr: "रांजणी" }, pincode: "431127" },
              { name: { en: "Tadshivla", hi: "तडशिवला", mr: "तडशिवला" }, pincode: "431127" },
              { name: { en: "Umapur", hi: "उमापूर", mr: "उमापूर" }, pincode: "431127" }
            ]
          },
          {
            name: { en: "Kaij", hi: "कैज", mr: "कैज" },
            villages: [
              { name: { en: "Kaij", hi: "कैज", mr: "कैज" }, pincode: "431123" },
              { name: { en: "Adampur", hi: "आदामपूर", mr: "आदामपूर" }, pincode: "431123" },
              { name: { en: "Babhulgaon", hi: "बाभूळगाव", mr: "बाभूळगाव" }, pincode: "431123" },
              { name: { en: "Hadwati", hi: "हडवती", mr: "हडवती" }, pincode: "431123" },
              { name: { en: "Khadaki", hi: "खडकी", mr: "खडकी" }, pincode: "431123" }
            ]
          },
          {
            name: { en: "Parli Vaijnath", hi: "परळी वैजनाथ", mr: "परळी वैजनाथ" },
            villages: [
              { name: { en: "Parli Vaijnath", hi: "परळी वैजनाथ", mr: "परळी वैजनाथ" }, pincode: "431515" },
              { name: { en: "Kangaon", hi: "कांगाव", mr: "कांगाव" }, pincode: "431515" },
              { name: { en: "Pangri", hi: "पांगरी", mr: "पांगरी" }, pincode: "431515" },
              { name: { en: "Wagholi", hi: "वाघोली", mr: "वाघोली" }, pincode: "431515" },
              { name: { en: "Borsa", hi: "बोरसा", mr: "बोरसा" }, pincode: "431515" }
            ]
          },
          {
            name: { en: "Ashti", hi: "अष्टी", mr: "अष्टी" },
            villages: [
              { name: { en: "Ashti", hi: "अष्टी", mr: "अष्टी" }, pincode: "431507" },
              { name: { en: "Dhoki", hi: "धोकी", mr: "धोकी" }, pincode: "431507" },
              { name: { en: "Gangalmau", hi: "गांगळमाऊ", mr: "गांगळमाऊ" }, pincode: "431507" },
              { name: { en: "Shirur", hi: "शिरूर", mr: "शिरूर" }, pincode: "431507" }
            ]
          },
        ]
      },

      // ── Hingoli ───────────────────────────────────────────
      {
        name: { en: "Hingoli", hi: "हिंगोली", mr: "हिंगोली" },
        tehsils: [
          {
            name: { en: "Hingoli", hi: "हिंगोली", mr: "हिंगोली" },
            villages: [
              { name: { en: "Hingoli City", hi: "हिंगोली शहर", mr: "हिंगोली शहर" }, pincode: "431513" },
              { name: { en: "Basmat", hi: "बसमत", mr: "बसमत" }, pincode: "431512" },
              { name: { en: "Kalamnuri", hi: "कळमनुरी", mr: "कळमनुरी" }, pincode: "431702" },
              { name: { en: "Aunda", hi: "उंडा", mr: "उंडा" }, pincode: "431513" },
              { name: { en: "Sawana", hi: "सावना", mr: "सावना" }, pincode: "431513" }
            ]
          },
          {
            name: { en: "Basmat", hi: "बसमत", mr: "बसमत" },
            villages: [
              { name: { en: "Basmat", hi: "बसमत", mr: "बसमत" }, pincode: "431512" },
              { name: { en: "Hingoli", hi: "हिंगोली", mr: "हिंगोली" }, pincode: "431512" },
              { name: { en: "Kalamnuri", hi: "कळमनुरी", mr: "कळमनुरी" }, pincode: "431512" },
              { name: { en: "Wadi", hi: "वाडी", mr: "वाडी" }, pincode: "431512" }
            ]
          },
          {
            name: { en: "Kalamnuri", hi: "कळमनुरी", mr: "कळमनुरी" },
            villages: [
              { name: { en: "Kalamnuri", hi: "कळमनुरी", mr: "कळमनुरी" }, pincode: "431702" },
              { name: { en: "Hingoli", hi: "हिंगोली", mr: "हिंगोली" }, pincode: "431702" },
              { name: { en: "Basmat", hi: "बसमत", mr: "बसमत" }, pincode: "431702" },
              { name: { en: "Nandoli", hi: "नांदोली", mr: "नांदोली" }, pincode: "431702" }
            ]
          },
        ]
      },

      // ── Parbhani ──────────────────────────────────────────
      {
        name: { en: "Parbhani", hi: "परभणी", mr: "परभणी" },
        tehsils: [
          {
            name: { en: "Parbhani", hi: "परभणी", mr: "परभणी" },
            villages: [
              { name: { en: "Parbhani City", hi: "परभणी शहर", mr: "परभणी शहर" }, pincode: "431401" },
              { name: { en: "Nands", hi: "नांदस", mr: "नांदस" }, pincode: "431401" },
              { name: { en: "Mangalwar", hi: "मंगलवार", mr: "मंगलवार" }, pincode: "431401" },
              { name: { en: "Sahkar", hi: "सहकार", mr: "सहकार" }, pincode: "431401" },
              { name: { en: "Shivaji", hi: "शिवाजी", mr: "शिवाजी" }, pincode: "431401" },
              { name: { en: "PWD", hi: "पीडब्ल्यूडी", mr: "पीडब्ल्यूडी" }, pincode: "431401" }
            ]
          },
          {
            name: { en: "Jintur", hi: "जिंतूर", mr: "जिंतूर" },
            villages: [
              { name: { en: "Jintur", hi: "जिंतूर", mr: "जिंतूर" }, pincode: "431509" },
              { name: { en: "Kautha", hi: "कौठा", mr: "कौठा" }, pincode: "431509" },
              { name: { en: "Pangari", hi: "पांगरी", mr: "पांगरी" }, pincode: "431509" },
              { name: { en: "Wadi", hi: "वाडी", mr: "वाडी" }, pincode: "431509" },
              { name: { en: "Mali", hi: "माळी", mr: "माळी" }, pincode: "431509" }
            ]
          },
          {
            name: { en: "Pathri", hi: "पाथरी", mr: "पाथरी" },
            villages: [
              { name: { en: "Pathri", hi: "पाथरी", mr: "पाथरी" }, pincode: "431506" },
              { name: { en: "Furdi", hi: "फुर्डी", mr: "फुर्डी" }, pincode: "431506" },
              { name: { en: "Gangakhed", hi: "गंगाखेड", mr: "गंगाखेड" }, pincode: "431506" },
              { name: { en: "Sakore", hi: "साकोरे", mr: "साकोरे" }, pincode: "431506" },
              { name: { en: "Van", hi: "वण", mr: "वण" }, pincode: "431506" }
            ]
          },
          {
            name: { en: "Manwath", hi: "मानवत", mr: "मानवत" },
            villages: [
              { name: { en: "Manwath", hi: "मानवत", mr: "मानवत" }, pincode: "431505" },
              { name: { en: "Devdi", hi: "देवडी", mr: "देवडी" }, pincode: "431505" },
              { name: { en: "Purna", hi: "पूर्णा", mr: "पूर्णा" }, pincode: "431505" },
              { name: { en: "Sahara", hi: "सहारा", mr: "सहारा" }, pincode: "431505" }
            ]
          },
          {
            name: { en: "Gangakhed", hi: "गंगाखेड", mr: "गंगाखेड" },
            villages: [
              { name: { en: "Gangakhed", hi: "गंगाखेड", mr: "गंगाखेड" }, pincode: "431502" },
              { name: { en: "Dhalegaon", hi: "धानेगाव", mr: "धानेगाव" }, pincode: "431502" },
              { name: { en: "Kundl", hi: "कुंडळ", mr: "कुंडळ" }, pincode: "431502" },
              { name: { en: "Shirur", hi: "शिरूर", mr: "शिरूर" }, pincode: "431502" }
            ]
          },
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // MADHYA PRADESH — Full districts, tehsils, villages + pincodes
  // ═══════════════════════════════════════════════════════════
  {
    id: "Madhya Pradesh",
    name: { en: "Madhya Pradesh", hi: "मध्य प्रदेश", mr: "मध्य प्रदेश" },
    districts: [
      // ── Bhopal ────────────────────────────────────────────
      {
        name: { en: "Bhopal", hi: "भोपाल", mr: "भोपाळ" },
        tehsils: [
          {
            name: { en: "Huzur", hi: "हुजूर", mr: "हुजूर" },
            villages: [
              { name: { en: "Kolar Road", hi: "कोलार रोड", mr: "कोलार रोड" }, pincode: "462042" },
              { name: { en: "Berasia Road", hi: "बेरासिया रोड", mr: "बेरासिया रोड" }, pincode: "462023" },
              { name: { en: "Misrod", hi: "मिसरोड", mr: "मिसरोड" }, pincode: "462047" },
              { name: { en: "Ratibad", hi: "रातीबड़", mr: "रातीबड" }, pincode: "462044" },
              { name: { en: "Bairagarh", hi: "बैरागढ़", mr: "बैरागड" }, pincode: "462030" }
            ]
          },
          {
            name: { en: "Bhopal City", hi: "भोपाल शहर", mr: "भोपाळ शहर" },
            villages: [
              { name: { en: "MP Nagar", hi: "एमपी नगर", mr: "एमपी नगर" }, pincode: "462011" },
              { name: { en: "Arera Colony", hi: "अरेरा कॉलोनी", mr: "अरेरा कॉलनी" }, pincode: "462016" },
              { name: { en: "TT Nagar", hi: "टीटी नगर", mr: "टीटी नगर" }, pincode: "462003" },
              { name: { en: "Habibganj", hi: "हबीबगंज", mr: "हबीबगंज" }, pincode: "462024" },
              { name: { en: "Shahpura", hi: "शाहपुरा", mr: "शाहपुरा" }, pincode: "462039" }
            ]
          },
          {
            name: { en: "Berasia", hi: "बेरासिया", mr: "बेरासिया" },
            villages: [
              { name: { en: "Berasia", hi: "बेरासिया", mr: "बेरासिया" }, pincode: "462038" },
              { name: { en: "Budhni", hi: "बुधनी", mr: "बुधनी" }, pincode: "466445" }
            ]
          }
        ]
      },

      // ── Indore ────────────────────────────────────────────
      {
        name: { en: "Indore", hi: "इंदौर", mr: "इंदूर" },
        tehsils: [
          {
            name: { en: "Indore City", hi: "इंदौर शहर", mr: "इंदूर शहर" },
            villages: [
              { name: { en: "Vijay Nagar", hi: "विजय नगर", mr: "विजय नगर" }, pincode: "452010" },
              { name: { en: "Palasia", hi: "पलासिया", mr: "पलासिया" }, pincode: "452001" },
              { name: { en: "Rajwada", hi: "राजवाड़ा", mr: "राजवाडा" }, pincode: "452002" },
              { name: { en: "Bhawarkuwa", hi: "भंवरकुआ", mr: "भवरकुआ" }, pincode: "452001" },
              { name: { en: "Dewas Naka", hi: "देवास नाका", mr: "देवास नाका" }, pincode: "452010" }
            ]
          },
          {
            name: { en: "Sanwer", hi: "सांवेर", mr: "सांवेर" },
            villages: [
              { name: { en: "Sanwer", hi: "सांवेर", mr: "सांवेर" }, pincode: "453551" },
              { name: { en: "Hatod", hi: "हातोड", mr: "हातोड" }, pincode: "453111" }
            ]
          },
          {
            name: { en: "Depalpur", hi: "देपालपुर", mr: "देपालपूर" },
            villages: [
              { name: { en: "Depalpur", hi: "देपालपुर", mr: "देपालपूर" }, pincode: "453115" }
            ]
          },
          {
            name: { en: "Mhow", hi: "महू", mr: "महू" },
            villages: [
              { name: { en: "Mhow", hi: "महू", mr: "महू" }, pincode: "453441" },
              { name: { en: "Manpur", hi: "मानपुर", mr: "मानपूर" }, pincode: "453771" }
            ]
          }
        ]
      },

      // ── Jabalpur ──────────────────────────────────────────
      {
        name: { en: "Jabalpur", hi: "जबलपुर", mr: "जबलपूर" },
        tehsils: [
          {
            name: { en: "Jabalpur City", hi: "जबलपुर शहर", mr: "जबलपूर शहर" },
            villages: [
              { name: { en: "Napier Town", hi: "नेपियर टाउन", mr: "नेपियर टाऊन" }, pincode: "482001" },
              { name: { en: "Adhartal", hi: "आधारताल", mr: "आधारताल" }, pincode: "482004" },
              { name: { en: "Gorakhpur", hi: "गोरखपुर", mr: "गोरखपूर" }, pincode: "482001" },
              { name: { en: "Ranjhi", hi: "रांझी", mr: "रांझी" }, pincode: "482005" },
              { name: { en: "GCF", hi: "जीसीएफ", mr: "जीसीएफ" }, pincode: "482003" },
              { name: { en: "Bhedakhas", hi: "भेडाखास", mr: "भेडाखास" }, pincode: "482001" }
            ]
          },
          {
            name: { en: "Sihora", hi: "सिहोरा", mr: "सिहोरा" },
            villages: [
              { name: { en: "Sihora", hi: "सिहोरा", mr: "सिहोरा" }, pincode: "483225" },
              { name: { en: "Kundam", hi: "कुंडम", mr: "कुंडम" }, pincode: "483770" },
              { name: { en: "Patan", hi: "पाटन", mr: "पाटन" }, pincode: "483770" },
              { name: { en: "Jabalpur", hi: "जबलपुर", mr: "जबलपूर" }, pincode: "483225" },
              { name: { en: "Shahpura", hi: "शाहपुरा", mr: "शाहपुरा" }, pincode: "483225" }
            ]
          },
          {
            name: { en: "Kundam", hi: "कुंडम", mr: "कुंडम" },
            villages: [
              { name: { en: "Kundam", hi: "कुंडम", mr: "कुंडम" }, pincode: "483770" },
              { name: { en: "Dunda", hi: "डुंडा", mr: "डुंडा" }, pincode: "483770" },
              { name: { en: "Sarrai", hi: "सर्राई", mr: "सर्राई" }, pincode: "483770" },
              { name: { en: "Khargapur", hi: "खरगापूर", mr: "खरगापूर" }, pincode: "483770" }
            ]
          },
          {
            name: { en: "Patan", hi: "पाटन", mr: "पाटन" },
            villages: [
              { name: { en: "Patan", hi: "पाटन", mr: "पाटन" }, pincode: "483770" },
              { name: { en: "Bilkhajuri", hi: "बिलखजुरी", mr: "बिलखजुरी" }, pincode: "483770" },
              { name: { en: "Mandla", hi: "मंडला", mr: "मंडला" }, pincode: "483770" },
              { name: { en: "Kursa", hi: "कुर्सा", mr: "कुर्सा" }, pincode: "483770" }
            ]
          },
          {
            name: { en: "Panagar", hi: "पानाघर", mr: "पानाघर" },
            villages: [
              { name: { en: "Panagar", hi: "पानाघर", mr: "पानाघर" }, pincode: "483220" },
              { name: { en: "Sihora", hi: "सिहोरा", mr: "सिहोरा" }, pincode: "483225" },
              { name: { en: "Kud", hi: "कुड", mr: "कुड" }, pincode: "483220" },
              { name: { en: "Barhapur", hi: "बर्हापूर", mr: "बर्हापूर" }, pincode: "483220" }
            ]
          },
        ]
      },

      // ── Gwalior ───────────────────────────────────────────
      {
        name: { en: "Gwalior", hi: "ग्वालियर", mr: "ग्वाल्हेर" },
        tehsils: [
          {
            name: { en: "Gwalior City", hi: "ग्वालियर शहर", mr: "ग्वाल्हेर शहर" },
            villages: [
              { name: { en: "Lashkar", hi: "लश्कर", mr: "लश्कर" }, pincode: "474001" },
              { name: { en: "Morar", hi: "मुरार", mr: "मुरार" }, pincode: "474006" },
              { name: { en: "Kampoo", hi: "कंपू", mr: "कंपू" }, pincode: "474002" },
              { name: { en: "Hazira", hi: "हजीरा", mr: "हजीरा" }, pincode: "474003" },
              { name: { en: "Maharajpur", hi: "महाराजपूर", mr: "महाराजपूर" }, pincode: "474004" },
              { name: { en: "Thatipur", hi: "ठाकीपूर", mr: "ठाकीपूर" }, pincode: "474005" },
              { name: { en: "Jayendra Ganj", hi: "जयendra गंज", mr: "जयendra गंज" }, pincode: "474009" }
            ]
          },
          {
            name: { en: "Bhitarwar", hi: "भितरवार", mr: "भितरवार" },
            villages: [
              { name: { en: "Bhitarwar", hi: "भितरवार", mr: "भितरवार" }, pincode: "475115" },
              { name: { en: "Banmore", hi: "बनमोर", mr: "बनमोर" }, pincode: "475115" },
              { name: { en: "Kiratpura", hi: "कीरतपूरा", mr: "कीरतपूरा" }, pincode: "475115" },
              { name: { en: "Mada", hi: "मडा", mr: "मडा" }, pincode: "475115" }
            ]
          },
          {
            name: { en: "Dabra", hi: "डबरा", mr: "डबरा" },
            villages: [
              { name: { en: "Dabra", hi: "डबरा", mr: "डबरा" }, pincode: "475110" },
              { name: { en: "Pichhore", hi: "पिछोरे", mr: "पिछोरे" }, pincode: "475110" },
              { name: { en: "Bhimb", hi: "भिंब", mr: "भिंब" }, pincode: "475110" },
              { name: { en: "Sakha", hi: "साखा", mr: "साखा" }, pincode: "475110" },
              { name: { en: "Deradun", hi: "देराडूण", mr: "देराडूण" }, pincode: "475110" }
            ]
          },
          {
            name: { en: "Morar", hi: "मुरार", mr: "मुरार" },
            villages: [
              { name: { en: "Morar", hi: "मुरार", mr: "मुरार" }, pincode: "474006" },
              { name: { en: "Chhirpura", hi: "छिरपूरा", mr: "छिरपूरा" }, pincode: "474006" },
              { name: { en: "Jera", hi: "जेरा", mr: "जेरा" }, pincode: "474006" },
              { name: { en: "Rampura", hi: "रामपूरा", mr: "रामपूरा" }, pincode: "474006" }
            ]
          },
        ]
      },

      // ── Chhindwara ────────────────────────────────────────
      {
        name: { en: "Chhindwara", hi: "छिंदवाड़ा", mr: "छिंदवाडा" },
        tehsils: [
          {
            name: { en: "Chhindwara City", hi: "छिंदवाड़ा शहर", mr: "छिंदवाडा शहर" },
            villages: [
              { name: { en: "Chhindwara City", hi: "छिंदवाड़ा शहर", mr: "छिंदवाडा शहर" }, pincode: "480001" },
              { name: { en: "Parasia", hi: "परासिया", mr: "परासिया" }, pincode: "480441" },
              { name: { en: "Chand", hi: "चांद", mr: "चांद" }, pincode: "480001" },
              { name: { en: "Loniya", hi: "लोणिया", mr: "लोणिया" }, pincode: "480001" },
              { name: { en: "Bramhni", hi: "ब्रम्हनी", mr: "ब्रम्हनी" }, pincode: "480001" }
            ]
          },
          {
            name: { en: "Sausar", hi: "सौंसर", mr: "सौंसर" },
            villages: [
              { name: { en: "Sausar", hi: "सौंसर", mr: "सौंसर" }, pincode: "480106" },
              { name: { en: "Lodhikheda", hi: "लोधीखेड़ा", mr: "लोधीखेडा" }, pincode: "480108" },
              { name: { en: "Chandameta", hi: "चांदमेटा", mr: "चांदमेटा" }, pincode: "480107" },
              { name: { en: "Deogaon", hi: "देओगाव", mr: "देओगाव" }, pincode: "480106" },
              { name: { en: "Bhoura", hi: "भौरा", mr: "भौरा" }, pincode: "480106" }
            ]
          },
          {
            name: { en: "Pandhurna", hi: "पांढुरना", mr: "पांढुर्णा" },
            villages: [
              { name: { en: "Pandhurna", hi: "पांढुरना", mr: "पांढुर्णा" }, pincode: "480334" },
              { name: { en: "Multai", hi: "मुलताई", mr: "मुलताई" }, pincode: "460661" },
              { name: { en: "Bichhua", hi: "बिछुआ", mr: "बिछुआ" }, pincode: "480334" },
              { name: { en: "Pandhurna", hi: "पांढुरना", mr: "पांढुर्णा" }, pincode: "480334" },
              { name: { en: "Satar", hi: "साटर", mr: "साटर" }, pincode: "480334" }
            ]
          },
          {
            name: { en: "Amarwara", hi: "अमरवाड़ा", mr: "अमरवाडा" },
            villages: [
              { name: { en: "Amarwara", hi: "अमरवाड़ा", mr: "अमरवाडा" }, pincode: "480225" },
              { name: { en: "Chand", hi: "चांद", mr: "चांद" }, pincode: "480225" },
              { name: { en: "Hiranpur", hi: "हिरनपूर", mr: "हिरनपूर" }, pincode: "480225" },
              { name: { en: "Kudari", hi: "कुदरी", mr: "कुदरी" }, pincode: "480225" }
            ]
          },
          {
            name: { en: "Tamia", hi: "तामिया", mr: "तामिया" },
            villages: [
              { name: { en: "Tamia", hi: "तामिया", mr: "तामिया" }, pincode: "480559" },
              { name: { en: "Bharpura", hi: "भारपूरा", mr: "भारपूरा" }, pincode: "480559" },
              { name: { en: "Khait", hi: "खैत", mr: "खैत" }, pincode: "480559" },
              { name: { en: "Mau", hi: "माउ", mr: "माउ" }, pincode: "480559" }
            ]
          },
          {
            name: { en: "Harrai", hi: "हर्राई", mr: "हर्राई" },
            villages: [
              { name: { en: "Harrai", hi: "हर्राई", mr: "हर्राई" }, pincode: "480991" },
              { name: { en: "Kokna", hi: "कोकना", mr: "कोकना" }, pincode: "480991" },
              { name: { en: "Bichhua", hi: "बिछुआ", mr: "बिछुआ" }, pincode: "480991" },
              { name: { en: "Pindrai", hi: "पिंडराई", mr: "पिंडराई" }, pincode: "480991" }
            ]
          },
        ]
      },

      // ── Seoni ─────────────────────────────────────────────
      {
        name: { en: "Seoni", hi: "सिवनी", mr: "सिवनी" },
        tehsils: [
          {
            name: { en: "Seoni", hi: "सिवनी", mr: "सिवनी" },
            villages: [
              { name: { en: "Seoni City", hi: "सिवनी शहर", mr: "सिवनी शहर" }, pincode: "480661" },
              { name: { en: "Lakhnadon", hi: "लखनादौन", mr: "लखनादौन" }, pincode: "480886" },
              { name: { en: "Ghansore", hi: "घंसोर", mr: "घंसोर" }, pincode: "480997" },
              { name: { en: "Karahi", hi: "करही", mr: "करही" }, pincode: "480661" },
              { name: { en: "Barghat", hi: "बारघाट", mr: "बारघाट" }, pincode: "480661" }
            ]
          },
          {
            name: { en: "Lakhnadon", hi: "लखनादौन", mr: "लखनादौन" },
            villages: [
              { name: { en: "Lakhnadon", hi: "लखनादौन", mr: "लखनादौन" }, pincode: "480886" },
              { name: { en: "Ghansore", hi: "घंसोर", mr: "घंसोर" }, pincode: "480997" },
              { name: { en: "Patan", hi: "पाटण", mr: "पाटण" }, pincode: "480886" },
              { name: { en: "Jaisinghnagar", hi: "जयसिंगनगर", mr: "जयसिंगनगर" }, pincode: "480887" }
            ]
          }
        ]
      },

      // ── Balaghat ──────────────────────────────────────────
      {
        name: { en: "Balaghat", hi: "बालाघाट", mr: "बालाघाट" },
        tehsils: [
          {
            name: { en: "Balaghat", hi: "बालाघाट", mr: "बालाघाट" },
            villages: [
              { name: { en: "Balaghat City", hi: "बालाघाट शहर", mr: "बालाघाट शहर" }, pincode: "481001" },
              { name: { en: "Waraseoni", hi: "वारासिवनी", mr: "वारासिवनी" }, pincode: "481331" },
              { name: { en: "Kirnapur", hi: "किरनापुर", mr: "किरनापूर" }, pincode: "481115" },
              { name: { en: "Lalburra", hi: "लालबुर्बा", mr: "लालबुर्बा" }, pincode: "481001" },
              { name: { en: "Baihar", hi: "बैहर", mr: "बैहर" }, pincode: "481051" }
            ]
          },
          {
            name: { en: "Waraseoni", hi: "वारासिवनी", mr: "वारासिवनी" },
            villages: [
              { name: { en: "Waraseoni", hi: "वारासिवनी", mr: "वारासिवनी" }, pincode: "481331" },
              { name: { en: "Katangi", hi: "कटंगी", mr: "कटंगी" }, pincode: "481331" },
              { name: { en: "Malaraj", hi: "मलराज", mr: "मलराज" }, pincode: "481331" },
              { name: { en: "Bhimpat", hi: "भिंपट", mr: "भिंपट" }, pincode: "481331" }
            ]
          },
          {
            name: { en: "Kirnapur", hi: "किरनापुर", mr: "किरनापूर" },
            villages: [
              { name: { en: "Kirnapur", hi: "किरनापुर", mr: "किरनापूर" }, pincode: "481115" },
              { name: { en: "Nagra", hi: "नागरा", mr: "नागरा" }, pincode: "481115" },
              { name: { en: "Bhounra", hi: "भौंरा", mr: "भौंरा" }, pincode: "481115" },
              { name: { en: "Pouna", hi: "पौणा", mr: "पौणा" }, pincode: "481115" }
            ]
          },
          {
            name: { en: "Lalburra", hi: "लालबुर्बा", mr: "लालबुर्बा" },
            villages: [
              { name: { en: "Lalburra", hi: "लालबुर्बा", mr: "लालबुर्बा" }, pincode: "481222" },
              { name: { en: "Maneri", hi: "मानेरी", mr: "मानेरी" }, pincode: "481222" },
              { name: { en: "Kaudir", hi: "कौडीर", mr: "कौडीर" }, pincode: "481222" },
              { name: { en: "Maharashtra", hi: "महाराष्ट्र", mr: "महाराष्ट्र" }, pincode: "481222" }
            ]
          }
        ]
      },

      // ── Narsinghpur ───────────────────────────────────────
      {
        name: { en: "Narsinghpur", hi: "नरसिंहपुर", mr: "नरसिंहपूर" },
        tehsils: [
          {
            name: { en: "Narsinghpur", hi: "नरसिंहपुर", mr: "नरसिंहपूर" },
            villages: [
              { name: { en: "Narsinghpur City", hi: "नरसिंहपुर शहर", mr: "नरसिंहपूर शहर" }, pincode: "487001" },
              { name: { en: "Gadarwara", hi: "गाडरवारा", mr: "गाडरवारा" }, pincode: "487551" },
              { name: { en: "Gotegaon", hi: "गोटेगाव", mr: "गोटेगाव" }, pincode: "487118" },
              { name: { en: "Kareli", hi: "करेली", mr: "करेली" }, pincode: "487221" },
              { name: { en: "Narsinghpur", hi: "नरसिंहपुर", mr: "नरसिंहपूर" }, pincode: "487001" }
            ]
          },
          {
            name: { en: "Gadarwara", hi: "गाडरवारा", mr: "गाडरवारा" },
            villages: [
              { name: { en: "Gadarwara", hi: "गाडरवारा", mr: "गाडरवारा" }, pincode: "487551" },
              { name: { en: "Narsinghpur", hi: "नरसिंहपुर", mr: "नरसिंहपूर" }, pincode: "487551" },
              { name: { en: "Tendu", hi: "तेण्डू", mr: "तेण्डू" }, pincode: "487551" },
              { name: { en: "Chawad", hi: "चावड", mr: "चावड" }, pincode: "487551" }
            ]
          },
          {
            name: { en: "Gotegaon", hi: "गोटेगाव", mr: "गोटेगाव" },
            villages: [
              { name: { en: "Gotegaon", hi: "गोटेगाव", mr: "गोटेगाव" }, pincode: "487118" },
              { name: { en: "Kund", hi: "कुंड", mr: "कुंड" }, pincode: "487118" },
              { name: { en: "Reda", hi: "रेडा", mr: "रेडा" }, pincode: "487118" },
              { name: { en: "Ghughra", hi: "घूघरा", mr: "घूघरा" }, pincode: "487118" }
            ]
          },
        ]
      },

      // ── Hoshangabad ───────────────────────────────────────
      {
        name: { en: "Hoshangabad", hi: "होशंगाबाद", mr: "होशंगाबाद" },
        tehsils: [
          {
            name: { en: "Hoshangabad", hi: "होशंगाबाद", mr: "होशंगाबाद" },
            villages: [
              { name: { en: "Hoshangabad City", hi: "होशंगाबाद शहर", mr: "होशंगाबाद शहर" }, pincode: "461001" },
              { name: { en: "Itarsi", hi: "इटारसी", mr: "इटारसी" }, pincode: "461111" },
              { name: { en: "Pipariya", hi: "पिपरिया", mr: "पिपरिया" }, pincode: "461775" },
              { name: { en: "Sohagpur", hi: "सोहागपूर", mr: "सोहागपूर" }, pincode: "461771" },
              { name: { en: "Bankhedi", hi: "बांधखेडी", mr: "बांधखेडी" }, pincode: "461771" }
            ]
          },
          {
            name: { en: "Itarsi", hi: "इटारसी", mr: "इटारसी" },
            villages: [
              { name: { en: "Itarsi", hi: "इटारसी", mr: "इटारसी" }, pincode: "461111" },
              { name: { en: "Hoshangabad", hi: "होशंगाबाद", mr: "होशंगाबाद" }, pincode: "461111" },
              { name: { en: "Bangras", hi: "बांगरास", mr: "बांगरास" }, pincode: "461111" },
              { name: { en: "Saliya", hi: "सालिया", mr: "सालिया" }, pincode: "461111" }
            ]
          },
          {
            name: { en: "Pipariya", hi: "पिपरिया", mr: "पिपरिया" },
            villages: [
              { name: { en: "Pipariya", hi: "पिपरिया", mr: "पिपरिया" }, pincode: "461775" },
              { name: { en: "Sohagpur", hi: "सोहागपूर", mr: "सोहागपूर" }, pincode: "461771" },
              { name: { en: "Bankhedi", hi: "बांधखेडी", mr: "बांधखेडी" }, pincode: "461771" },
              { name: { en: "K那头", hi: "केंकी", mr: "केंकी" }, pincode: "461775" }
            ]
          },
        ]
      },

      // ── Harda ─────────────────────────────────────────────
      {
        name: { en: "Harda", hi: "हरदा", mr: "हरदा" },
        tehsils: [
          {
            name: { en: "Harda", hi: "हरदा", mr: "हरदा" },
            villages: [
              { name: { en: "Harda City", hi: "हरदा शहर", mr: "हरदा शहर" }, pincode: "461331" },
              { name: { en: "Timarni", hi: "तीमरनी", mr: "तीमरनी" }, pincode: "461228" },
              { name: { en: "Khirkiya", hi: "खिरकीया", mr: "खिरकीया" }, pincode: "461441" },
              { name: { en: "Makronia", hi: "मक्रोनिया", mr: "मक्रोनिया" }, pincode: "461331" },
              { name: { en: "Handiya", hi: "हंडिया", mr: "हंडिया" }, pincode: "461331" }
            ]
          },
          {
            name: { en: "Timarni", hi: "तीमरनी", mr: "तीमरनी" },
            villages: [
              { name: { en: "Timarni", hi: "तीमरनी", mr: "तीमरनी" }, pincode: "461228" },
              { name: { en: "Harda", hi: "हरदा", mr: "हरदा" }, pincode: "461228" },
              { name: { en: "Khirkiya", hi: "खिरकीया", mr: "खिरकीया" }, pincode: "461228" },
              { name: { en: "Dongargaon", hi: "डोंगरगांव", mr: "डोंगरगांव" }, pincode: "461228" }
            ]
          },
          {
            name: { en: "Khirkiya", hi: "खिरकीया", mr: "खिरकीया" },
            villages: [
              { name: { en: "Khirkiya", hi: "खिरकीया", mr: "खिरकीया" }, pincode: "461441" },
              { name: { en: "Harda", hi: "हरदा", mr: "हरदा" }, pincode: "461441" },
              { name: { en: "Timarni", hi: "तीमरनी", mr: "तीमरनी" }, pincode: "461441" },
              { name: { en: "Nagjhiri", hi: "नागझिरी", mr: "नागझिरी" }, pincode: "461441" }
            ]
          },
        ]
      },

      // ── Betul ─────────────────────────────────────────────
      {
        name: { en: "Betul", hi: "बैतूल", mr: "बैतूल" },
        tehsils: [
{
            name: { en: "Betul", hi: "बैतूल", mr: "बैतूल" },
            villages: [
              { name: { en: "Betul City", hi: "बैतूल शहर", mr: "बैतूल शहर" }, pincode: "460001" },
              { name: { en: "Multai", hi: "मुलताई", mr: "मुलताई" }, pincode: "460661" },
              { name: { en: "Amla", hi: "आमला", mr: "आमला" }, pincode: "460553" },
              { name: { en: "Bhainsdehi", hi: "भैंसदेही", mr: "भैंसदेही" }, pincode: "460002" },
              { name: { en: "Sarni", hi: "सारनी", mr: "सारनी" }, pincode: "460447" }
            ]
          },
          {
            name: { en: "Multai", hi: "मुलताई", mr: "मुलताई" },
            villages: [
              { name: { en: "Multai", hi: "मुलताई", mr: "मुलताई" }, pincode: "460661" },
              { name: { en: "Betul", hi: "बैतूल", mr: "बैतूल" }, pincode: "460661" },
              { name: { en: "Chand", hi: "चांद", mr: "चांद" }, pincode: "460661" },
              { name: { en: "Kurseli", hi: "कुर्सेली", mr: "कुर्सेली" }, pincode: "460661" }
            ]
          },
          {
            name: { en: "Amla", hi: "आमला", mr: "आमला" },
            villages: [
              { name: { en: "Amla", hi: "आमला", mr: "आमला" }, pincode: "460553" },
              { name: { en: "Betul", hi: "बैतूल", mr: "बैतूल" }, pincode: "460553" },
              { name: { en: "Hatji", hi: "हातजी", mr: "हातजी" }, pincode: "460553" },
              { name: { en: "Jamai", hi: "जमाई", mr: "जमाई" }, pincode: "460553" }
            ]
          },
          {
            name: { en: "Bhainsdehi", hi: "भैंसदेही", mr: "भैंसदेही" },
            villages: [
              { name: { en: "Bhainsdehi", hi: "भैंसदेही", mr: "भैंसदेही" }, pincode: "460002" },
              { name: { en: "Athgaon", hi: "अठगाव", mr: "अठगाव" }, pincode: "460002" },
              { name: { en: "Kusmi", hi: "कुसमी", mr: "कुसमी" }, pincode: "460002" },
              { name: { en: "Bhouma", hi: "भौमा", mr: "भौमा" }, pincode: "460002" }
            ]
          },
        ]
      },

      // ── Raisen ────────────────────────────────────────────
      {
        name: { en: "Raisen", hi: "रायसेन", mr: "रायसेन" },
        tehsils: [
          {
            name: { en: "Raisen", hi: "रायसेन", mr: "रायसेन" },
            villages: [
              { name: { en: "Raisen City", hi: "रायसेन शहर", mr: "रायसेन शहर" }, pincode: "464551" },
              { name: { en: "Mandideep", hi: "मंडीदीप", mr: "मंडीदीप" }, pincode: "462046" },
              { name: { en: "Sanchi", hi: "साँची", mr: "सांची" }, pincode: "464661" },
              { name: { en: "Goharganj", hi: "गोहरगंज", mr: "गोहरगंज" }, pincode: "464551" },
              { name: { en: "Badi", hi: "बडी", mr: "बडी" }, pincode: "464551" }
            ]
          },
          {
            name: { en: "Mandideep", hi: "मंडीदीप", mr: "मंडीदीप" },
            villages: [
              { name: { en: "Mandideep", hi: "मंडीदीप", mr: "मंडीदीप" }, pincode: "462046" },
              { name: { en: "Raisen", hi: "रायसेन", mr: "रायसेन" }, pincode: "462046" },
              { name: { en: "Bhopal", hi: "भोपाल", mr: "भोपाल" }, pincode: "462046" },
              { name: { en: "Hoshangabad", hi: "होशंगाबाद", mr: "होशंगाबाद" }, pincode: "462046" }
            ]
          },
          {
            name: { en: "Sanchi", hi: "साँची", mr: "सांची" },
            villages: [
              { name: { en: "Sanchi", hi: "साँची", mr: "सांची" }, pincode: "464661" },
              { name: { en: "Raisen", hi: "रायसेन", mr: "रायसेन" }, pincode: "464661" },
              { name: { en: "Vidisha", hi: "विदिशा", mr: "विदिशा" }, pincode: "464661" },
              { name: { en: "Goharganj", hi: "गोहरगंज", mr: "गोहरगंज" }, pincode: "464661" }
            ]
          },
        ]
      },

      // ── Sehore ────────────────────────────────────────────
      {
        name: { en: "Sehore", hi: "सीहोर", mr: "सीहोर" },
        tehsils: [
          {
            name: { en: "Sehore", hi: "सीहोर", mr: "सीहोर" },
            villages: [
              { name: { en: "Sehore City", hi: "सीहोर शहर", mr: "सीहोर शहर" }, pincode: "466001" },
              { name: { en: "Ashta", hi: "आष्टा", mr: "आष्टा" }, pincode: "466116" },
              { name: { en: "Nasrullaganj", hi: "नसरुल्लागंज", mr: "नसरुल्लागंज" }, pincode: "466331" },
              { name: { en: "Budhni", hi: "बुधनी", mr: "बुधनी" }, pincode: "466001" },
              { name: { en: "Ichhawar", hi: "इच्छावर", mr: "इच्छावर" }, pincode: "466001" }
            ]
          },
          {
            name: { en: "Ashta", hi: "आष्टा", mr: "आष्टा" },
            villages: [
              { name: { en: "Ashta", hi: "आष्टा", mr: "आष्टा" }, pincode: "466116" },
              { name: { en: "Sehore", hi: "सीहोर", mr: "सीहोर" }, pincode: "466116" },
              { name: { en: "Nasrullaganj", hi: "नसरुल्लागंज", mr: "नसरुल्लागंज" }, pincode: "466116" },
              { name: { en: "Bhavkhedi", hi: "भावखेडी", mr: "भावखेडी" }, pincode: "466116" }
            ]
          },
          {
            name: { en: "Nasrullaganj", hi: "नसरुल्लागंज", mr: "नसरुल्लागंज" },
            villages: [
              { name: { en: "Nasrullaganj", hi: "नसरुल्लागंज", mr: "नसरुल्लागंज" }, pincode: "466331" },
              { name: { en: "Sehore", hi: "सीहोर", mr: "सीहोर" }, pincode: "466331" },
              { name: { en: "Ashta", hi: "आष्टा", mr: "आष्टा" }, pincode: "466331" },
              { name: { en: "Jameri", hi: "जामेरी", mr: "जामेरी" }, pincode: "466331" }
            ]
          },
        ]
      },

      // ── Vidisha ───────────────────────────────────────────
      {
        name: { en: "Vidisha", hi: "विदिशा", mr: "विदिशा" },
        tehsils: [
          {
            name: { en: "Vidisha", hi: "विदिशा", mr: "विदिशा" },
            villages: [
              { name: { en: "Vidisha City", hi: "विदिशा शहर", mr: "विदिशा शहर" }, pincode: "464001" },
              { name: { en: "Basoda", hi: "बासौदा", mr: "बासौदा" }, pincode: "464221" },
              { name: { en: "Ganjbasoda", hi: "गंजबासौदा", mr: "गंजबासौदा" }, pincode: "464221" },
              { name: { en: "Nateran", hi: "नटेरन", mr: "नटेरन" }, pincode: "464001" },
              { name: { en: "Kurwai", hi: "कुर्वा", mr: "कुर्वा" }, pincode: "464001" }
            ]
          },
          {
            name: { en: "Basoda", hi: "बासौदा", mr: "बासौदा" },
            villages: [
              { name: { en: "Basoda", hi: "बासौदा", mr: "बासौदा" }, pincode: "464221" },
              { name: { en: "Ganjbasoda", hi: "गंजबासौदा", mr: "गंजबासौदा" }, pincode: "464221" },
              { name: { en: "Vidisha", hi: "विदिशा", mr: "विदिशा" }, pincode: "464221" },
              { name: { en: "Sironj", hi: "सिरोंज", mr: "सिरोंज" }, pincode: "464221" }
            ]
          },
          {
            name: { en: "Ganjbasoda", hi: "गंजबासौदा", mr: "गंजबासौदा" },
            villages: [
              { name: { en: "Ganjbasoda", hi: "गंजबासौदा", mr: "गंजबासौदा" }, pincode: "464221" },
              { name: { en: "Basoda", hi: "बासौदा", mr: "बासौदा" }, pincode: "464221" },
              { name: { en: "Vidisha", hi: "विदिशा", mr: "विदिशा" }, pincode: "464221" },
              { name: { en: "Gyara", hi: "ग्यारा", mr: "ग्यारा" }, pincode: "464221" }
            ]
          },
        ]
      },

      // ── Ratlam ────────────────────────────────────────────
      {
        name: { en: "Ratlam", hi: "रतलाम", mr: "रतलाम" },
        tehsils: [
          {
            name: { en: "Ratlam City", hi: "रतलाम शहर", mr: "रतलाम शहर" },
            villages: [
              { name: { en: "Ratlam City", hi: "रतलाम शहर", mr: "रतलाम शहर" }, pincode: "457001" },
              { name: { en: "Sailana", hi: "सैलाना", mr: "सैलाना" }, pincode: "457550" },
              { name: { en: "Jaora", hi: "जावरा", mr: "जावरा" }, pincode: "457226" },
              { name: { en: "Alote", hi: "आलोट", mr: "आलोट" }, pincode: "457001" },
              { name: { en: "Namli", hi: "नामली", mr: "नामली" }, pincode: "457001" }
            ]
          },
          {
            name: { en: "Sailana", hi: "सैलाना", mr: "सैलाना" },
            villages: [
              { name: { en: "Sailana", hi: "सैलाना", mr: "सैलाना" }, pincode: "457550" },
              { name: { en: "Ratlam", hi: "रतलाम", mr: "रतलाम" }, pincode: "457550" },
              { name: { en: "Banswara", hi: "बांसवाडा", mr: "बांसवाडा" }, pincode: "457550" },
              { name: { en: "Gyanpura", hi: "ज्ञानपूरा", mr: "ज्ञानपूरा" }, pincode: "457550" }
            ]
          },
          {
            name: { en: "Jaora", hi: "जावरा", mr: "जावरा" },
            villages: [
              { name: { en: "Jaora", hi: "जावरा", mr: "जावरा" }, pincode: "457226" },
              { name: { en: "Ratlam", hi: "रतलाम", mr: "रतलाम" }, pincode: "457226" },
              { name: { en: "Piploda", hi: "पिपलोदा", mr: "पिपलोदा" }, pincode: "457226" },
              { name: { en: "Nalbadiya", hi: "नलबडिया", mr: "नलबडिया" }, pincode: "457226" }
            ]
          },
        ]
      },

      // ── Ujjain ────────────────────────────────────────────
      {
        name: { en: "Ujjain", hi: "उज्जैन", mr: "उज्जैन" },
        tehsils: [
          {
            name: { en: "Ujjain City", hi: "उज्जैन शहर", mr: "उज्जैन शहर" },
            villages: [
              { name: { en: "Freeganj", hi: "फ्री गंज", mr: "फ्री गंज" }, pincode: "456001" },
              { name: { en: "Madhavnagar", hi: "माधवनगर", mr: "माधवनगर" }, pincode: "456006" },
              { name: { en: "Mahakal", hi: "महाकाल", mr: "महाकाल" }, pincode: "456001" },
              { name: { en: "Dewas Gate", hi: "देवास गेट", mr: "देवास गेट" }, pincode: "456001" },
              { name: { en: "Bajaj Nagar", hi: "बजाज नगर", mr: "बजाज नगर" }, pincode: "456001" },
              { name: { en: "Ujjain", hi: "उज्जैन", mr: "उज्जैन" }, pincode: "456001" }
            ]
          },
          {
            name: { en: "Barnagar", hi: "बड़नगर", mr: "बड़नगर" },
            villages: [
              { name: { en: "Barnagar", hi: "बड़नगर", mr: "बड़नगर" }, pincode: "456771" },
              { name: { en: "Ujjain", hi: "उज्जैन", mr: "उज्जैन" }, pincode: "456771" },
              { name: { en: "Blam", hi: "ब्लाम", mr: "ब्लाम" }, pincode: "456771" },
              { name: { en: "Khalwa", hi: "खलवा", mr: "खलवा" }, pincode: "456771" }
            ]
          },
          {
            name: { en: "Tarana", hi: "तराना", mr: "तराना" },
            villages: [
              { name: { en: "Tarana", hi: "तराना", mr: "तराना" }, pincode: "456661" },
              { name: { en: "Makshi", hi: "मक्खी", mr: "मक्खी" }, pincode: "456661" },
              { name: { en: "Pedmi", hi: "पेडमी", mr: "पेडमी" }, pincode: "456661" },
              { name: { en: "Kanasiya", hi: "कनासिया", mr: "कनासिया" }, pincode: "456661" }
            ]
          },
          {
            name: { en: "Nagda", hi: "नागदा", mr: "नागदा" },
            villages: [
              { name: { en: "Nagda", hi: "नागदा", mr: "नागदा" }, pincode: "456335" },
              { name: { en: "Unhel", hi: "उंहेल", mr: "उंहेल" }, pincode: "456335" },
              { name: { en: "Mahidpur", hi: "महिदपूर", mr: "महिदपूर" }, pincode: "456335" },
              { name: { en: "Lakheswar", hi: "लखेश्वर", mr: "लखेश्वर" }, pincode: "456335" }
            ]
          },
        ]
      },

      // ── Dewas ─────────────────────────────────────────────
      {
        name: { en: "Dewas", hi: "देवास", mr: "देवास" },
        tehsils: [
          {
            name: { en: "Dewas", hi: "देवास", mr: "देवास" },
            villages: [
              { name: { en: "Dewas City", hi: "देवास शहर", mr: "देवास शहर" }, pincode: "455001" },
              { name: { en: "Kannod", hi: "कन्नौद", mr: "कन्नौद" }, pincode: "455332" },
              { name: { en: "Sonkatch", hi: "सोनकच्छ", mr: "सोनकच्छ" }, pincode: "455118" },
              { name: { en: "Bagli", hi: "बागली", mr: "बागली" }, pincode: "455001" },
              { name: { en: "Kantaphod", hi: "कांटाफोड", mr: "कांटाफोड" }, pincode: "455001" }
            ]
          },
          {
            name: { en: "Kannod", hi: "कन्नौद", mr: "कन्नौद" },
            villages: [
              { name: { en: "Kannod", hi: "कन्नौद", mr: "कन्नौद" }, pincode: "455332" },
              { name: { en: "Dewas", hi: "देवास", mr: "देवास" }, pincode: "455332" },
              { name: { en: "Banskhedi", hi: "बानसखेडी", mr: "बानसखेडी" }, pincode: "455332" },
              { name: { en: "Kalyanpur", hi: "कल्याणपूर", mr: "कल्याणपूर" }, pincode: "455332" }
            ]
          },
          {
            name: { en: "Sonkatch", hi: "सोनकच्छ", mr: "सोनकच्छ" },
            villages: [
              { name: { en: "Sonkatch", hi: "सोनकच्छ", mr: "सोनकच्छ" }, pincode: "455118" },
              { name: { en: "Bhaur", hi: "भाउर", mr: "भाउर" }, pincode: "455118" },
              { name: { en: "Jhot", hi: "झोट", mr: "झोट" }, pincode: "455118" },
              { name: { en: "Sontl", hi: "सोनतला", mr: "सोनतला" }, pincode: "455118" }
            ]
          },
        ]
      },

      // ── Mandsaur ──────────────────────────────────────────
      {
        name: { en: "Mandsaur", hi: "मंदसौर", mr: "मंदसौर" },
        tehsils: [
          {
            name: { en: "Mandsaur", hi: "मंदसौर", mr: "मंदसौर" },
            villages: [
              { name: { en: "Mandsaur City", hi: "मंदसौर शहर", mr: "मंदसौर शहर" }, pincode: "458001" },
              { name: { en: "Neemuch", hi: "नीमच", mr: "नीमच" }, pincode: "458441" },
              { name: { en: "Sitamau", hi: "सीतामऊ", mr: "सीतामऊ" }, pincode: "458990" },
              { name: { en: "Bhanpura", hi: "भानपुरा", mr: "भानपुरा" }, pincode: "458001" },
              { name: { en: "Garoth", hi: "गरोठ", mr: "गरोठ" }, pincode: "458001" }
            ]
          },
          {
            name: { en: "Neemuch", hi: "नीमच", mr: "नीमच" },
            villages: [
              { name: { en: "Neemuch", hi: "नीमच", mr: "नीमच" }, pincode: "458441" },
              { name: { en: "Mandsaur", hi: "मंदसौर", mr: "मंदसौर" }, pincode: "458441" },
              { name: { en: "Kukreshwar", hi: "कुकरेश्वर", mr: "कुकरेश्वर" }, pincode: "458441" },
              { name: { en: "Jawad", hi: "जावद", mr: "जावद" }, pincode: "458441" }
            ]
          },
          {
            name: { en: "Sitamau", hi: "सीतामऊ", mr: "सीतामऊ" },
            villages: [
              { name: { en: "Sitamau", hi: "सीतामऊ", mr: "सीतामऊ" }, pincode: "458990" },
              { name: { en: "Mandsaur", hi: "मंदसौर", mr: "मंदसौर" }, pincode: "458990" },
              { name: { en: "Bhanpura", hi: "भानपुरा", mr: "भानपुरा" }, pincode: "458990" },
              { name: { en: "Shamgarh", hi: "शामगढ़", mr: "शामगढ" }, pincode: "458990" }
            ]
          },
        ]
      },

      // ── Neemuch ───────────────────────────────────────────
      {
        name: { en: "Neemuch", hi: "नीमच", mr: "नीमच" },
        tehsils: [
          {
            name: { en: "Neemuch", hi: "नीमच", mr: "नीमच" },
            villages: [
              { name: { en: "Neemuch City", hi: "नीमच शहर", mr: "नीमच शहर" }, pincode: "458441" },
              { name: { en: "Manasa", hi: "मनासा", mr: "मनासा" }, pincode: "458110" },
              { name: { en: "Jawad", hi: "जावद", mr: "जावद" }, pincode: "458441" },
              { name: { en: "Kukreshwar", hi: "कुकरेश्वर", mr: "कुकरेश्वर" }, pincode: "458441" }
            ]
          },
          {
            name: { en: "Manasa", hi: "मनासा", mr: "मनासा" },
            villages: [
              { name: { en: "Manasa", hi: "मनासा", mr: "मनासा" }, pincode: "458110" },
              { name: { en: "Neemuch", hi: "नीमच", mr: "नीमच" }, pincode: "458110" },
              { name: { en: "Bhanpura", hi: "भानपुरा", mr: "भानपुरा" }, pincode: "458110" },
              { name: { en: "Singoli", hi: "सिंगोली", mr: "सिंगोली" }, pincode: "458110" }
            ]
          },
        ]
      },

      // ── Shajapur ──────────────────────────────────────────
      {
        name: { en: "Shajapur", hi: "शाजापुर", mr: "शाजापूर" },
        tehsils: [
          {
            name: { en: "Shajapur", hi: "शाजापुर", mr: "शाजापूर" },
            villages: [
              { name: { en: "Shajapur City", hi: "शाजापुर शहर", mr: "शाजापूर शहर" }, pincode: "465001" },
              { name: { en: "Agar Malwa", hi: "आगर मालवा", mr: "आगर मालवा" }, pincode: "465441" },
              { name: { en: "Maksi", hi: "माक्सी", mr: "माक्सी" }, pincode: "465001" },
              { name: { en: "Shujalpur", hi: "शुजालपुर", mr: "शुजालपुर" }, pincode: "465001" },
              { name: { en: "Kalapi", hi: "कलापी", mr: "कलापी" }, pincode: "465001" }
            ]
          },
          {
            name: { en: "Agar Malwa", hi: "आगर मालवा", mr: "आगर मालवा" },
            villages: [
              { name: { en: "Agar Malwa", hi: "आगर मालवा", mr: "आगर मालवा" }, pincode: "465441" },
              { name: { en: "Shajapur", hi: "शाजापुर", mr: "शाजापूर" }, pincode: "465441" },
              { name: { en: "Maksi", hi: "माक्सी", mr: "माक्सी" }, pincode: "465441" },
              { name: { en: "Nalkehwa", hi: "नलखेवा", mr: "नलखेवा" }, pincode: "465441" }
            ]
          },
        ]
      },

      // ── Rajgarh ───────────────────────────────────────────
      {
        name: { en: "Rajgarh", hi: "राजगढ़", mr: "राजगड" },
        tehsils: [
          {
            name: { en: "Rajgarh", hi: "राजगढ़", mr: "राजगड" },
            villages: [
              { name: { en: "Rajgarh City", hi: "राजगढ़ शहर", mr: "राजगड शहर" }, pincode: "465661" },
              { name: { en: "Narsinghgarh", hi: "नरसिंहगढ़", mr: "नरसिंहगड" }, pincode: "465669" },
              { name: { en: "Biaora", hi: "ब्यावरा", mr: "ब्यावरा" }, pincode: "465674" },
              { name: { en: "Sarangpur", hi: "सारंगपुर", mr: "सारंगपुर" }, pincode: "465651" },
              { name: { en: "Khilchipur", hi: "खिलचीपुर", mr: "खिलचीपुर" }, pincode: "465679" }
            ]
          },
          {
            name: { en: "Narsinghgarh", hi: "नरसिंहगढ़", mr: "नरसिंहगड" },
            villages: [
              { name: { en: "Narsinghgarh", hi: "नरसिंहगढ़", mr: "नरसिंहगड" }, pincode: "465669" },
              { name: { en: "Rajgarh", hi: "राजगढ़", mr: "राजगड" }, pincode: "465669" },
              { name: { en: "Biaora", hi: "ब्यावरा", mr: "ब्यावरा" }, pincode: "465669" },
              { name: { en: "Purshottampura", hi: "पूरुषोत्तमपुरा", mr: "पूरुषोत्तमपुरा" }, pincode: "465669" }
            ]
          },
          {
            name: { en: "Biaora", hi: "ब्यावरा", mr: "ब्यावरा" },
            villages: [
              { name: { en: "Biaora", hi: "ब्यावरा", mr: "ब्यावरा" }, pincode: "465674" },
              { name: { en: "Rajgarh", hi: "राजगढ़", mr: "राजगड" }, pincode: "465674" },
              { name: { en: "Narsinghgarh", hi: "नरसिंहगढ़", mr: "नरसिंहगड" }, pincode: "465674" },
              { name: { en: "Maksudiya", hi: "मक्सूदिया", mr: "मक्सूदिया" }, pincode: "465674" }
            ]
          },
        ]
      },

      // ── Guna ──────────────────────────────────────────────
      {
        name: { en: "Guna", hi: "गुना", mr: "गुना" },
        tehsils: [
          {
            name: { en: "Guna", hi: "गुना", mr: "गुना" },
            villages: [
              { name: { en: "Guna City", hi: "गुना शहर", mr: "गुना शहर" }, pincode: "473001" },
              { name: { en: "Raghogarh", hi: "राघौगढ़", mr: "राघौगड" }, pincode: "473118" },
              { name: { en: "Ashoknagar", hi: "अशोकनगर", mr: "अशोकनगर" }, pincode: "473001" },
              { name: { en: "Bamori", hi: "बामोरी", mr: "बामोरी" }, pincode: "473001" },
              { name: { en: "Kumbhraj", hi: "कुम्भराज", mr: "कुम्भराज" }, pincode: "473001" }
            ]
          },
          {
            name: { en: "Raghogarh", hi: "राघौगढ़", mr: "राघौगड" },
            villages: [
              { name: { en: "Raghogarh", hi: "राघौगढ़", mr: "राघौगड" }, pincode: "473118" },
              { name: { en: "Guna", hi: "गुना", mr: "गुना" }, pincode: "473118" },
              { name: { en: "Makshi", hi: "मक्खी", mr: "मक्खी" }, pincode: "473118" },
              { name: { en: "Bamori", hi: "बामोरी", mr: "बामोरी" }, pincode: "473118" }
            ]
          },
        ]
      },

      // ── Ashoknagar ─────────────────────────────────────────
      {
        name: { en: "Ashoknagar", hi: "अशोकनगर", mr: "अशोकनगर" },
        tehsils: [
          {
            name: { en: "Ashoknagar", hi: "अशोकनगर", mr: "अशोकनगर" },
            villages: [
              { name: { en: "Ashoknagar City", hi: "अशोकनगर शहर", mr: "अशोकनगर शहर" }, pincode: "473331" },
              { name: { en: "Shadhora", hi: "शाहदहरा", mr: "शाहदहरा" }, pincode: "473331" },
              { name: { en: "Chandni", hi: "चांदनी", mr: "चांदनी" }, pincode: "473331" },
              { name: { en: "Isagarh", hi: "इसागढ़", mr: "इसागढ" }, pincode: "473331" },
              { name: { en: "Mughili", hi: "मुगिली", mr: "मुगिली" }, pincode: "473331" }
            ]
          },
          {
            name: { en: "Shadhora", hi: "शाहदहरा", mr: "शाहदहरा" },
            villages: [
              { name: { en: "Shadhora", hi: "शाहदहरा", mr: "शाहदहरा" }, pincode: "473331" },
              { name: { en: "Ashoknagar", hi: "अशोकनगर", mr: "अशोकनगर" }, pincode: "473331" },
              { name: { en: "Chandni", hi: "चांदनी", mr: "चांदनी" }, pincode: "473331" },
              { name: { en: "Mughili", hi: "मुगिली", mr: "मुगिली" }, pincode: "473331" }
            ]
          },
          {
            name: { en: "Isagarh", hi: "इसागढ़", mr: "इसागढ" },
            villages: [
              { name: { en: "Isagarh", hi: "इसागढ़", mr: "इसागढ" }, pincode: "473331" },
              { name: { en: "Ashoknagar", hi: "अशोकनगर", mr: "अशोकनगर" }, pincode: "473331" },
              { name: { en: "Shadhora", hi: "शाहदहरा", mr: "शाहदहरा" }, pincode: "473331" },
              { name: { en: "Kumbhraj", hi: "कुम्भराज", mr: "कुम्भराज" }, pincode: "473331" }
            ]
          },
        ]
      },

      // ── Shivpuri ──────────────────────────────────────────
      {
        name: { en: "Shivpuri", hi: "शिवपुरी", mr: "शिवपुरी" },
        tehsils: [
          {
            name: { en: "Shivpuri", hi: "शिवपुरी", mr: "शिवपुरी" },
            villages: [
              { name: { en: "Shivpuri City", hi: "शिवपुरी शहर", mr: "शिवपुरी शहर" }, pincode: "473551" },
              { name: { en: "Pichhore", hi: "पिछोर", mr: "पिछोर" }, pincode: "473770" },
              { name: { en: "Kolaras", hi: "कोलारस", mr: "कोलारस" }, pincode: "473440" },
              { name: { en: "Narwar", hi: "नरवर", mr: "नरवर" }, pincode: "473551" },
              { name: { en: "Badarwas", hi: "बदरवास", mr: "बदरवास" }, pincode: "473551" }
            ]
          },
          {
            name: { en: "Pichhore", hi: "पिछोर", mr: "पिछोर" },
            villages: [
              { name: { en: "Pichhore", hi: "पिछोर", mr: "पिछोर" }, pincode: "473770" },
              { name: { en: "Shivpuri", hi: "शिवपुरी", mr: "शिवपुरी" }, pincode: "473770" },
              { name: { en: "Kolaras", hi: "कोलारस", mr: "कोलारस" }, pincode: "473770" },
              { name: { en: "Pohri", hi: "पोहरी", mr: "पोहरी" }, pincode: "473770" }
            ]
          },
          {
            name: { en: "Kolaras", hi: "कोलारस", mr: "कोलारस" },
            villages: [
              { name: { en: "Kolaras", hi: "कोलारस", mr: "कोलारस" }, pincode: "473440" },
              { name: { en: "Shivpuri", hi: "शिवपुरी", mr: "शिवपुरी" }, pincode: "473440" },
              { name: { en: "Narwar", hi: "नरवर", mr: "नरवर" }, pincode: "473440" },
              { name: { en: "Pipra", hi: "पिपरा", mr: "पिपरा" }, pincode: "473440" }
            ]
          },
        ]
      },

      // ── Datia ─────────────────────────────────────────────
      {
        name: { en: "Datia", hi: "दतिया", mr: "दतिया" },
        tehsils: [
          {
            name: { en: "Datia", hi: "दतिया", mr: "दतिया" },
            villages: [
              { name: { en: "Datia City", hi: "दतिया शहर", mr: "दतिया शहर" }, pincode: "475661" },
              { name: { en: "Sewda", hi: "सेवड़ा", mr: "सेवडा" }, pincode: "475686" },
              { name: { en: "Bhils", hi: "भील्स", mr: "भील्स" }, pincode: "475661" },
              { name: { en: "Kailash", hi: "कैलाश", mr: "कैलाश" }, pincode: "475661" },
              { name: { en: "Kurd", hi: "कुर्ड", mr: "कुर्ड" }, pincode: "475661" }
            ]
          },
          {
            name: { en: "Sewda", hi: "सेवड़ा", mr: "सेवडा" },
            villages: [
              { name: { en: "Sewda", hi: "सेवड़ा", mr: "सेवडा" }, pincode: "475686" },
              { name: { en: "Datia", hi: "दतिया", mr: "दतिया" }, pincode: "475686" },
              { name: { en: "Bajor", hi: "बजोर", mr: "बजोर" }, pincode: "475686" },
              { name: { en: "Kamleshwar", hi: "कमलेश्वर", mr: "कमलेश्वर" }, pincode: "475686" }
            ]
          },
        ]
      },

      // ── Bhind ─────────────────────────────────────────────
      {
        name: { en: "Bhind", hi: "भिंड", mr: "भिंड" },
        tehsils: [
          {
            name: { en: "Bhind", hi: "भिंड", mr: "भिंड" },
            villages: [
              { name: { en: "Bhind City", hi: "भिंड शहर", mr: "भिंड शहर" }, pincode: "477001" },
              { name: { en: "Mehgaon", hi: "मेहगांव", mr: "मेहगाव" }, pincode: "477116" },
              { name: { en: "Lahar", hi: "लहार", mr: "लहार" }, pincode: "477445" },
              { name: { en: "Gohad", hi: "गोहad", mr: "गोहड" }, pincode: "477001" },
              { name: { en: "Ron", hi: "रोण", mr: "रोण" }, pincode: "477001" }
            ]
          },
          {
            name: { en: "Mehgaon", hi: "मेहगांव", mr: "मेहगाव" },
            villages: [
              { name: { en: "Mehgaon", hi: "मेहगांव", mr: "मेहगाव" }, pincode: "477116" },
              { name: { en: "Bhind", hi: "भिंड", mr: "भिंड" }, pincode: "477116" },
              { name: { en: "Phuphkuar", hi: "फूफकुआर", mr: "फूफकुआर" }, pincode: "477116" },
              { name: { en: "Chandpura", hi: "चांदपूरा", mr: "चांदपूरा" }, pincode: "477116" }
            ]
          },
          {
            name: { en: "Lahar", hi: "लहार", mr: "लहार" },
            villages: [
              { name: { en: "Lahar", hi: "लहार", mr: "लहार" }, pincode: "477445" },
              { name: { en: "Bhind", hi: "भिंड", mr: "भिंड" }, pincode: "477445" },
              { name: { en: "Iklh", hi: "इकळ्ह", mr: "इकळ्ह" }, pincode: "477445" },
              { name: { en: "Sirmaur", hi: "सीरमौर", mr: "सीरमौर" }, pincode: "477445" }
            ]
          },
        ]
      },

      // ── Morena ────────────────────────────────────────────
      {
        name: { en: "Morena", hi: "मुरैना", mr: "मुरैना" },
        tehsils: [
          {
            name: { en: "Morena", hi: "मुरैना", mr: "मुरैना" },
            villages: [
              { name: { en: "Morena City", hi: "मुरैना शहर", mr: "मुरैना शहर" }, pincode: "476001" },
              { name: { en: "Ambah", hi: "अम्बाह", mr: "अंबाह" }, pincode: "476111" },
              { name: { en: "Joura", hi: "जौरा", mr: "जौरा" }, pincode: "476221" },
              { name: { en: "Bhind", hi: "भिंड", mr: "भिंड" }, pincode: "476001" },
              { name: { en: "Gwalior", hi: "ग्वालियर", mr: "ग्वाल्हेर" }, pincode: "476001" }
            ]
          },
          {
            name: { en: "Ambah", hi: "अम्बाह", mr: "अंबाह" },
            villages: [
              { name: { en: "Ambah", hi: "अम्बाह", mr: "अंबाह" }, pincode: "476111" },
              { name: { en: "Morena", hi: "मुरैना", mr: "मुरैना" }, pincode: "476111" },
              { name: { en: "Jhundpura", hi: "झुंडपूरा", mr: "झुंडपूरा" }, pincode: "476111" },
              { name: { en: "Kudails", hi: "कुदैल", mr: "कुदैल" }, pincode: "476111" }
            ]
          },
          {
            name: { en: "Joura", hi: "जौरा", mr: "जौरा" },
            villages: [
              { name: { en: "Joura", hi: "जौरा", mr: "जौरा" }, pincode: "476221" },
              { name: { en: "Porsa", hi: "पोर्सा", mr: "पोर्सा" }, pincode: "476221" },
              { name: { en: "Morena", hi: "मुरैना", mr: "मुरैना" }, pincode: "476221" },
              { name: { en: "Senol", hi: "सेनोल", mr: "सेनोल" }, pincode: "476221" }
            ]
          },
        ]
      },

      // ── Sheopur ───────────────────────────────────────────
      {
        name: { en: "Sheopur", hi: "श्योपुर", mr: "श्योपूर" },
        tehsils: [
          {
            name: { en: "Sheopur", hi: "श्योपुर", mr: "श्योपूर" },
            villages: [
              { name: { en: "Sheopur City", hi: "श्योपुर शहर", mr: "श्योपूर शहर" }, pincode: "476337" },
              { name: { en: "Vijaypur", hi: "विजयपुर", mr: "विजयपूर" }, pincode: "476339" },
              { name: { en: "Baroda", hi: "बरोडा", mr: "बरोडा" }, pincode: "476337" },
              { name: { en: "Sakpura", hi: "साकपूरा", mr: "साकपूरा" }, pincode: "476337" }
            ]
          },
          {
            name: { en: "Vijaypur", hi: "विजयपुर", mr: "विजयपूर" },
            villages: [
              { name: { en: "Vijaypur", hi: "विजयपुर", mr: "विजयपूर" }, pincode: "476339" },
              { name: { en: "Sheopur", hi: "श्योपुर", mr: "श्योपूर" }, pincode: "476339" },
              { name: { en: "Kechha", hi: "केछा", mr: "केछा" }, pincode: "476339" },
              { name: { en: "Pachola", hi: "पचोला", mr: "पचोला" }, pincode: "476339" }
            ]
          },
        ]
      },

      // ── Sagar ─────────────────────────────────────────────
      {
        name: { en: "Sagar", hi: "सागर", mr: "सागर" },
        tehsils: [
          {
            name: { en: "Sagar City", hi: "सागर शहर", mr: "सागर शहर" },
            villages: [
              { name: { en: "Sagar City", hi: "सागर शहर", mr: "सागर शहर" }, pincode: "470001" },
              { name: { en: "Banda", hi: "बांदा", mr: "बांदा" }, pincode: "470663" },
              { name: { en: "Rehli", hi: "रहली", mr: "रहली" }, pincode: "470227" },
              { name: { en: "Garhakota", hi: "गढ़ाकोटा", mr: "गढाकोटा" }, pincode: "470335" },
              { name: { en: "Makronia", hi: "मकरोनिया", mr: "मकरोनिया" }, pincode: "470001" },
              { name: { en: "Labi", hi: "लाबी", mr: "लाबी" }, pincode: "470001" }
            ]
          },
          {
            name: { en: "Banda", hi: "बांदा", mr: "बांदा" },
            villages: [
              { name: { en: "Banda", hi: "बांदा", mr: "बांदा" }, pincode: "470663" },
              { name: { en: "Sagar", hi: "सागर", mr: "सागर" }, pincode: "470663" },
              { name: { en: "Baij", hi: "बैज", mr: "बैज" }, pincode: "470663" },
              { name: { en: "Hilgi", hi: "हिलगी", mr: "हिलगी" }, pincode: "470663" }
            ]
          },
          {
            name: { en: "Rehli", hi: "रहली", mr: "रहली" },
            villages: [
              { name: { en: "Rehli", hi: "रहली", mr: "रहली" }, pincode: "470227" },
              { name: { en: "Malthone", hi: "मालथोण", mr: "मालथोण" }, pincode: "470227" },
              { name: { en: "Rajgarh", hi: "राजगढ", mr: "राजगढ" }, pincode: "470226" },
              { name: { en: "Kesali", hi: "केसली", mr: "केसली" }, pincode: "470227" }
            ]
          },
          {
            name: { en: "Garhakota", hi: "गढ़ाकोटा", mr: "गढाकोटा" },
            villages: [
              { name: { en: "Garhakota", hi: "गढ़ाकोटा", mr: "गढाकोटा" }, pincode: "470335" },
              { name: { en: "Rampur", hi: "रामपूर", mr: "रामपूर" }, pincode: "470335" },
              { name: { en: "Hatia", hi: "हाटिया", mr: "हाटिया" }, pincode: "470335" },
              { name: { en: "Kundam", hi: "कुंडम", mr: "कुंडम" }, pincode: "470335" }
            ]
          },
        ]
      },

      // ── Damoh ─────────────────────────────────────────────
      {
        name: { en: "Damoh", hi: "दमोह", mr: "दमोह" },
        tehsils: [
          {
            name: { en: "Damoh", hi: "दमोह", mr: "दमोह" },
            villages: [
              { name: { en: "Damoh City", hi: "दमोह शहर", mr: "दमोह शहर" }, pincode: "470661" },
              { name: { en: "Patharia", hi: "पथरिया", mr: "पथरिया" }, pincode: "470663" },
              { name: { en: "Hatta", hi: "हट्टा", mr: "हट्टा" }, pincode: "470661" },
              { name: { en: "Tendukheda", hi: "तेण्डुखेड़ा", mr: "तेण्डुखेडा" }, pincode: "470661" },
              { name: { en: "Jabera", hi: "जबेरा", mr: "जबेरा" }, pincode: "470661" }
            ]
          },
          {
            name: { en: "Patharia", hi: "पथरिया", mr: "पथरिया" },
            villages: [
              { name: { en: "Patharia", hi: "पथरिया", mr: "पथरिया" }, pincode: "470663" },
              { name: { en: "Sagar", hi: "सागर", mr: "सागर" }, pincode: "470663" },
              { name: { en: "Indra", hi: "इंद्रा", mr: "इंद्रा" }, pincode: "470663" },
              { name: { en: "Puna", hi: "पूना", mr: "पूना" }, pincode: "470663" }
            ]
          },
          {
            name: { en: "Hatta", hi: "हटा", mr: "हटा" },
            villages: [
              { name: { en: "Hatta", hi: "हटा", mr: "हटा" }, pincode: "470775" }
            ]
          }
        ]
      },

      // ── Panna ─────────────────────────────────────────────
      {
        name: { en: "Panna", hi: "पन्ना", mr: "पन्ना" },
        tehsils: [
          {
            name: { en: "Panna", hi: "पन्ना", mr: "पन्ना" },
            villages: [
              { name: { en: "Panna City", hi: "पन्ना शहर", mr: "पन्ना शहर" }, pincode: "488001" },
              { name: { en: "Pawai", hi: "पवई", mr: "पवई" }, pincode: "488442" },
              { name: { en: "Gunnore", hi: "गुन्नोरे", mr: "गुन्नोरे" }, pincode: "488001" },
              { name: { en: "Ajaygar", hi: "अजयगढ", mr: "अजयगढ" }, pincode: "488001" },
              { name: { en: "Simaria", hi: "सिमरिया", mr: "सिमरिया" }, pincode: "488001" }
            ]
          },
          {
            name: { en: "Pawai", hi: "पवई", mr: "पवई" },
            villages: [
              { name: { en: "Pawai", hi: "पवई", mr: "पवई" }, pincode: "488442" },
              { name: { en: "Panna", hi: "पन्ना", mr: "पन्ना" }, pincode: "488442" },
              { name: { en: "Devgarh", hi: "देवगढ", mr: "देवगढ" }, pincode: "488442" },
              { name: { en: "Ragnath", hi: "रघुनाथ", mr: "रघुनाथ" }, pincode: "488442" }
            ]
          },
        ]
      },

      // ── Chhatarpur ────────────────────────────────────────
      {
        name: { en: "Chhatarpur", hi: "छतरपुर", mr: "छतरपूर" },
        tehsils: [
          {
            name: { en: "Chhatarpur", hi: "छतरपुर", mr: "छतरपूर" },
            villages: [
              { name: { en: "Chhatarpur City", hi: "छतरपुर शहर", mr: "छतरपूर शहर" }, pincode: "471001" },
              { name: { en: "Nowgong", hi: "नौगांव", mr: "नौगाव" }, pincode: "471201" },
              { name: { en: "Bijawar", hi: "बिजावर", mr: "बिजावर" }, pincode: "471306" },
              { name: { en: "Laundi", hi: "लौंदी", mr: "लौंदी" }, pincode: "471001" },
              { name: { en: "Chandla", hi: "चांदला", mr: "चांदला" }, pincode: "471001" }
            ]
          },
          {
            name: { en: "Nowgong", hi: "नौगांव", mr: "नौगाव" },
            villages: [
              { name: { en: "Nowgong", hi: "नौगांव", mr: "नौगाव" }, pincode: "471201" },
              { name: { en: "Chhatarpur", hi: "छतरपुर", mr: "छतरपूर" }, pincode: "471201" },
              { name: { en: "Bijawar", hi: "बिजावर", mr: "बिजावर" }, pincode: "471201" },
              { name: { en: "Nagar", hi: "नगर", mr: "नगर" }, pincode: "471201" }
            ]
          },
          {
            name: { en: "Bijawar", hi: "बिजावर", mr: "बिजावर" },
            villages: [
              { name: { en: "Bijawar", hi: "बिजावर", mr: "बिजावर" }, pincode: "471306" },
              { name: { en: "Laundi", hi: "लौंदी", mr: "लौंदी" }, pincode: "471306" },
              { name: { en: "Chandla", hi: "चांदला", mr: "चांदला" }, pincode: "471306" },
              { name: { en: "Naugaon", hi: "नौगाव", mr: "नौगाव" }, pincode: "471306" }
            ]
          },
        ]
      },

      // ── Tikamgarh ─────────────────────────────────────────
      {
        name: { en: "Tikamgarh", hi: "टीकमगढ़", mr: "टीकमगड" },
        tehsils: [
          {
            name: { en: "Tikamgarh", hi: "टीकमगढ़", mr: "टीकमगड" },
            villages: [
              { name: { en: "Tikamgarh City", hi: "टीकमगढ़ शहर", mr: "टीकमगड शहर" }, pincode: "472001" },
              { name: { en: "Jatara", hi: "जतारा", mr: "जतारा" }, pincode: "472115" },
              { name: { en: "Niwari", hi: "निवाड़ी", mr: "निवाडी" }, pincode: "472441" },
              { name: { en: "Prithvipur", hi: "पृथ्वीपूर", mr: "पृथ्वीपूर" }, pincode: "472001" },
              { name: { en: "Babai", hi: "बाबाई", mr: "बाबाई" }, pincode: "472001" }
            ]
          },
          {
            name: { en: "Jatara", hi: "जतारा", mr: "जतारा" },
            villages: [
              { name: { en: "Jatara", hi: "जतारा", mr: "जतारा" }, pincode: "472115" },
              { name: { en: "Tikamgarh", hi: "टीकमगढ़", mr: "टीकमगड" }, pincode: "472115" },
              { name: { en: "Mund", hi: "मुंड", mr: "मुंड" }, pincode: "472115" },
              { name: { en: "Khargone", hi: "खरगोन", mr: "खरगोन" }, pincode: "472115" }
            ]
          },
          {
            name: { en: "Niwari", hi: "निवाड़ी", mr: "निवाडी" },
            villages: [
              { name: { en: "Niwari", hi: "निवाड़ी", mr: "निवाडी" }, pincode: "472441" },
              { name: { en: "Orchha", hi: "ओरछा", mr: "ओरछा" }, pincode: "472246" },
              { name: { en: "Prithvipur", hi: "पृथ्वीपूर", mr: "पृथ्वीपूर" }, pincode: "472441" },
              { name: { en: "Tikamgarh", hi: "टीकमगढ़", mr: "टीकमगड" }, pincode: "472441" }
            ]
          },
        ]
      },

      // ── Rewa ──────────────────────────────────────────────
      {
        name: { en: "Rewa", hi: "रीवा", mr: "रीवा" },
        tehsils: [
          {
            name: { en: "Rewa", hi: "रीवा", mr: "रीवा" },
            villages: [
              { name: { en: "Rewa City", hi: "रीवा शहर", mr: "रीवा शहर" }, pincode: "486001" },
              { name: { en: "Mauganj", hi: "मऊगंज", mr: "मऊगंज" }, pincode: "486111" },
              { name: { en: "Sirmaur", hi: "सीरमौर", mr: "सीरमौर" }, pincode: "486776" },
              { name: { en: "Gangeo", hi: "गंगेओ", mr: "गंगेओ" }, pincode: "486001" },
              { name: { en: "Hanumana", hi: "हनुमाना", mr: "हनुमाना" }, pincode: "486001" }
            ]
          },
          {
            name: { en: "Mauganj", hi: "मऊगंज", mr: "मऊगंज" },
            villages: [
              { name: { en: "Mauganj", hi: "मऊगंज", mr: "मऊगंज" }, pincode: "486111" },
              { name: { en: "Rewa", hi: "रीवा", mr: "रीवा" }, pincode: "486111" },
              { name: { en: "Jawa", hi: "जवा", mr: "जवा" }, pincode: "486111" },
              { name: { en: "Sirmour", hi: "सीरमौर", mr: "सीरमौर" }, pincode: "486111" }
            ]
          },
          {
            name: { en: "Sirmaur", hi: "सीरमौर", mr: "सीरमौर" },
            villages: [
              { name: { en: "Sirmaur", hi: "सीरमौर", mr: "सीरमौर" }, pincode: "486776" },
              { name: { en: "Nawangi", hi: "नवांगी", mr: "नवांगी" }, pincode: "486776" },
              { name: { en: "Rampur", hi: "रामपूर", mr: "रामपूर" }, pincode: "486776" },
              { name: { en: "Khand", hi: "खंड", mr: "खंड" }, pincode: "486776" }
            ]
          },
          {
            name: { en: "Hanumana", hi: "हनुमाना", mr: "हनुमाना" },
            villages: [
              { name: { en: "Hanumana", hi: "हनुमाना", mr: "हनुमाना" }, pincode: "486335" },
              { name: { en: "Govindgarh", hi: "गोविंदगढ", mr: "गोविंदगढ" }, pincode: "486335" },
              { name: { en: "Machar", hi: "माछर", mr: "माछर" }, pincode: "486335" },
              { name: { en: "Semaria", hi: "सेमरिया", mr: "सेमरिया" }, pincode: "486335" }
            ]
          },
        ]
      },

      // ── Satna ─────────────────────────────────────────────
      {
        name: { en: "Satna", hi: "सतना", mr: "सतना" },
        tehsils: [
          {
            name: { en: "Satna", hi: "सतना", mr: "सतना" },
            villages: [
              { name: { en: "Satna City", hi: "सतना शहर", mr: "सतना शहर" }, pincode: "485001" },
              { name: { en: "Maihar", hi: "मैहर", mr: "मैहर" }, pincode: "485771" },
              { name: { en: "Nagod", hi: "नागौद", mr: "नागौद" }, pincode: "485446" },
              { name: { en: "Reva", hi: "रेवा", mr: "रेवा" }, pincode: "485001" },
              { name: { en: "Amarpatan", hi: "अमरपाटन", mr: "अमरपाटन" }, pincode: "485775" }
            ]
          },
          {
            name: { en: "Maihar", hi: "मैहर", mr: "मैहर" },
            villages: [
              { name: { en: "Maihar", hi: "मैहर", mr: "मैहर" }, pincode: "485771" },
              { name: { en: "Kotar", hi: "कोटर", mr: "कोटर" }, pincode: "485771" },
              { name: { en: "Malgawan", hi: "मालगवां", mr: "मालगवां" }, pincode: "485771" },
              { name: { en: "Jaitpur", hi: "जैतपूर", mr: "जैतपूर" }, pincode: "485771" }
            ]
          },
          {
            name: { en: "Nagod", hi: "नागौद", mr: "नागौद" },
            villages: [
              { name: { en: "Nagod", hi: "नागौद", mr: "नागौद" }, pincode: "485446" },
              { name: { en: "Unchehara", hi: "उंचेहरा", mr: "उंचेहरा" }, pincode: "485446" },
              { name: { en: "Birsinghpur", hi: "बिरसिंघपूर", mr: "बिरसिंघपूर" }, pincode: "485446" },
              { name: { en: "Maharaja", hi: "महाराजा", mr: "महाराजा" }, pincode: "485446" }
            ]
          },
        ]
      },

      // ── Sidhi ─────────────────────────────────────────────
      {
        name: { en: "Sidhi", hi: "सीधी", mr: "सीधी" },
        tehsils: [
          {
            name: { en: "Sidhi", hi: "सीधी", mr: "सीधी" },
            villages: [
              { name: { en: "Sidhi City", hi: "सीधी शहर", mr: "सीधी शहर" }, pincode: "486661" },
              { name: { en: "Singrauli", hi: "सिंगरौली", mr: "सिंग्रौली" }, pincode: "486889" },
              { name: { en: "Chitrangi", hi: "चित्रंगी", mr: "चित्रंगी" }, pincode: "486661" },
              { name: { en: "Sihawa", hi: "सिहवा", mr: "सिहवा" }, pincode: "486661" }
            ]
          },
          {
            name: { en: "Singrauli", hi: "सिंगरौली", mr: "सिंग्रौली" },
            villages: [
              { name: { en: "Singrauli", hi: "सिंगरौली", mr: "सिंग्रौली" }, pincode: "486889" },
              { name: { en: "Waidhan", hi: "वैढण", mr: "वैढण" }, pincode: "486888" },
              { name: { en: "Matiyani", hi: "माटियानी", mr: "माटियानी" }, pincode: "486889" },
              { name: { en: "Shivpur", hi: "शिवपूर", mr: "शिवपूर" }, pincode: "486889" }
            ]
          },
        ]
      },

      // ── Singrauli ─────────────────────────────────────────
      {
        name: { en: "Singrauli", hi: "सिंगरौली", mr: "सिंग्रौली" },
        tehsils: [
          {
            name: { en: "Singrauli", hi: "सिंगरौली", mr: "सिंग्रौली" },
            villages: [
              { name: { en: "Waidhan", hi: "वैढन", mr: "वैढन" }, pincode: "486886" },
              { name: { en: "Singrauli", hi: "सिंगरौली", mr: "सिंग्रौली" }, pincode: "486889" },
              { name: { en: "Chitrangi", hi: "चित्रंगी", mr: "चित्रंगी" }, pincode: "486889" },
              { name: { en: "Matiyani", hi: "माटियानी", mr: "माटियानी" }, pincode: "486889" }
            ]
          },
          {
            name: { en: "Devsar", hi: "देवसर", mr: "देवसर" },
            villages: [
              { name: { en: "Devsar", hi: "देवसर", mr: "देवसर" }, pincode: "486889" },
              { name: { en: "Waidhan", hi: "वैढन", mr: "वैढन" }, pincode: "486889" },
              { name: { en: "Singrauli", hi: "सिंगरौली", mr: "सिंग्रौली" }, pincode: "486889" },
              { name: { en: "Rewa", hi: "रीवा", mr: "रीवा" }, pincode: "486889" }
            ]
          },
        ]
      },

      // ── Shahdol ───────────────────────────────────────────
      {
        name: { en: "Shahdol", hi: "शहडोल", mr: "शहडोल" },
        tehsils: [
          {
            name: { en: "Shahdol", hi: "शहडोल", mr: "शहडोल" },
            villages: [
              { name: { en: "Shahdol City", hi: "शहडोल शहर", mr: "शहडोल शहर" }, pincode: "484001" },
              { name: { en: "Beohari", hi: "बिओहारी", mr: "बिओहारी" }, pincode: "484334" },
              { name: { en: "Jaisinghnagar", hi: "जयसिंगनगर", mr: "जयसिंगनगर" }, pincode: "484771" },
              { name: { en: "Katkona", hi: "काटकोना", mr: "काटकोना" }, pincode: "484001" },
              { name: { en: "Sohagpur", hi: "सोहागपूर", mr: "सोहागपूर" }, pincode: "484001" }
            ]
          },
          {
            name: { en: "Beohari", hi: "बिओहारी", mr: "बिओहारी" },
            villages: [
              { name: { en: "Beohari", hi: "बिओहारी", mr: "बिओहारी" }, pincode: "484334" },
              { name: { en: "Shahdol", hi: "शहडोल", mr: "शहडोल" }, pincode: "484334" },
              { name: { en: "Jaisinghnagar", hi: "जयसिंगनगर", mr: "जयसिंगनगर" }, pincode: "484334" },
              { name: { en: "Bikpura", hi: "बिकपूरा", mr: "बिकपूरा" }, pincode: "484334" }
            ]
          },
          {
            name: { en: "Jaisinghnagar", hi: "जयसिंगनगर", mr: "जयसिंगनगर" },
            villages: [
              { name: { en: "Jaisinghnagar", hi: "जयसिंगनगर", mr: "जयसिंगनगर" }, pincode: "484771" },
              { name: { en: "Katkona", hi: "काटकोना", mr: "काटकोना" }, pincode: "484771" },
              { name: { en: "Madhya", hi: "मध्य", mr: "मध्य" }, pincode: "484771" }
            ]
          },
        ]
      },

      // ── Umaria ────────────────────────────────────────────
      {
        name: { en: "Umaria", hi: "उमरिया", mr: "उमरिया" },
        tehsils: [
          {
            name: { en: "Umaria", hi: "उमरिया", mr: "उमरिया" },
            villages: [
              { name: { en: "Umaria City", hi: "उमरिया शहर", mr: "उमरिया शहर" }, pincode: "484661" },
              { name: { en: "Bandhavgarh", hi: "बांधवगढ़", mr: "बांधवगड" }, pincode: "484661" },
              { name: { en: "Tala", hi: "ताला", mr: "ताला" }, pincode: "484661" },
              { name: { en: "Manpur", hi: "मानपूर", mr: "मानपूर" }, pincode: "484661" }
            ]
          },
          {
            name: { en: "Bandhavgarh", hi: "बांधवगढ़", mr: "बांधवगड" },
            villages: [
              { name: { en: "Bandhavgarh", hi: "बांधवगढ़", mr: "बांधवगड" }, pincode: "484661" },
              { name: { en: "Tala", hi: "ताला", mr: "ताला" }, pincode: "484661" },
              { name: { en: "Umaria", hi: "उमरिया", mr: "उमरिया" }, pincode: "484661" },
              { name: { en: "Ghanghari", hi: "घंघारी", mr: "घंघारी" }, pincode: "484661" }
            ]
          },
        ]
      },

      // ── Anuppur ───────────────────────────────────────────
      {
        name: { en: "Anuppur", hi: "अनूपुर", mr: "अनूपूर" },
        tehsils: [
          {
            name: { en: "Anuppur", hi: "अनूपुर", mr: "अनूपूर" },
            villages: [
              { name: { en: "Anuppur City", hi: "अनूपुर शहर", mr: "अनूपूर शहर" }, pincode: "484224" },
              { name: { en: "Amarkantak", hi: "अमरकंटक", mr: "अमरकंटक" }, pincode: "484886" },
              { name: { en: "Kotma", hi: "कोटमा", mr: "कोटमा" }, pincode: "484334" },
              { name: { en: "Pushpraj", hi: "पुष्पराज", mr: "पुष्पराज" }, pincode: "484224" }
            ]
          },
          {
            name: { en: "Amarkantak", hi: "अमरकंटक", mr: "अमरकंटक" },
            villages: [
              { name: { en: "Amarkantak", hi: "अमरकंटक", mr: "अमरकंटक" }, pincode: "484886" },
              { name: { en: "Anuppur", hi: "अनूपुर", mr: "अनूपूर" }, pincode: "484886" },
              { name: { en: "Jhubra", hi: "झुबरा", mr: "झुबरा" }, pincode: "484886" },
              { name: { en: "Narayanpur", hi: "नारायणपूर", mr: "नारायणपूर" }, pincode: "484886" }
            ]
          },
        ]
      },

      // ── Dindori ───────────────────────────────────────────
      {
        name: { en: "Dindori", hi: "डिंडोरी", mr: "डिंडोरी" },
        tehsils: [
          {
            name: { en: "Dindori", hi: "डिंडोरी", mr: "डिंडोरी" },
            villages: [
              { name: { en: "Dindori City", hi: "डिंडोरी शहर", mr: "डिंडोरी शहर" }, pincode: "481880" },
              { name: { en: "Shahpura", hi: "शाहपुरा", mr: "शाहपुरा" }, pincode: "481990" },
              { name: { en: "Karanji", hi: "करंजी", mr: "करंजी" }, pincode: "481880" },
              { name: { en: "Amarpur", hi: "अमरपूर", mr: "अमरपूर" }, pincode: "481880" }
            ]
          },
          {
            name: { en: "Shahpura", hi: "शाहपुरा", mr: "शाहपुरा" },
            villages: [
              { name: { en: "Shahpura", hi: "शाहपुरा", mr: "शाहपुरा" }, pincode: "481990" },
              { name: { en: "Dindori", hi: "डिंडोरी", mr: "डिंडोरी" }, pincode: "481990" },
              { name: { en: "Bharpura", hi: "भारपूरा", mr: "भारपूरा" }, pincode: "481990" },
              { name: { en: "Sagar", hi: "सागर", mr: "सागर" }, pincode: "481990" }
            ]
          },
        ]
      },

      // ── Mandla ────────────────────────────────────────────
      {
        name: { en: "Mandla", hi: "मंडला", mr: "मंडला" },
        tehsils: [
          {
            name: { en: "Mandla", hi: "मंडला", mr: "मंडला" },
            villages: [
              { name: { en: "Mandla City", hi: "मंडला शहर", mr: "मंडला शहर" }, pincode: "481661" },
              { name: { en: "Nainpur", hi: "नैनपुर", mr: "नैनपूर" }, pincode: "481661" },
              { name: { en: "Bijadandi", hi: "बिजडांडी", mr: "बिजडांडी" }, pincode: "481661" },
              { name: { en: "Mandal", hi: "मंडल", mr: "मंडल" }, pincode: "481661" },
              { name: { en: "Ghughri", hi: "घुघरी", mr: "घुघरी" }, pincode: "481661" }
            ]
          },
          {
            name: { en: "Nainpur", hi: "नैनपुर", mr: "नैनपूर" },
            villages: [
              { name: { en: "Nainpur", hi: "नैनपुर", mr: "नैनपूर" }, pincode: "481661" },
              { name: { en: "Mandla", hi: "मंडला", mr: "मंडला" }, pincode: "481661" },
              { name: { en: "Karnji", hi: "करंजी", mr: "करंजी" }, pincode: "481661" },
              { name: { en: "Pipariya", hi: "पिपरिया", mr: "पिपरिया" }, pincode: "481661" }
            ]
          },
        ]
      },

      // ── Katni ─────────────────────────────────────────────
      {
        name: { en: "Katni", hi: "कटनी", mr: "कटनी" },
        tehsils: [
          {
            name: { en: "Katni", hi: "कटनी", mr: "कटनी" },
            villages: [
              { name: { en: "Katni City", hi: "कटनी शहर", mr: "कटनी शहर" }, pincode: "483501" },
              { name: { en: "Vijayraghavgarh", hi: "विजयराघवगढ़", mr: "विजयराघवगड" }, pincode: "483770" },
              { name: { en: "Rithi", hi: "रीठी", mr: "रीठी" }, pincode: "483501" },
              { name: { en: "Barhi", hi: "बाहेरी", mr: "बाहेरी" }, pincode: "483501" },
              { name: { en: "Sleemanabad", hi: "स्लीमानाबाद", mr: "स्लीमानाबाद" }, pincode: "483501" }
            ]
          },
          {
            name: { en: "Vijayraghavgarh", hi: "विजयराघवगढ़", mr: "विजयराघवगड" },
            villages: [
              { name: { en: "Vijayraghavgarh", hi: "विजयराघवगढ़", mr: "विजयराघवगड" }, pincode: "483770" },
              { name: { en: "Katni", hi: "कटनी", mr: "कटनी" }, pincode: "483770" },
              { name: { en: "Kundam", hi: "कुंडम", mr: "कुंडम" }, pincode: "483770" },
              { name: { en: "Nanhak", hi: "ननहाक", mr: "ननहाक" }, pincode: "483770" }
            ]
          },
        ]
      },

      // ── Niwari (new district) ─────────────────────────────
      {
        name: { en: "Niwari", hi: "निवाड़ी", mr: "निवाडी" },
        tehsils: [
          {
            name: { en: "Niwari", hi: "निवाड़ी", mr: "निवाडी" },
            villages: [
              { name: { en: "Orchha", hi: "ओरछा", mr: "ओरछा" }, pincode: "472246" },
              { name: { en: "Niwari", hi: "निवाड़ी", mr: "निवाडी" }, pincode: "472246" },
              { name: { en: "Tikamgarh", hi: "टीकमगढ", mr: "टीकमगढ" }, pincode: "472246" },
              { name: { en: "Prithvipur", hi: "पृथ्वीपूर", mr: "पृथ्वीपूर" }, pincode: "472246" }
            ]
          },
        ]
      },

      // ── Agar Malwa ────────────────────────────────────────
      {
        name: { en: "Agar Malwa", hi: "आगर मालवा", mr: "आगर मालवा" },
        tehsils: [
          {
            name: { en: "Agar Malwa", hi: "आगर मालवा", mr: "आगर मालवा" },
            villages: [
              { name: { en: "Agar", hi: "आगर", mr: "आगर" }, pincode: "465441" },
              { name: { en: "Nalkheda", hi: "नलखेडा", mr: "नलखेडा" }, pincode: "465441" },
              { name: { en: "Susner", hi: "सुसनेर", mr: "सुसनेर" }, pincode: "465441" },
              { name: { en: "Badagaon", hi: "बडगाव", mr: "बडगाव" }, pincode: "465441" }
            ]
          }
        ]
      },

      // ── Alirajpur ─────────────────────────────────────────
      {
        name: { en: "Alirajpur", hi: "अलीराजपुर", mr: "अलीराजपूर" },
        tehsils: [
          {
            name: { en: "Alirajpur", hi: "अलीराजपुर", mr: "अलीराजपूर" },
            villages: [
              { name: { en: "Alirajpur City", hi: "अलीराजपुर शहर", mr: "अलीराजपूर शहर" }, pincode: "457887" },
              { name: { en: "Jobat", hi: "जोबट", mr: "जोबट" }, pincode: "457770" },
              { name: { en: "Bhavra", hi: "भावरा", mr: "भावरा" }, pincode: "457887" },
              { name: { en: "Sondhwa", hi: "सोंधवा", mr: "सोंधवा" }, pincode: "457887" }
            ]
          },
          {
            name: { en: "Jobat", hi: "जोबट", mr: "जोबट" },
            villages: [
              { name: { en: "Jobat", hi: "जोबट", mr: "जोबट" }, pincode: "457770" },
              { name: { en: "Alirajpur", hi: "अलीराजपुर", mr: "अलीराजपूर" }, pincode: "457770" },
              { name: { en: "Khatgarh", hi: "खतगढ", mr: "खतगढ" }, pincode: "457770" },
              { name: { en: "Balpur", hi: "बलपूर", mr: "बलपूर" }, pincode: "457770" }
            ]
          },
        ]
      },

      // ── Barwani ───────────────────────────────────────────
      {
        name: { en: "Barwani", hi: "बड़वानी", mr: "बडवानी" },
        tehsils: [
          {
            name: { en: "Barwani", hi: "बड़वानी", mr: "बडवानी" },
            villages: [
              { name: { en: "Barwani City", hi: "बड़वानी शहर", mr: "बडवानी शहर" }, pincode: "451551" },
              { name: { en: "Sendhwa", hi: "सेंधवा", mr: "सेंधवा" }, pincode: "451666" },
              { name: { en: "Pansemal", hi: "पांसेमल", mr: "पांसेमल" }, pincode: "451551" },
              { name: { en: "Anjad", hi: "अंजड", mr: "अंजड" }, pincode: "451551" },
              { name: { en: "Thikri", hi: "ठिकरी", mr: "ठिकरी" }, pincode: "451551" }
            ]
          },
          {
            name: { en: "Sendhwa", hi: "सेंधवा", mr: "सेंधवा" },
            villages: [
              { name: { en: "Sendhwa", hi: "सेंधवा", mr: "सेंधवा" }, pincode: "451666" },
              { name: { en: "Vijaypur", hi: "विजयपूर", mr: "विजयपूर" }, pincode: "451666" },
              { name: { en: "Pansemal", hi: "पांसेमल", mr: "पांसेमल" }, pincode: "451666" },
              { name: { en: "Nihara", hi: "निहारा", mr: "निहारा" }, pincode: "451666" }
            ]
          },
        ]
      },

      // ── Burhanpur ─────────────────────────────────────────
      {
        name: { en: "Burhanpur", hi: "बुरहानपुर", mr: "बुरहानपूर" },
        tehsils: [
          {
            name: { en: "Burhanpur", hi: "बुरहानपुर", mr: "बुरहानपूर" },
            villages: [
              { name: { en: "Burhanpur City", hi: "बुरहानपुर शहर", mr: "बुरहानपूर शहर" }, pincode: "450331" },
              { name: { en: "Nepanagar", hi: "नेपानगर", mr: "नेपानगर" }, pincode: "450221" },
              { name: { en: "Shahpur", hi: "शाहपूर", mr: "शाहपूर" }, pincode: "450331" },
              { name: { en: "Pala", hi: "पाळा", mr: "पाळा" }, pincode: "450331" },
              { name: { en: "Khandwa", hi: "खंडवा", mr: "खंडवा" }, pincode: "450331" }
            ]
          },
          {
            name: { en: "Nepanagar", hi: "नेपानगर", mr: "नेपानगर" },
            villages: [
              { name: { en: "Nepanagar", hi: "नेपानगर", mr: "नेपानगर" }, pincode: "450221" },
              { name: { en: "Burhanpur", hi: "बुरहानपुर", mr: "बुरहानपूर" }, pincode: "450221" },
              { name: { en: "Bibi", hi: "बिबी", mr: "बिबी" }, pincode: "450221" },
              { name: { en: "Khaknar", hi: "खकनर", mr: "खकनर" }, pincode: "450221" }
            ]
          },
        ]
      },

      // ── East Nimar (Khandwa) ──────────────────────────────
      {
        name: { en: "East Nimar (Khandwa)", hi: "पूर्व निमाड़ (खंडवा)", mr: "पूर्व निमाड (खंडवा)" },
        tehsils: [
          {
            name: { en: "Khandwa", hi: "खंडवा", mr: "खंडवा" },
            villages: [
              { name: { en: "Khandwa City", hi: "खंडवा शहर", mr: "खंडवा शहर" }, pincode: "450001" },
              { name: { en: "Harsud", hi: "हरसूद", mr: "हरसूद" }, pincode: "450116" },
              { name: { en: "Pandhana", hi: "पांधाना", mr: "पांधाना" }, pincode: "450110" },
              { name: { en: "Burhanpur", hi: "बुरहानपुर", mr: "बुरहानपूर" }, pincode: "450001" },
              { name: { en: "Khalwa", hi: "खलवा", mr: "खलवा" }, pincode: "450001" }
            ]
          },
          {
            name: { en: "Harsud", hi: "हरसूद", mr: "हरसूद" },
            villages: [
              { name: { en: "Harsud", hi: "हरसूद", mr: "हरसूद" }, pincode: "450116" },
              { name: { en: "Khandwa", hi: "खंडवा", mr: "खंडवा" }, pincode: "450116" },
              { name: { en: "Chhaner", hi: "छनेर", mr: "छनेर" }, pincode: "450116" },
              { name: { en: "Mundi", hi: "मुंडी", mr: "मुंडी" }, pincode: "450116" }
            ]
          },
          {
            name: { en: "Pandhana", hi: "पांधाना", mr: "पांधाना" },
            villages: [
              { name: { en: "Pandhana", hi: "पांधाना", mr: "पांधाना" }, pincode: "450110" },
              { name: { en: "Khandwa", hi: "खंडवा", mr: "खंडवा" }, pincode: "450110" },
              { name: { en: "Bhatkhand", hi: "भाटखेड", mr: "भाटखेड" }, pincode: "450110" },
              { name: { en: "Khed", hi: "खेड", mr: "खेड" }, pincode: "450110" }
            ]
          },
        ]
      },

      // ── West Nimar (Khargone) ─────────────────────────────
      {
        name: { en: "West Nimar (Khargone)", hi: "पश्चिम निमाड़ (खरगोन)", mr: "पश्चिम निमाड (खरगोन)" },
        tehsils: [
          {
            name: { en: "Khargone", hi: "खरगोन", mr: "खरगोन" },
            villages: [
              { name: { en: "Khargone City", hi: "खरगोन शहर", mr: "खरगोन शहर" }, pincode: "451001" },
              { name: { en: "Maheshwar", hi: "महेश्वर", mr: "माहेश्वर" }, pincode: "451224" },
              { name: { en: "Bhikangaon", hi: "भीकनगांव", mr: "भीकनगाव" }, pincode: "451440" },
              { name: { en: "Kasrawad", hi: "कसरावड", mr: "कसरावड" }, pincode: "451117" },
              { name: { en: "Mandleshwar", hi: "मंडलेश्वर", mr: "मंडलेश्वर" }, pincode: "451224" }
            ]
          },
          {
            name: { en: "Maheshwar", hi: "महेश्वर", mr: "माहेश्वर" },
            villages: [
              { name: { en: "Maheshwar", hi: "महेश्वर", mr: "माहेश्वर" }, pincode: "451224" },
              { name: { en: "Khargone", hi: "खरगोन", mr: "खरगोन" }, pincode: "451224" },
              { name: { en: "Badi", hi: "बडी", mr: "बडी" }, pincode: "451224" },
              { name: { en: "Pidar", hi: "पीदार", mr: "पीदार" }, pincode: "451224" }
            ]
          },
          {
            name: { en: "Bhikangaon", hi: "भीकनगांव", mr: "भीकनगाव" },
            villages: [
              { name: { en: "Bhikangaon", hi: "भीकनगांव", mr: "भीकनगाव" }, pincode: "451440" },
              { name: { en: "Kasrawad", hi: "कसरावड", mr: "कसरावड" }, pincode: "451440" },
              { name: { en: "Kund", hi: "कुंड", mr: "कुंड" }, pincode: "451440" },
              { name: { en: "Chitrakoot", hi: "चित्रकूट", mr: "चित्रकूट" }, pincode: "451440" }
            ]
          },
        ]
      },

      // ── Dhar ──────────────────────────────────────────────
      {
        name: { en: "Dhar", hi: "धार", mr: "धार" },
        tehsils: [
          {
            name: { en: "Dhar", hi: "धार", mr: "धार" },
            villages: [
              { name: { en: "Dhar City", hi: "धार शहर", mr: "धार शहर" }, pincode: "454001" },
              { name: { en: "Manawar", hi: "मनावर", mr: "मनावर" }, pincode: "454446" },
              { name: { en: "Badnawar", hi: "बदनावर", mr: "बदनावर" }, pincode: "454665" },
              { name: { en: "Dharampuri", hi: "धरमपूरी", mr: "धरमपूरी" }, pincode: "454001" },
              { name: { en: "Nalchha", hi: "नलछा", mr: "नलछा" }, pincode: "454001" }
            ]
          },
          {
            name: { en: "Manawar", hi: "मनावर", mr: "मनावर" },
            villages: [
              { name: { en: "Manawar", hi: "मनावर", mr: "मनावर" }, pincode: "454446" },
              { name: { en: "Dhar", hi: "धार", mr: "धार" }, pincode: "454446" },
              { name: { en: "Khalghat", hi: "खालघाट", mr: "खालघाट" }, pincode: "454446" },
              { name: { en: "Tigra", hi: "तीगरा", mr: "तीगरा" }, pincode: "454446" }
            ]
          },
          {
            name: { en: "Badnawar", hi: "बदनावर", mr: "बदनावर" },
            villages: [
              { name: { en: "Badnawar", hi: "बदनावर", mr: "बदनावर" }, pincode: "454665" },
              { name: { en: "Dhar", hi: "धार", mr: "धार" }, pincode: "454665" },
              { name: { en: "Nalchha", hi: "नलछा", mr: "नलछा" }, pincode: "454665" },
              { name: { en: "Pirkhedi", hi: "पिरखेडी", mr: "पिरखेडी" }, pincode: "454665" }
            ]
          },
        ]
      },

      // ── Jhabua ────────────────────────────────────────────
      {
        name: { en: "Jhabua", hi: "झाबुआ", mr: "झाबुआ" },
        tehsils: [
          {
            name: { en: "Jhabua", hi: "झाबुआ", mr: "झाबुआ" },
            villages: [
              { name: { en: "Jhabua City", hi: "झाबुआ शहर", mr: "झाबुआ शहर" }, pincode: "457661" },
              { name: { en: "Petlawad", hi: "पेटलावद", mr: "पेटलावद" }, pincode: "457770" },
              { name: { en: "Meghnagar", hi: "मेघनगर", mr: "मेघनगर" }, pincode: "457779" },
              { name: { en: "Thandla", hi: "ठांडला", mr: "ठांडला" }, pincode: "457777" },
              { name: { en: "Rama", hi: "रामा", mr: "रामा" }, pincode: "457661" }
            ]
          },
          {
            name: { en: "Petlawad", hi: "पेटलावद", mr: "पेटलावद" },
            villages: [
              { name: { en: "Petlawad", hi: "पेटलावद", mr: "पेटलावद" }, pincode: "457770" },
              { name: { en: "Jhabua", hi: "झाबुआ", mr: "झाबुआ" }, pincode: "457770" },
              { name: { en: "Kedia", hi: "केडिया", mr: "केडिया" }, pincode: "457770" },
              { name: { en: "Nagar", hi: "नगर", mr: "नगर" }, pincode: "457770" }
            ]
          },
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // ALL OTHER STATES — Districts listed (tehsils/villages = [])
  // ═══════════════════════════════════════════════════════════

  {
    id: "Andhra Pradesh",
    name: { en: "Andhra Pradesh", hi: "आंध्र प्रदेश", mr: "आंध्र प्रदेश" },
    districts: [
      { name: { en: "Srikakulam", hi: "श्रीकाकुलम", mr: "श्रीकाकुलम" }, tehsils: [] },
      { name: { en: "Vizianagaram", hi: "विजयनगरम", mr: "विजयनगरम" }, tehsils: [] },
      { name: { en: "Visakhapatnam", hi: "विशाखापत्तनम", mr: "विशाखापट्टणम" }, tehsils: [] },
      { name: { en: "East Godavari", hi: "पूर्वी गोदावरी", mr: "पूर्व गोदावरी" }, tehsils: [] },
      { name: { en: "West Godavari", hi: "पश्चिम गोदावरी", mr: "पश्चिम गोदावरी" }, tehsils: [] },
      { name: { en: "Krishna", hi: "कृष्णा", mr: "कृष्णा" }, tehsils: [] },
      { name: { en: "Guntur", hi: "गुंटूर", mr: "गुंटूर" }, tehsils: [] },
      { name: { en: "Prakasam", hi: "प्रकाशम", mr: "प्रकाशम" }, tehsils: [] },
      { name: { en: "Nellore", hi: "नेल्लोर", mr: "नेल्लोर" }, tehsils: [] },
      { name: { en: "Kurnool", hi: "कुर्नूल", mr: "कुर्नूल" }, tehsils: [] },
      { name: { en: "Kadapa", hi: "कडप्पा", mr: "कडप्पा" }, tehsils: [] },
      { name: { en: "Anantapur", hi: "अनंतपुर", mr: "अनंतपूर" }, tehsils: [] },
      { name: { en: "Chittoor", hi: "चित्तूर", mr: "चित्तूर" }, tehsils: [] }
    ]
  },

  {
    id: "Arunachal Pradesh",
    name: { en: "Arunachal Pradesh", hi: "अरुणाचल प्रदेश", mr: "अरुणाचल प्रदेश" },
    districts: [
      { name: { en: "Tawang", hi: "तवांग", mr: "तवांग" }, tehsils: [] },
      { name: { en: "West Kameng", hi: "पश्चिम कामेंग", mr: "पश्चिम कामेंग" }, tehsils: [] },
      { name: { en: "East Kameng", hi: "पूर्व कामेंग", mr: "पूर्व कामेंग" }, tehsils: [] },
      { name: { en: "Papum Pare", hi: "पापुम पारे", mr: "पापुम पारे" }, tehsils: [] },
      { name: { en: "Kurung Kumey", hi: "कुरुंग कुमेय", mr: "कुरुंग कुमेय" }, tehsils: [] },
      { name: { en: "Kra Daadi", hi: "क्रा दाआदी", mr: "क्रा दाआदी" }, tehsils: [] },
      { name: { en: "Upper Subansiri", hi: "ऊपरी सुबनसिरी", mr: "उच्च सुबनसिरी" }, tehsils: [] },
      { name: { en: "Lower Subansiri", hi: "निचली सुबनसिरी", mr: "निम्न सुबनसिरी" }, tehsils: [] },
      { name: { en: "West Siang", hi: "पश्चिम सियांग", mr: "पश्चिम सियांग" }, tehsils: [] },
      { name: { en: "East Siang", hi: "पूर्व सियांग", mr: "पूर्व सियांग" }, tehsils: [] },
      { name: { en: "Siang", hi: "सियांग", mr: "सियांग" }, tehsils: [] },
      { name: { en: "Upper Siang", hi: "ऊपरी सियांग", mr: "उच्च सियांग" }, tehsils: [] },
      { name: { en: "Dibang Valley", hi: "दिबांग घाटी", mr: "दिबांग व्हॅली" }, tehsils: [] },
      { name: { en: "Lower Dibang Valley", hi: "निचली दिबांग घाटी", mr: "निम्न दिबांग व्हॅली" }, tehsils: [] },
      { name: { en: "Lohit", hi: "लोहित", mr: "लोहित" }, tehsils: [] },
      { name: { en: "Anjaw", hi: "अंजॉ", mr: "अंजॉ" }, tehsils: [] },
      { name: { en: "Changlang", hi: "चांगलांग", mr: "चांगलांग" }, tehsils: [] },
      { name: { en: "Tirap", hi: "तिरप", mr: "तिरप" }, tehsils: [] },
      { name: { en: "Longding", hi: "लोंगडिंग", mr: "लोंगडिंग" }, tehsils: [] },
      { name: { en: "Namsai", hi: "नमसाई", mr: "नमसाई" }, tehsils: [] }
    ]
  },

  {
    id: "Assam",
    name: { en: "Assam", hi: "असम", mr: "आसाम" },
    districts: [
      { name: { en: "Baksa", hi: "बक्सा", mr: "बक्सा" }, tehsils: [] },
      { name: { en: "Barpeta", hi: "बारपेटा", mr: "बारपेटा" }, tehsils: [] },
      { name: { en: "Biswanath", hi: "बिश्वनाथ", mr: "बिश्वनाथ" }, tehsils: [] },
      { name: { en: "Bongaigaon", hi: "बोंगाईगांव", mr: "बोंगाईगाव" }, tehsils: [] },
      { name: { en: "Cachar", hi: "काचर", mr: "काचर" }, tehsils: [] },
      { name: { en: "Charaideo", hi: "चराईदेव", mr: "चराईदेव" }, tehsils: [] },
      { name: { en: "Chirang", hi: "चिरांग", mr: "चिरांग" }, tehsils: [] },
      { name: { en: "Darrang", hi: "दरांग", mr: "दरांग" }, tehsils: [] },
      { name: { en: "Dhemaji", hi: "धेमाजी", mr: "धेमाजी" }, tehsils: [] },
      { name: { en: "Dhubri", hi: "धुबरी", mr: "धुबरी" }, tehsils: [] },
      { name: { en: "Dibrugarh", hi: "डिब्रूगढ़", mr: "डिब्रूगड" }, tehsils: [] },
      { name: { en: "Dima Hasao", hi: "डिमा हसाओ", mr: "डिमा हसाओ" }, tehsils: [] },
      { name: { en: "Goalpara", hi: "गोआलपाड़ा", mr: "गोआलपाडा" }, tehsils: [] },
      { name: { en: "Golaghat", hi: "गोलाघाट", mr: "गोलाघाट" }, tehsils: [] },
      { name: { en: "Hailakandi", hi: "हैलाकांदी", mr: "हैलाकांदी" }, tehsils: [] },
      { name: { en: "Hojai", hi: "होजाई", mr: "होजाई" }, tehsils: [] },
      { name: { en: "Jorhat", hi: "जोरहाट", mr: "जोरहाट" }, tehsils: [] },
      { name: { en: "Kamrup Metropolitan", hi: "कामरूप महानगर", mr: "कामरूप महानगर" }, tehsils: [] },
      { name: { en: "Kamrup Rural", hi: "कामरूप ग्रामीण", mr: "कामरूप ग्रामीण" }, tehsils: [] },
      { name: { en: "Karbi Anglong", hi: "कार्बी आंगलोंग", mr: "कार्बी आंगलोंग" }, tehsils: [] },
      { name: { en: "Karimganj", hi: "करीमगंज", mr: "करीमगंज" }, tehsils: [] },
      { name: { en: "Kokrajhar", hi: "कोकराझाड़", mr: "कोकराझार" }, tehsils: [] },
      { name: { en: "Lakhimpur", hi: "लखीमपुर", mr: "लखीमपूर" }, tehsils: [] },
      { name: { en: "Majuli", hi: "माजुली", mr: "माजुली" }, tehsils: [] },
      { name: { en: "Morigaon", hi: "मोरीगांव", mr: "मोरीगाव" }, tehsils: [] },
      { name: { en: "Nagaon", hi: "नगांव", mr: "नगाव" }, tehsils: [] },
      { name: { en: "Nalbari", hi: "नलबाड़ी", mr: "नलबाडी" }, tehsils: [] },
      { name: { en: "Sivasagar", hi: "शिवसागर", mr: "शिवसागर" }, tehsils: [] },
      { name: { en: "Sonitpur", hi: "सोणितपुर", mr: "सोणितपूर" }, tehsils: [] },
      { name: { en: "South Salmara-Mankachar", hi: "दक्षिण सलमारा-मानकाचर", mr: "दक्षिण सलमारा-मानकाचर" }, tehsils: [] },
      { name: { en: "Tinsukia", hi: "तिनसुकिया", mr: "तिनसुकिया" }, tehsils: [] },
      { name: { en: "Udalguri", hi: "उदलगुरि", mr: "उदलगुरि" }, tehsils: [] },
      { name: { en: "West Karbi Anglong", hi: "पश्चिम कार्बी आंगलोंग", mr: "पश्चिम कार्बी आंगलोंग" }, tehsils: [] }
    ]
  },

  {
    id: "Bihar",
    name: { en: "Bihar", hi: "बिहार", mr: "बिहार" },
    districts: [
      { name: { en: "Araria", hi: "अररिया", mr: "अररिया" }, tehsils: [] },
      { name: { en: "Arwal", hi: "अरवल", mr: "अरवल" }, tehsils: [] },
      { name: { en: "Aurangabad", hi: "औरंगाबाद", mr: "औरंगाबाद" }, tehsils: [] },
      { name: { en: "Banka", hi: "बांका", mr: "बांका" }, tehsils: [] },
      { name: { en: "Begusarai", hi: "बेगूसराय", mr: "बेगूसराय" }, tehsils: [] },
      { name: { en: "Bhagalpur", hi: "भागलपुर", mr: "भागलपूर" }, tehsils: [] },
      { name: { en: "Bhojpur", hi: "भोजपुर", mr: "भोजपूर" }, tehsils: [] },
      { name: { en: "Buxar", hi: "बक्सर", mr: "बक्सर" }, tehsils: [] },
      { name: { en: "Darbhanga", hi: "दरभंगा", mr: "दरभंगा" }, tehsils: [] },
      { name: { en: "East Champaran", hi: "पूर्वी चंपारण", mr: "पूर्व चंपारण" }, tehsils: [] },
      { name: { en: "Gaya", hi: "गया", mr: "गया" }, tehsils: [] },
      { name: { en: "Gopalganj", hi: "गोपालगंज", mr: "गोपालगंज" }, tehsils: [] },
      { name: { en: "Jamui", hi: "जमुई", mr: "जमुई" }, tehsils: [] },
      { name: { en: "Jehanabad", hi: "जहानाबाद", mr: "जहानाबाद" }, tehsils: [] },
      { name: { en: "Kaimur", hi: "कैमूर", mr: "कैमूर" }, tehsils: [] },
      { name: { en: "Katihar", hi: "कटिहार", mr: "कटिहार" }, tehsils: [] },
      { name: { en: "Khagaria", hi: "खगड़िया", mr: "खगरिया" }, tehsils: [] },
      { name: { en: "Kishanganj", hi: "किशनगंज", mr: "किशनगंज" }, tehsils: [] },
      { name: { en: "Lakhisarai", hi: "लखीसराय", mr: "लखीसराय" }, tehsils: [] },
      { name: { en: "Madhepura", hi: "मधेपुरा", mr: "मधेपुरा" }, tehsils: [] },
      { name: { en: "Madhubani", hi: "मधुबनी", mr: "मधुबनी" }, tehsils: [] },
      { name: { en: "Munger", hi: "मुंगेर", mr: "मुंगेर" }, tehsils: [] },
      { name: { en: "Muzaffarpur", hi: "मुजफ्फरपुर", mr: "मुजफ्फरपूर" }, tehsils: [] },
      { name: { en: "Nalanda", hi: "नालंदा", mr: "नालंदा" }, tehsils: [] },
      { name: { en: "Nawada", hi: "नवादा", mr: "नवादा" }, tehsils: [] },
      { name: { en: "Patna", hi: "पटना", mr: "पटना" }, tehsils: [] },
      { name: { en: "Purnia", hi: "पूर्णिया", mr: "पूर्णिया" }, tehsils: [] },
      { name: { en: "Rohtas", hi: "रोहतास", mr: "रोहतास" }, tehsils: [] },
      { name: { en: "Saharsa", hi: "सहरसा", mr: "सहरसा" }, tehsils: [] },
      { name: { en: "Samastipur", hi: "समस्तीपुर", mr: "समस्तीपूर" }, tehsils: [] },
      { name: { en: "Saran", hi: "सारण", mr: "सारण" }, tehsils: [] },
      { name: { en: "Sheikhpura", hi: "शेखपुरा", mr: "शेखपुरा" }, tehsils: [] },
      { name: { en: "Sheohar", hi: "शिवहर", mr: "शिवहर" }, tehsils: [] },
      { name: { en: "Sitamarhi", hi: "सीतामढ़ी", mr: "सीतामढी" }, tehsils: [] },
      { name: { en: "Siwan", hi: "सीवान", mr: "सीवान" }, tehsils: [] },
      { name: { en: "Supaul", hi: "सुपौल", mr: "सुपौल" }, tehsils: [] },
      { name: { en: "Vaishali", hi: "वैशाली", mr: "वैशाली" }, tehsils: [] },
      { name: { en: "West Champaran", hi: "पश्चिमी चंपारण", mr: "पश्चिम चंपारण" }, tehsils: [] }
    ]
  },

  {
    id: "Chhattisgarh",
    name: { en: "Chhattisgarh", hi: "छत्तीसगढ़", mr: "छत्तीसगड" },
    districts: [
      { name: { en: "Balod", hi: "बालोद", mr: "बालोद" }, tehsils: [] },
      { name: { en: "Baloda Bazar", hi: "बलौदा बाजार", mr: "बलौदा बाजार" }, tehsils: [] },
      { name: { en: "Balrampur", hi: "बलरामपुर", mr: "बलरामपूर" }, tehsils: [] },
      { name: { en: "Bastar", hi: "बस्तर", mr: "बस्तर" }, tehsils: [] },
      { name: { en: "Bemetara", hi: "बेमेतरा", mr: "बेमेतरा" }, tehsils: [] },
      { name: { en: "Bijapur", hi: "बीजापुर", mr: "बीजापूर" }, tehsils: [] },
      { name: { en: "Bilaspur", hi: "बिलासपुर", mr: "बिलासपूर" }, tehsils: [] },
      { name: { en: "Dantewada", hi: "दंतेवाड़ा", mr: "दंतेवाडा" }, tehsils: [] },
      { name: { en: "Dhamtari", hi: "धमतरी", mr: "धमतरी" }, tehsils: [] },
      { name: { en: "Durg", hi: "दुर्ग", mr: "दुर्ग" }, tehsils: [] },
      { name: { en: "Gariaband", hi: "गरियाबंद", mr: "गरियाबंद" }, tehsils: [] },
      { name: { en: "Gaurela-Pendra-Marwahi", hi: "गौरेला-पेंड्रा-मरवाही", mr: "गौरेला-पेंड्रा-मरवाही" }, tehsils: [] },
      { name: { en: "Janjgir-Champa", hi: "जांजगीर-चांपा", mr: "जांजगीर-चांपा" }, tehsils: [] },
      { name: { en: "Jashpur", hi: "जशपुर", mr: "जशपूर" }, tehsils: [] },
      { name: { en: "Kabirdham", hi: "कबीरधाम", mr: "कबीरधाम" }, tehsils: [] },
      { name: { en: "Kanker", hi: "कांकेर", mr: "कांकेर" }, tehsils: [] },
      { name: { en: "Kondagaon", hi: "कोंडागांव", mr: "कोंडागाव" }, tehsils: [] },
      { name: { en: "Korba", hi: "कोरबा", mr: "कोरबा" }, tehsils: [] },
      { name: { en: "Koriya", hi: "कोरिया", mr: "कोरिया" }, tehsils: [] },
      { name: { en: "Mahasamund", hi: "महासमुंद", mr: "महासमुंद" }, tehsils: [] },
      { name: { en: "Mungeli", hi: "मुंगेली", mr: "मुंगेली" }, tehsils: [] },
      { name: { en: "Narayanpur", hi: "नारायणपुर", mr: "नारायणपूर" }, tehsils: [] },
      { name: { en: "Raigarh", hi: "रायगढ़", mr: "रायगड" }, tehsils: [] },
      { name: { en: "Raipur", hi: "रायपुर", mr: "रायपूर" }, tehsils: [] },
      { name: { en: "Rajnandgaon", hi: "राजनांदगांव", mr: "राजनांदगाव" }, tehsils: [] },
      { name: { en: "Sukma", hi: "सुकमा", mr: "सुकमा" }, tehsils: [] },
      { name: { en: "Surajpur", hi: "सूरजपुर", mr: "सूरजपूर" }, tehsils: [] },
      { name: { en: "Surguja", hi: "सरगुजा", mr: "सरगुजा" }, tehsils: [] }
    ]
  },

  {
    id: "Goa",
    name: { en: "Goa", hi: "गोवा", mr: "गोवा" },
    districts: [
      { name: { en: "North Goa", hi: "उत्तरी गोवा", mr: "उत्तर गोवा" }, tehsils: [] },
      { name: { en: "South Goa", hi: "दक्षिणी गोवा", mr: "दक्षिण गोवा" }, tehsils: [] }
    ]
  },

  {
    id: "Gujarat",
    name: { en: "Gujarat", hi: "गुजरात", mr: "गुजरात" },
    districts: [
      { name: { en: "Ahmedabad", hi: "अहमदाबाद", mr: "अहमदाबाद" }, tehsils: [] },
      { name: { en: "Amreli", hi: "अमरेली", mr: "अमरेली" }, tehsils: [] },
      { name: { en: "Anand", hi: "आनंद", mr: "आनंद" }, tehsils: [] },
      { name: { en: "Aravalli", hi: "अरावली", mr: "अरावली" }, tehsils: [] },
      { name: { en: "Banaskantha", hi: "बनासकांठा", mr: "बनासकांठा" }, tehsils: [] },
      { name: { en: "Bharuch", hi: "भरूच", mr: "भरूच" }, tehsils: [] },
      { name: { en: "Bhavnagar", hi: "भावनगर", mr: "भावनगर" }, tehsils: [] },
      { name: { en: "Botad", hi: "बोटाद", mr: "बोटाद" }, tehsils: [] },
      { name: { en: "Chhota Udaipur", hi: "छोटा उदयपुर", mr: "छोटा उदयपूर" }, tehsils: [] },
      { name: { en: "Dahod", hi: "दाहोद", mr: "दाहोद" }, tehsils: [] },
      { name: { en: "Dang", hi: "डांग", mr: "डांग" }, tehsils: [] },
      { name: { en: "Devbhoomi Dwarka", hi: "देवभूमि द्वारका", mr: "देवभूमि द्वारका" }, tehsils: [] },
      { name: { en: "Gandhinagar", hi: "गांधीनगर", mr: "गांधीनगर" }, tehsils: [] },
      { name: { en: "Gir Somnath", hi: "गीर सोमनाथ", mr: "गीर सोमनाथ" }, tehsils: [] },
      { name: { en: "Jamnagar", hi: "जामनगर", mr: "जामनगर" }, tehsils: [] },
      { name: { en: "Junagadh", hi: "जूनागढ़", mr: "जुनागड" }, tehsils: [] },
      { name: { en: "Kheda", hi: "खेड़ा", mr: "खेडा" }, tehsils: [] },
      { name: { en: "Kutch", hi: "कच्छ", mr: "कच्छ" }, tehsils: [] },
      { name: { en: "Mahisagar", hi: "महीसागर", mr: "महीसागर" }, tehsils: [] },
      { name: { en: "Mehsana", hi: "मेहसाणा", mr: "मेहसाणा" }, tehsils: [] },
      { name: { en: "Morbi", hi: "मोरबी", mr: "मोरबी" }, tehsils: [] },
      { name: { en: "Narmada", hi: "नर्मदा", mr: "नर्मदा" }, tehsils: [] },
      { name: { en: "Navsari", hi: "नवसारी", mr: "नवसारी" }, tehsils: [] },
      { name: { en: "Panchmahal", hi: "पंचमहल", mr: "पंचमहल" }, tehsils: [] },
      { name: { en: "Patan", hi: "पाटण", mr: "पाटण" }, tehsils: [] },
      { name: { en: "Porbandar", hi: "पोरबंदर", mr: "पोरबंदर" }, tehsils: [] },
      { name: { en: "Rajkot", hi: "राजकोट", mr: "राजकोट" }, tehsils: [] },
      { name: { en: "Sabarkantha", hi: "साबरकांठा", mr: "साबरकांठा" }, tehsils: [] },
      { name: { en: "Surat", hi: "सूरत", mr: "सुरत" }, tehsils: [] },
      { name: { en: "Surendranagar", hi: "सुरेंद्रनगर", mr: "सुरेंद्रनगर" }, tehsils: [] },
      { name: { en: "Tapi", hi: "तापी", mr: "तापी" }, tehsils: [] },
      { name: { en: "Vadodara", hi: "वडोदरा", mr: "वडोदरा" }, tehsils: [] },
      { name: { en: "Valsad", hi: "वलसाड", mr: "वलसाड" }, tehsils: [] }
    ]
  },

  {
    id: "Haryana",
    name: { en: "Haryana", hi: "हरियाणा", mr: "हरियाणा" },
    districts: [
      { name: { en: "Ambala", hi: "अंबाला", mr: "अंबाला" }, tehsils: [] },
      { name: { en: "Bhiwani", hi: "भिवानी", mr: "भिवानी" }, tehsils: [] },
      { name: { en: "Charkhi Dadri", hi: "चरखी दादरी", mr: "चरखी दादरी" }, tehsils: [] },
      { name: { en: "Faridabad", hi: "फरीदाबाद", mr: "फरीदाबाद" }, tehsils: [] },
      { name: { en: "Fatehabad", hi: "फतेहाबाद", mr: "फतेहाबाद" }, tehsils: [] },
      { name: { en: "Gurugram", hi: "गुरुग्राम", mr: "गुरुग्राम" }, tehsils: [] },
      { name: { en: "Hisar", hi: "हिसार", mr: "हिसार" }, tehsils: [] },
      { name: { en: "Jhajjar", hi: "झज्जर", mr: "झज्जर" }, tehsils: [] },
      { name: { en: "Jind", hi: "जींद", mr: "जींद" }, tehsils: [] },
      { name: { en: "Kaithal", hi: "कैथल", mr: "कैथल" }, tehsils: [] },
      { name: { en: "Karnal", hi: "करनाल", mr: "करनाल" }, tehsils: [] },
      { name: { en: "Kurukshetra", hi: "कुरुक्षेत्र", mr: "कुरुक्षेत्र" }, tehsils: [] },
      { name: { en: "Mahendragarh", hi: "महेंद्रगढ़", mr: "महेंद्रगड" }, tehsils: [] },
      { name: { en: "Nuh", hi: "नूंह", mr: "नूह" }, tehsils: [] },
      { name: { en: "Palwal", hi: "पलवल", mr: "पलवल" }, tehsils: [] },
      { name: { en: "Panchkula", hi: "पंचकूला", mr: "पंचकुला" }, tehsils: [] },
      { name: { en: "Panipat", hi: "पानीपत", mr: "पानीपत" }, tehsils: [] },
      { name: { en: "Rewari", hi: "रेवाड़ी", mr: "रेवाडी" }, tehsils: [] },
      { name: { en: "Rohtak", hi: "रोहतक", mr: "रोहतक" }, tehsils: [] },
      { name: { en: "Sirsa", hi: "सिरसा", mr: "सिरसा" }, tehsils: [] },
      { name: { en: "Sonipat", hi: "सोनीपत", mr: "सोनीपत" }, tehsils: [] },
      { name: { en: "Yamunanagar", hi: "यमुनानगर", mr: "यमुनानगर" }, tehsils: [] }
    ]
  },

  {
    id: "Himachal Pradesh",
    name: { en: "Himachal Pradesh", hi: "हिमाचल प्रदेश", mr: "हिमाचल प्रदेश" },
    districts: [
      { name: { en: "Bilaspur", hi: "बिलासपुर", mr: "बिलासपूर" }, tehsils: [] },
      { name: { en: "Chamba", hi: "चंबा", mr: "चंबा" }, tehsils: [] },
      { name: { en: "Hamirpur", hi: "हमीरपुर", mr: "हमीरपूर" }, tehsils: [] },
      { name: { en: "Kangra", hi: "कांगड़ा", mr: "कांगडा" }, tehsils: [] },
      { name: { en: "Kinnaur", hi: "किन्नौर", mr: "किन्नौर" }, tehsils: [] },
      { name: { en: "Kullu", hi: "कुल्लू", mr: "कुल्लू" }, tehsils: [] },
      { name: { en: "Lahaul and Spiti", hi: "लाहौल और स्पीति", mr: "लाहौल आणि स्पिती" }, tehsils: [] },
      { name: { en: "Mandi", hi: "मंडी", mr: "मंडी" }, tehsils: [] },
      { name: { en: "Shimla", hi: "शिमला", mr: "शिमला" }, tehsils: [] },
      { name: { en: "Sirmaur", hi: "सिरमौर", mr: "सिरमौर" }, tehsils: [] },
      { name: { en: "Solan", hi: "सोलन", mr: "सोलन" }, tehsils: [] },
      { name: { en: "Una", hi: "ऊना", mr: "ऊना" }, tehsils: [] }
    ]
  },

  {
    id: "Jharkhand",
    name: { en: "Jharkhand", hi: "झारखंड", mr: "झारखंड" },
    districts: [
      { name: { en: "Bokaro", hi: "बोकारो", mr: "बोकारो" }, tehsils: [] },
      { name: { en: "Chatra", hi: "चतरा", mr: "चतरा" }, tehsils: [] },
      { name: { en: "Deoghar", hi: "देवघर", mr: "देवघर" }, tehsils: [] },
      { name: { en: "Dhanbad", hi: "धनबाद", mr: "धनबाद" }, tehsils: [] },
      { name: { en: "Dumka", hi: "दुमका", mr: "दुमका" }, tehsils: [] },
      { name: { en: "East Singhbhum", hi: "पूर्वी सिंहभूम", mr: "पूर्व सिंहभूम" }, tehsils: [] },
      { name: { en: "Garhwa", hi: "गढ़वा", mr: "गढवा" }, tehsils: [] },
      { name: { en: "Giridih", hi: "गिरिडीह", mr: "गिरिडीह" }, tehsils: [] },
      { name: { en: "Godda", hi: "गोड्डा", mr: "गोड्डा" }, tehsils: [] },
      { name: { en: "Gumla", hi: "गुमला", mr: "गुमला" }, tehsils: [] },
      { name: { en: "Hazaribagh", hi: "हजारीबाग", mr: "हजारीबाग" }, tehsils: [] },
      { name: { en: "Jamtara", hi: "जामताड़ा", mr: "जामताडा" }, tehsils: [] },
      { name: { en: "Khunti", hi: "खूंटी", mr: "खूंटी" }, tehsils: [] },
      { name: { en: "Koderma", hi: "कोडरमा", mr: "कोडरमा" }, tehsils: [] },
      { name: { en: "Latehar", hi: "लातेहार", mr: "लातेहार" }, tehsils: [] },
      { name: { en: "Lohardaga", hi: "लोहरदगा", mr: "लोहरदगा" }, tehsils: [] },
      { name: { en: "Pakur", hi: "पाकुड़", mr: "पाकुड" }, tehsils: [] },
      { name: { en: "Palamu", hi: "पलामू", mr: "पलामू" }, tehsils: [] },
      { name: { en: "Ramgarh", hi: "रामगढ़", mr: "रामगड" }, tehsils: [] },
      { name: { en: "Ranchi", hi: "रांची", mr: "रांची" }, tehsils: [] },
      { name: { en: "Sahebganj", hi: "साहेबगंज", mr: "साहेबगंज" }, tehsils: [] },
      { name: { en: "Seraikela-Kharsawan", hi: "सरायकेला-खरसावां", mr: "सरायकेला-खरसावां" }, tehsils: [] },
      { name: { en: "Simdega", hi: "सिमडेगा", mr: "सिमडेगा" }, tehsils: [] },
      { name: { en: "West Singhbhum", hi: "पश्चिमी सिंहभूम", mr: "पश्चिम सिंहभूम" }, tehsils: [] }
    ]
  },

  {
    id: "Karnataka",
    name: { en: "Karnataka", hi: "कर्नाटक", mr: "कर्नाटक" },
    districts: [
      { name: { en: "Bagalkot", hi: "बागलकोट", mr: "बागलकोट" }, tehsils: [] },
      { name: { en: "Ballari", hi: "बल्लारी", mr: "बल्लारी" }, tehsils: [] },
      { name: { en: "Belagavi", hi: "बेलगाव", mr: "बेळगाव" }, tehsils: [] },
      { name: { en: "Bengaluru Rural", hi: "बेंगलुरू ग्रामीण", mr: "बेंगळुरू ग्रामीण" }, tehsils: [] },
      { name: { en: "Bengaluru Urban", hi: "बेंगलुरू शहरी", mr: "बेंगळुरू शहरी" }, tehsils: [] },
      { name: { en: "Bidar", hi: "बीदर", mr: "बीदर" }, tehsils: [] },
      { name: { en: "Chamarajanagar", hi: "चामराजनगर", mr: "चामराजनगर" }, tehsils: [] },
      { name: { en: "Chikkaballapur", hi: "चिक्काबल्लापुर", mr: "चिक्काबल्लापूर" }, tehsils: [] },
      { name: { en: "Chikkamagaluru", hi: "चिकमगलूर", mr: "चिकमगळूर" }, tehsils: [] },
      { name: { en: "Chitradurga", hi: "चित्रदुर्ग", mr: "चित्रदुर्ग" }, tehsils: [] },
      { name: { en: "Dakshina Kannada", hi: "दक्षिण कन्नड़", mr: "दक्षिण कन्नड" }, tehsils: [] },
      { name: { en: "Davanagere", hi: "दावणगेरे", mr: "दावणगेरे" }, tehsils: [] },
      { name: { en: "Dharwad", hi: "धारवाड़", mr: "धारवाड" }, tehsils: [] },
      { name: { en: "Gadag", hi: "गदग", mr: "गदग" }, tehsils: [] },
      { name: { en: "Hassan", hi: "हासन", mr: "हासन" }, tehsils: [] },
      { name: { en: "Haveri", hi: "हावेरी", mr: "हावेरी" }, tehsils: [] },
      { name: { en: "Kalaburagi", hi: "कलबुर्गी", mr: "कलबुर्गी" }, tehsils: [] },
      { name: { en: "Kodagu", hi: "कोडगु", mr: "कोडगू" }, tehsils: [] },
      { name: { en: "Kolar", hi: "कोलार", mr: "कोलार" }, tehsils: [] },
      { name: { en: "Koppal", hi: "कोप्पल", mr: "कोप्पल" }, tehsils: [] },
      { name: { en: "Mandya", hi: "मांड्या", mr: "मांड्या" }, tehsils: [] },
      { name: { en: "Mysuru", hi: "मैसूरु", mr: "म्हैसूर" }, tehsils: [] },
      { name: { en: "Raichur", hi: "रायचूर", mr: "रायचूर" }, tehsils: [] },
      { name: { en: "Ramanagara", hi: "रामनगर", mr: "रामनगर" }, tehsils: [] },
      { name: { en: "Shivamogga", hi: "शिवमोग्गा", mr: "शिवमोग्गा" }, tehsils: [] },
      { name: { en: "Tumakuru", hi: "तुमकुरु", mr: "तुमकुरु" }, tehsils: [] },
      { name: { en: "Udupi", hi: "उडुपी", mr: "उडुपी" }, tehsils: [] },
      { name: { en: "Uttara Kannada", hi: "उत्तर कन्नड़", mr: "उत्तर कन्नड" }, tehsils: [] },
      { name: { en: "Vijayapura", hi: "विजयपुर", mr: "विजयपूर" }, tehsils: [] },
      { name: { en: "Yadgir", hi: "यादगीर", mr: "यादगीर" }, tehsils: [] }
    ]
  },

  {
    id: "Kerala",
    name: { en: "Kerala", hi: "केरल", mr: "केरळ" },
    districts: [
      { name: { en: "Alappuzha", hi: "अलाप्पुझा", mr: "अलाप्पुझा" }, tehsils: [] },
      { name: { en: "Ernakulam", hi: "एर्णाकुलम", mr: "एर्णाकुलम" }, tehsils: [] },
      { name: { en: "Idukki", hi: "इडुक्की", mr: "इडुक्की" }, tehsils: [] },
      { name: { en: "Kannur", hi: "कण्णूर", mr: "कण्णूर" }, tehsils: [] },
      { name: { en: "Kasaragod", hi: "कासरगोड", mr: "कासरगोड" }, tehsils: [] },
      { name: { en: "Kollam", hi: "कोल्लम", mr: "कोल्लम" }, tehsils: [] },
      { name: { en: "Kottayam", hi: "कोट्टायम", mr: "कोट्टायम" }, tehsils: [] },
      { name: { en: "Kozhikode", hi: "कोझिकोड", mr: "कोझिकोड" }, tehsils: [] },
      { name: { en: "Malappuram", hi: "मलप्पुरम", mr: "मलप्पुरम" }, tehsils: [] },
      { name: { en: "Palakkad", hi: "पलक्कड़", mr: "पलक्कड" }, tehsils: [] },
      { name: { en: "Pathanamthitta", hi: "पथनमथिट्टा", mr: "पथनमथिट्टा" }, tehsils: [] },
      { name: { en: "Thiruvananthapuram", hi: "तिरुवनंतपुरम", mr: "तिरुवनंतपूरम" }, tehsils: [] },
      { name: { en: "Thrissur", hi: "त्रिशूर", mr: "त्रिशूर" }, tehsils: [] },
      { name: { en: "Wayanad", hi: "वायनाड", mr: "वायनाड" }, tehsils: [] }
    ]
  },

  {
    id: "Manipur",
    name: { en: "Manipur", hi: "मणिपुर", mr: "मणीपूर" },
    districts: [
      { name: { en: "Bishnupur", hi: "बिष्णुपुर", mr: "बिष्णुपूर" }, tehsils: [] },
      { name: { en: "Chandel", hi: "चंदेल", mr: "चंदेल" }, tehsils: [] },
      { name: { en: "Churachandpur", hi: "चुराचांदपुर", mr: "चुराचांदपूर" }, tehsils: [] },
      { name: { en: "Imphal East", hi: "इंफाल पूर्व", mr: "इंफाल पूर्व" }, tehsils: [] },
      { name: { en: "Imphal West", hi: "इंफाल पश्चिम", mr: "इंफाल पश्चिम" }, tehsils: [] },
      { name: { en: "Jiribam", hi: "जिरीबाम", mr: "जिरीबाम" }, tehsils: [] },
      { name: { en: "Kakching", hi: "काकचिंग", mr: "काकचिंग" }, tehsils: [] },
      { name: { en: "Kamjong", hi: "कामजोंग", mr: "कामजोंग" }, tehsils: [] },
      { name: { en: "Kangpokpi", hi: "कांगपोकपी", mr: "कांगपोकपी" }, tehsils: [] },
      { name: { en: "Noney", hi: "नोनी", mr: "नोनी" }, tehsils: [] },
      { name: { en: "Pherzawl", hi: "फेर्जावल", mr: "फेर्जावल" }, tehsils: [] },
      { name: { en: "Senapati", hi: "सेनापति", mr: "सेनापती" }, tehsils: [] },
      { name: { en: "Tamenglong", hi: "तमेंगलोंग", mr: "तमेंगलोंग" }, tehsils: [] },
      { name: { en: "Tengnoupal", hi: "टेंग्नौपाल", mr: "टेंग्नौपाल" }, tehsils: [] },
      { name: { en: "Thoubal", hi: "थौबल", mr: "थौबल" }, tehsils: [] },
      { name: { en: "Ukhrul", hi: "उखरूल", mr: "उखरूल" }, tehsils: [] }
    ]
  },

  {
    id: "Meghalaya",
    name: { en: "Meghalaya", hi: "मेघालय", mr: "मेघालय" },
    districts: [
      { name: { en: "East Garo Hills", hi: "पूर्वी गारो हिल्स", mr: "पूर्व गारो हिल्स" }, tehsils: [] },
      { name: { en: "East Jaintia Hills", hi: "पूर्वी जयंतिया हिल्स", mr: "पूर्व जयंतिया हिल्स" }, tehsils: [] },
      { name: { en: "East Khasi Hills", hi: "पूर्वी खासी हिल्स", mr: "पूर्व खासी हिल्स" }, tehsils: [] },
      { name: { en: "North Garo Hills", hi: "उत्तरी गारो हिल्स", mr: "उत्तर गारो हिल्स" }, tehsils: [] },
      { name: { en: "Ri Bhoi", hi: "री भोई", mr: "री भोई" }, tehsils: [] },
      { name: { en: "South Garo Hills", hi: "दक्षिणी गारो हिल्स", mr: "दक्षिण गारो हिल्स" }, tehsils: [] },
      { name: { en: "South West Garo Hills", hi: "दक्षिण पश्चिम गारो हिल्स", mr: "दक्षिण पश्चिम गारो हिल्स" }, tehsils: [] },
      { name: { en: "South West Khasi Hills", hi: "दक्षिण पश्चिम खासी हिल्स", mr: "दक्षिण पश्चिम खासी हिल्स" }, tehsils: [] },
      { name: { en: "West Garo Hills", hi: "पश्चिमी गारो हिल्स", mr: "पश्चिम गारो हिल्स" }, tehsils: [] },
      { name: { en: "West Jaintia Hills", hi: "पश्चिमी जयंतिया हिल्स", mr: "पश्चिम जयंतिया हिल्स" }, tehsils: [] },
      { name: { en: "West Khasi Hills", hi: "पश्चिमी खासी हिल्स", mr: "पश्चिम खासी हिल्स" }, tehsils: [] }
    ]
  },

  {
    id: "Mizoram",
    name: { en: "Mizoram", hi: "मिजोरम", mr: "मिझोरम" },
    districts: [
      { name: { en: "Aizawl", hi: "आइजोल", mr: "आइझॉल" }, tehsils: [] },
      { name: { en: "Champhai", hi: "चंफाई", mr: "चंफाई" }, tehsils: [] },
      { name: { en: "Hnahthial", hi: "ह्नाहतियल", mr: "ह्नाहतियल" }, tehsils: [] },
      { name: { en: "Khawzawl", hi: "ख्वाजॉल", mr: "ख्वाजॉल" }, tehsils: [] },
      { name: { en: "Kolasib", hi: "कोलासिब", mr: "कोलासिब" }, tehsils: [] },
      { name: { en: "Lawngtlai", hi: "लॉन्गटलाई", mr: "लॉन्गटलाई" }, tehsils: [] },
      { name: { en: "Lunglei", hi: "लुंगलेई", mr: "लुंगलेई" }, tehsils: [] },
      { name: { en: "Mamit", hi: "मामित", mr: "मामित" }, tehsils: [] },
      { name: { en: "Saitual", hi: "साइतुअल", mr: "साइतुअल" }, tehsils: [] },
      { name: { en: "Serchhip", hi: "सेरछिप", mr: "सेरछिप" }, tehsils: [] },
      { name: { en: "Siaha", hi: "सियाहा", mr: "सियाहा" }, tehsils: [] }
    ]
  },

  {
    id: "Nagaland",
    name: { en: "Nagaland", hi: "नागालैंड", mr: "नागालँड" },
    districts: [
      { name: { en: "Chumoukedima", hi: "चुमौकेदीमा", mr: "चुमौकेदीमा" }, tehsils: [] },
      { name: { en: "Dimapur", hi: "दीमापुर", mr: "दीमापूर" }, tehsils: [] },
      { name: { en: "Kiphire", hi: "किफिरे", mr: "किफिरे" }, tehsils: [] },
      { name: { en: "Kohima", hi: "कोहिमा", mr: "कोहिमा" }, tehsils: [] },
      { name: { en: "Longleng", hi: "लोंगलेंग", mr: "लोंगलेंग" }, tehsils: [] },
      { name: { en: "Mokokchung", hi: "मोकोकचुंग", mr: "मोकोकचुंग" }, tehsils: [] },
      { name: { en: "Mon", hi: "मोन", mr: "मोन" }, tehsils: [] },
      { name: { en: "Niuland", hi: "नियुलैंड", mr: "नियुलँड" }, tehsils: [] },
      { name: { en: "Noklak", hi: "नोकलाक", mr: "नोकलाक" }, tehsils: [] },
      { name: { en: "Peren", hi: "पेरेन", mr: "पेरेन" }, tehsils: [] },
      { name: { en: "Phek", hi: "फेक", mr: "फेक" }, tehsils: [] },
      { name: { en: "Shamator", hi: "शामाटोर", mr: "शामाटोर" }, tehsils: [] },
      { name: { en: "Tseminyu", hi: "त्सेमिन्यू", mr: "त्सेमिन्यू" }, tehsils: [] },
      { name: { en: "Tuensang", hi: "त्वेंसांग", mr: "त्वेंसांग" }, tehsils: [] },
      { name: { en: "Wokha", hi: "वोखा", mr: "वोखा" }, tehsils: [] },
      { name: { en: "Zunheboto", hi: "जुनहेबोटो", mr: "जुनहेबोटो" }, tehsils: [] }
    ]
  },

  {
    id: "Odisha",
    name: { en: "Odisha", hi: "ओडिशा", mr: "ओडिशा" },
    districts: [
      { name: { en: "Angul", hi: "अनुगुल", mr: "अंगुल" }, tehsils: [] },
      { name: { en: "Balangir", hi: "बलांगीर", mr: "बलांगीर" }, tehsils: [] },
      { name: { en: "Balasore", hi: "बालासोर", mr: "बालासोर" }, tehsils: [] },
      { name: { en: "Bargarh", hi: "बरगढ़", mr: "बरगड" }, tehsils: [] },
      { name: { en: "Bhadrak", hi: "भद्रक", mr: "भद्रक" }, tehsils: [] },
      { name: { en: "Boudh", hi: "बौद्ध", mr: "बौध" }, tehsils: [] },
      { name: { en: "Cuttack", hi: "कटक", mr: "कटक" }, tehsils: [] },
      { name: { en: "Deogarh", hi: "देवगढ़", mr: "देवगड" }, tehsils: [] },
      { name: { en: "Dhenkanal", hi: "ढेंकनाल", mr: "ढेंकनाल" }, tehsils: [] },
      { name: { en: "Gajapati", hi: "गजपति", mr: "गजपती" }, tehsils: [] },
      { name: { en: "Ganjam", hi: "गंजाम", mr: "गंजाम" }, tehsils: [] },
      { name: { en: "Jagatsinghpur", hi: "जगतसिंहपुर", mr: "जगतसिंहपूर" }, tehsils: [] },
      { name: { en: "Jajpur", hi: "जाजपुर", mr: "जाजपूर" }, tehsils: [] },
      { name: { en: "Jharsuguda", hi: "झारसुगुड़ा", mr: "झारसुगुडा" }, tehsils: [] },
      { name: { en: "Kalahandi", hi: "कालाहांडी", mr: "कालाहांडी" }, tehsils: [] },
      { name: { en: "Kandhamal", hi: "कंधमाल", mr: "कंधमाल" }, tehsils: [] },
      { name: { en: "Kendrapara", hi: "केंद्रपाड़ा", mr: "केंद्रापाडा" }, tehsils: [] },
      { name: { en: "Kendujhar", hi: "केंदुझर", mr: "केंदुझर" }, tehsils: [] },
      { name: { en: "Khurda", hi: "खोर्धा", mr: "खोर्धा" }, tehsils: [] },
      { name: { en: "Koraput", hi: "कोरापुट", mr: "कोरापुट" }, tehsils: [] },
      { name: { en: "Malkangiri", hi: "मलकानगिरी", mr: "मलकानगिरी" }, tehsils: [] },
      { name: { en: "Mayurbhanj", hi: "मयूरभंज", mr: "मयूरभंज" }, tehsils: [] },
      { name: { en: "Nabarangpur", hi: "नबरंगपुर", mr: "नबरंगपूर" }, tehsils: [] },
      { name: { en: "Nayagarh", hi: "नयागढ़", mr: "नयागड" }, tehsils: [] },
      { name: { en: "Nuapada", hi: "नुआपाड़ा", mr: "नुआपाडा" }, tehsils: [] },
      { name: { en: "Puri", hi: "पुरी", mr: "पुरी" }, tehsils: [] },
      { name: { en: "Rayagada", hi: "रायगड़ा", mr: "रायगडा" }, tehsils: [] },
      { name: { en: "Sambalpur", hi: "संबलपुर", mr: "संबलपूर" }, tehsils: [] },
      { name: { en: "Subarnapur", hi: "सुबर्णपुर", mr: "सुबर्णपूर" }, tehsils: [] },
      { name: { en: "Sundargarh", hi: "सुंदरगढ़", mr: "सुंदरगड" }, tehsils: [] }
    ]
  },

  {
    id: "Punjab",
    name: { en: "Punjab", hi: "पंजाब", mr: "पंजाब" },
    districts: [
      { name: { en: "Amritsar", hi: "अमृतसर", mr: "अमृतसर" }, tehsils: [] },
      { name: { en: "Barnala", hi: "बरनाला", mr: "बरनाला" }, tehsils: [] },
      { name: { en: "Bathinda", hi: "बठिंडा", mr: "बठिंडा" }, tehsils: [] },
      { name: { en: "Faridkot", hi: "फरीदकोट", mr: "फरीदकोट" }, tehsils: [] },
      { name: { en: "Fatehgarh Sahib", hi: "फतेहगढ़ साहिब", mr: "फतेहगड साहिब" }, tehsils: [] },
      { name: { en: "Fazilka", hi: "फाजिल्का", mr: "फाजिल्का" }, tehsils: [] },
      { name: { en: "Ferozepur", hi: "फिरोजपुर", mr: "फिरोजपूर" }, tehsils: [] },
      { name: { en: "Gurdaspur", hi: "गुरदासपुर", mr: "गुरदासपूर" }, tehsils: [] },
      { name: { en: "Hoshiarpur", hi: "होशियारपुर", mr: "होशियारपूर" }, tehsils: [] },
      { name: { en: "Jalandhar", hi: "जालंधर", mr: "जालंधर" }, tehsils: [] },
      { name: { en: "Kapurthala", hi: "कपूरथला", mr: "कपूरथला" }, tehsils: [] },
      { name: { en: "Ludhiana", hi: "लुधियाना", mr: "लुधियाना" }, tehsils: [] },
      { name: { en: "Malerkotla", hi: "मलेरकोटला", mr: "मलेरकोटला" }, tehsils: [] },
      { name: { en: "Mansa", hi: "मानसा", mr: "मानसा" }, tehsils: [] },
      { name: { en: "Moga", hi: "मोगा", mr: "मोगा" }, tehsils: [] },
      { name: { en: "Mohali", hi: "मोहाली", mr: "मोहाली" }, tehsils: [] },
      { name: { en: "Muktsar", hi: "मुक्तसर", mr: "मुक्तसर" }, tehsils: [] },
      { name: { en: "Nawanshahr", hi: "नवांशहर", mr: "नवांशहर" }, tehsils: [] },
      { name: { en: "Pathankot", hi: "पठानकोट", mr: "पठाणकोट" }, tehsils: [] },
      { name: { en: "Patiala", hi: "पटियाला", mr: "पटियाला" }, tehsils: [] },
      { name: { en: "Rupnagar", hi: "रूपनगर", mr: "रूपनगर" }, tehsils: [] },
      { name: { en: "Sangrur", hi: "संगरूर", mr: "संगरूर" }, tehsils: [] },
      { name: { en: "Tarn Taran", hi: "तरन तारन", mr: "तरन तारन" }, tehsils: [] }
    ]
  },

  {
    id: "Rajasthan",
    name: { en: "Rajasthan", hi: "राजस्थान", mr: "राजस्थान" },
    districts: [
      { name: { en: "Ajmer", hi: "अजमेर", mr: "अजमेर" }, tehsils: [] },
      { name: { en: "Alwar", hi: "अलवर", mr: "अलवर" }, tehsils: [] },
      { name: { en: "Banswara", hi: "बांसवाड़ा", mr: "बांसवाडा" }, tehsils: [] },
      { name: { en: "Baran", hi: "बारां", mr: "बारां" }, tehsils: [] },
      { name: { en: "Barmer", hi: "बाड़मेर", mr: "बाडमेर" }, tehsils: [] },
      { name: { en: "Bharatpur", hi: "भरतपुर", mr: "भरतपूर" }, tehsils: [] },
      { name: { en: "Bhilwara", hi: "भीलवाड़ा", mr: "भीलवाडा" }, tehsils: [] },
      { name: { en: "Bikaner", hi: "बीकानेर", mr: "बीकानेर" }, tehsils: [] },
      { name: { en: "Bundi", hi: "बूंदी", mr: "बूंदी" }, tehsils: [] },
      { name: { en: "Chittorgarh", hi: "चित्तौड़गढ़", mr: "चित्तौडगड" }, tehsils: [] },
      { name: { en: "Churu", hi: "चूरू", mr: "चूरू" }, tehsils: [] },
      { name: { en: "Dausa", hi: "दौसा", mr: "दौसा" }, tehsils: [] },
      { name: { en: "Dholpur", hi: "धौलपुर", mr: "धौलपूर" }, tehsils: [] },
      { name: { en: "Dungarpur", hi: "डूंगरपुर", mr: "डूंगरपूर" }, tehsils: [] },
      { name: { en: "Hanumangarh", hi: "हनुमानगढ़", mr: "हनुमानगड" }, tehsils: [] },
      { name: { en: "Jaipur", hi: "जयपुर", mr: "जयपूर" }, tehsils: [] },
      { name: { en: "Jaisalmer", hi: "जैसलमेर", mr: "जैसलमेर" }, tehsils: [] },
      { name: { en: "Jalore", hi: "जालोर", mr: "जालोर" }, tehsils: [] },
      { name: { en: "Jhalawar", hi: "झालावाड़", mr: "झालावाड" }, tehsils: [] },
      { name: { en: "Jhunjhunu", hi: "झुंझुनूं", mr: "झुंझुनू" }, tehsils: [] },
      { name: { en: "Jodhpur", hi: "जोधपुर", mr: "जोधपूर" }, tehsils: [] },
      { name: { en: "Karauli", hi: "करौली", mr: "करौली" }, tehsils: [] },
      { name: { en: "Kota", hi: "कोटा", mr: "कोटा" }, tehsils: [] },
      { name: { en: "Nagaur", hi: "नागौर", mr: "नागौर" }, tehsils: [] },
      { name: { en: "Pali", hi: "पाली", mr: "पाली" }, tehsils: [] },
      { name: { en: "Pratapgarh", hi: "प्रतापगढ़", mr: "प्रतापगड" }, tehsils: [] },
      { name: { en: "Rajsamand", hi: "राजसमंद", mr: "राजसमंद" }, tehsils: [] },
      { name: { en: "Sawai Madhopur", hi: "सवाई माधोपुर", mr: "सवाई माधोपूर" }, tehsils: [] },
      { name: { en: "Sikar", hi: "सीकर", mr: "सीकर" }, tehsils: [] },
      { name: { en: "Sirohi", hi: "सिरोही", mr: "सिरोही" }, tehsils: [] },
      { name: { en: "Sri Ganganagar", hi: "श्रीगंगानगर", mr: "श्रीगंगानगर" }, tehsils: [] },
      { name: { en: "Tonk", hi: "टोंक", mr: "टोंक" }, tehsils: [] },
      { name: { en: "Udaipur", hi: "उदयपुर", mr: "उदयपूर" }, tehsils: [] }
    ]
  },

  {
    id: "Sikkim",
    name: { en: "Sikkim", hi: "सिक्किम", mr: "सिक्कीम" },
    districts: [
      { name: { en: "East Sikkim", hi: "पूर्वी सिक्किम", mr: "पूर्व सिक्कीम" }, tehsils: [] },
      { name: { en: "North Sikkim", hi: "उत्तरी सिक्किम", mr: "उत्तर सिक्कीम" }, tehsils: [] },
      { name: { en: "Pakyong", hi: "पाकयोंग", mr: "पाकयोंग" }, tehsils: [] },
      { name: { en: "Soreng", hi: "सोरेंग", mr: "सोरेंग" }, tehsils: [] },
      { name: { en: "South Sikkim", hi: "दक्षिणी सिक्किम", mr: "दक्षिण सिक्कीम" }, tehsils: [] },
      { name: { en: "West Sikkim", hi: "पश्चिमी सिक्किम", mr: "पश्चिम सिक्कीम" }, tehsils: [] }
    ]
  },

  {
    id: "Tamil Nadu",
    name: { en: "Tamil Nadu", hi: "तमिलनाडु", mr: "तमिळनाडू" },
    districts: [
      { name: { en: "Ariyalur", hi: "अरियालुर", mr: "अरियालुर" }, tehsils: [] },
      { name: { en: "Chengalpattu", hi: "चेंगलपट्टू", mr: "चेंगलपट्टू" }, tehsils: [] },
      { name: { en: "Chennai", hi: "चेन्नई", mr: "चेन्नई" }, tehsils: [] },
      { name: { en: "Coimbatore", hi: "कोयंबटूर", mr: "कोयंबटूर" }, tehsils: [] },
      { name: { en: "Cuddalore", hi: "कड्डलोर", mr: "कड्डलोर" }, tehsils: [] },
      { name: { en: "Dharmapuri", hi: "धर्मपुरी", mr: "धर्मपुरी" }, tehsils: [] },
      { name: { en: "Dindigul", hi: "डिंडीगुल", mr: "डिंडीगुल" }, tehsils: [] },
      { name: { en: "Erode", hi: "इरोड", mr: "इरोड" }, tehsils: [] },
      { name: { en: "Kallakurichi", hi: "कल्लाकुरिची", mr: "कल्लाकुरिची" }, tehsils: [] },
      { name: { en: "Kanchipuram", hi: "कांचीपुरम", mr: "कांचीपुरम" }, tehsils: [] },
      { name: { en: "Kanyakumari", hi: "कन्याकुमारी", mr: "कन्याकुमारी" }, tehsils: [] },
      { name: { en: "Karur", hi: "करूर", mr: "करूर" }, tehsils: [] },
      { name: { en: "Krishnagiri", hi: "कृष्णागिरि", mr: "कृष्णागिरि" }, tehsils: [] },
      { name: { en: "Madurai", hi: "मदुरई", mr: "मदुरई" }, tehsils: [] },
      { name: { en: "Mayiladuthurai", hi: "मयिलादुतुरई", mr: "मयिलादुतुरई" }, tehsils: [] },
      { name: { en: "Nagapattinam", hi: "नागपट्टिनम", mr: "नागपट्टिनम" }, tehsils: [] },
      { name: { en: "Namakkal", hi: "नामक्कल", mr: "नामक्कल" }, tehsils: [] },
      { name: { en: "Nilgiris", hi: "नीलगिरी", mr: "नीलगिरी" }, tehsils: [] },
      { name: { en: "Perambalur", hi: "पेरम्बलूर", mr: "पेरम्बलूर" }, tehsils: [] },
      { name: { en: "Pudukkottai", hi: "पुदुकोट्टई", mr: "पुदुकोट्टई" }, tehsils: [] },
      { name: { en: "Ramanathapuram", hi: "रामनाथपुरम", mr: "रामनाथपुरम" }, tehsils: [] },
      { name: { en: "Ranipet", hi: "रानीपेट", mr: "रानीपेट" }, tehsils: [] },
      { name: { en: "Salem", hi: "सेलम", mr: "सेलम" }, tehsils: [] },
      { name: { en: "Sivaganga", hi: "शिवगंगा", mr: "शिवगंगा" }, tehsils: [] },
      { name: { en: "Tenkasi", hi: "तेनकासी", mr: "तेनकासी" }, tehsils: [] },
      { name: { en: "Thanjavur", hi: "तंजावुर", mr: "तंजावूर" }, tehsils: [] },
      { name: { en: "Theni", hi: "थेनी", mr: "थेनी" }, tehsils: [] },
      { name: { en: "Thoothukudi", hi: "थूथुकुडी", mr: "थूथुकुडी" }, tehsils: [] },
      { name: { en: "Tiruchirappalli", hi: "तिरुचिरापल्ली", mr: "तिरुचिरापल्ली" }, tehsils: [] },
      { name: { en: "Tirunelveli", hi: "तिरुनेलवेली", mr: "तिरुनेलवेली" }, tehsils: [] },
      { name: { en: "Tirupathur", hi: "तिरुपत्तूर", mr: "तिरुपत्तूर" }, tehsils: [] },
      { name: { en: "Tiruppur", hi: "तिरुप्पूर", mr: "तिरुप्पूर" }, tehsils: [] },
      { name: { en: "Tiruvallur", hi: "तिरुवल्लूर", mr: "तिरुवल्लूर" }, tehsils: [] },
      { name: { en: "Tiruvannamalai", hi: "तिरुवन्नामलाई", mr: "तिरुवन्नामलाई" }, tehsils: [] },
      { name: { en: "Tiruvarur", hi: "तिरुवरूर", mr: "तिरुवरूर" }, tehsils: [] },
      { name: { en: "Vellore", hi: "वेल्लोर", mr: "वेल्लोर" }, tehsils: [] },
      { name: { en: "Viluppuram", hi: "विलुप्पुरम", mr: "विलुप्पुरम" }, tehsils: [] },
      { name: { en: "Virudhunagar", hi: "विरुधुनगर", mr: "विरुधुनगर" }, tehsils: [] }
    ]
  },

  {
    id: "Telangana",
    name: { en: "Telangana", hi: "तेलंगाना", mr: "तेलंगणा" },
    districts: [
      { name: { en: "Adilabad", hi: "आदिलाबाद", mr: "आदिलाबाद" }, tehsils: [] },
      { name: { en: "Bhadradri Kothagudem", hi: "भद्राद्री कोठागुडेम", mr: "भद्राद्री कोठागुडेम" }, tehsils: [] },
      { name: { en: "Hanumakonda", hi: "हनुमकोंडा", mr: "हनुमकोंडा" }, tehsils: [] },
      { name: { en: "Hyderabad", hi: "हैदराबाद", mr: "हैदराबाद" }, tehsils: [] },
      { name: { en: "Jagtial", hi: "जगतियाल", mr: "जगतियाल" }, tehsils: [] },
      { name: { en: "Jangaon", hi: "जंगांव", mr: "जंगाव" }, tehsils: [] },
      { name: { en: "Jayashankar Bhupalpally", hi: "जयशंकर भूपालपल्ली", mr: "जयशंकर भूपालपल्ली" }, tehsils: [] },
      { name: { en: "Jogulamba Gadwal", hi: "जोगुलांबा गडवाल", mr: "जोगुलांबा गडवाल" }, tehsils: [] },
      { name: { en: "Kamareddy", hi: "कामारेड्डी", mr: "कामारेड्डी" }, tehsils: [] },
      { name: { en: "Karimnagar", hi: "करीमनगर", mr: "करीमनगर" }, tehsils: [] },
      { name: { en: "Khammam", hi: "खम्मम", mr: "खम्मम" }, tehsils: [] },
      { name: { en: "Kumuram Bheem", hi: "कुमुराम भीम", mr: "कुमुराम भीम" }, tehsils: [] },
      { name: { en: "Mahabubabad", hi: "महबुबाबाद", mr: "महबूबाबाद" }, tehsils: [] },
      { name: { en: "Mahabubnagar", hi: "महबूबनगर", mr: "महबूबनगर" }, tehsils: [] },
      { name: { en: "Mancherial", hi: "मंचेरियल", mr: "मंचेरियल" }, tehsils: [] },
      { name: { en: "Medak", hi: "मेडक", mr: "मेडक" }, tehsils: [] },
      { name: { en: "Medchal–Malkajgiri", hi: "मेडचल-मलकाजगिरी", mr: "मेडचल-मलकाजगिरी" }, tehsils: [] },
      { name: { en: "Mulugu", hi: "मुलुगु", mr: "मुलुगु" }, tehsils: [] },
      { name: { en: "Nagarkurnool", hi: "नगरकुर्नूल", mr: "नगरकुर्नूल" }, tehsils: [] },
      { name: { en: "Nalgonda", hi: "नलगोंडा", mr: "नलगोंडा" }, tehsils: [] },
      { name: { en: "Narayanpet", hi: "नारायणपेट", mr: "नारायणपेट" }, tehsils: [] },
      { name: { en: "Nirmal", hi: "निर्मल", mr: "निर्मल" }, tehsils: [] },
      { name: { en: "Nizamabad", hi: "निजामाबाद", mr: "निजामाबाद" }, tehsils: [] },
      { name: { en: "Peddapalli", hi: "पेद्दापल्ली", mr: "पेद्दापल्ली" }, tehsils: [] },
      { name: { en: "Rajanna Sircilla", hi: "राजन्ना सिरसिल्ला", mr: "राजन्ना सिरसिल्ला" }, tehsils: [] },
      { name: { en: "Rangareddy", hi: "रंगारेड्डी", mr: "रंगारेड्डी" }, tehsils: [] },
      { name: { en: "Sangareddy", hi: "संगारेड्डी", mr: "संगारेड्डी" }, tehsils: [] },
      { name: { en: "Siddipet", hi: "सिद्दीपेट", mr: "सिद्दीपेट" }, tehsils: [] },
      { name: { en: "Suryapet", hi: "सूर्यापेट", mr: "सूर्यापेट" }, tehsils: [] },
      { name: { en: "Vikarabad", hi: "विकाराबाद", mr: "विकाराबाद" }, tehsils: [] },
      { name: { en: "Wanaparthy", hi: "वानपर्थी", mr: "वानपर्थी" }, tehsils: [] },
      { name: { en: "Warangal", hi: "वारंगल", mr: "वारंगल" }, tehsils: [] },
      { name: { en: "Yadadri Bhuvanagiri", hi: "यादाद्री भुवनगिरी", mr: "यादाद्री भुवनगिरी" }, tehsils: [] }
    ]
  },

  {
    id: "Tripura",
    name: { en: "Tripura", hi: "त्रिपुरा", mr: "त्रिपुरा" },
    districts: [
      { name: { en: "Dhalai", hi: "धलाई", mr: "धलाई" }, tehsils: [] },
      { name: { en: "Gomati", hi: "गोमती", mr: "गोमती" }, tehsils: [] },
      { name: { en: "Khowai", hi: "खोवाई", mr: "खोवाई" }, tehsils: [] },
      { name: { en: "North Tripura", hi: "उत्तरी त्रिपुरा", mr: "उत्तर त्रिपुरा" }, tehsils: [] },
      { name: { en: "Sipahijala", hi: "सिपाहीजाला", mr: "सिपाहीजाला" }, tehsils: [] },
      { name: { en: "South Tripura", hi: "दक्षिणी त्रिपुरा", mr: "दक्षिण त्रिपुरा" }, tehsils: [] },
      { name: { en: "Unakoti", hi: "उनाकोटी", mr: "उनाकोटी" }, tehsils: [] },
      { name: { en: "West Tripura", hi: "पश्चिमी त्रिपुरा", mr: "पश्चिम त्रिपुरा" }, tehsils: [] }
    ]
  },

  {
    id: "Uttarakhand",
    name: { en: "Uttarakhand", hi: "उत्तराखंड", mr: "उत्तराखंड" },
    districts: [
      { name: { en: "Almora", hi: "अल्मोड़ा", mr: "अल्मोडा" }, tehsils: [] },
      { name: { en: "Bageshwar", hi: "बागेश्वर", mr: "बागेश्वर" }, tehsils: [] },
      { name: { en: "Chamoli", hi: "चमोली", mr: "चमोली" }, tehsils: [] },
      { name: { en: "Champawat", hi: "चंपावत", mr: "चंपावत" }, tehsils: [] },
      { name: { en: "Dehradun", hi: "देहरादून", mr: "देहरादून" }, tehsils: [] },
      { name: { en: "Haridwar", hi: "हरिद्वार", mr: "हरिद्वार" }, tehsils: [] },
      { name: { en: "Nainital", hi: "नैनीताल", mr: "नैनीताल" }, tehsils: [] },
      { name: { en: "Pauri Garhwal", hi: "पौड़ी गढ़वाल", mr: "पौडी गडवाल" }, tehsils: [] },
      { name: { en: "Pithoragarh", hi: "पिथोरागढ़", mr: "पिथोरागड" }, tehsils: [] },
      { name: { en: "Rudraprayag", hi: "रुद्रप्रयाग", mr: "रुद्रप्रयाग" }, tehsils: [] },
      { name: { en: "Tehri Garhwal", hi: "टिहरी गढ़वाल", mr: "टिहरी गडवाल" }, tehsils: [] },
      { name: { en: "Udham Singh Nagar", hi: "उधम सिंह नगर", mr: "उधम सिंह नगर" }, tehsils: [] },
      { name: { en: "Uttarkashi", hi: "उत्तरकाशी", mr: "उत्तरकाशी" }, tehsils: [] }
    ]
  },

  {
    id: "Uttar Pradesh",
    name: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश", mr: "उत्तर प्रदेश" },
    districts: [
      { name: { en: "Agra", hi: "आगरा", mr: "आगरा" }, tehsils: [] },
      { name: { en: "Aligarh", hi: "अलीगढ़", mr: "अलीगड" }, tehsils: [] },
      { name: { en: "Ambedkar Nagar", hi: "अंबेडकर नगर", mr: "अंबेडकर नगर" }, tehsils: [] },
      { name: { en: "Amethi", hi: "अमेठी", mr: "अमेठी" }, tehsils: [] },
      { name: { en: "Amroha", hi: "अमरोहा", mr: "अमरोहा" }, tehsils: [] },
      { name: { en: "Auraiya", hi: "औरैया", mr: "औरैया" }, tehsils: [] },
      { name: { en: "Ayodhya", hi: "अयोध्या", mr: "अयोध्या" }, tehsils: [] },
      { name: { en: "Azamgarh", hi: "आजमगढ़", mr: "आजमगड" }, tehsils: [] },
      { name: { en: "Badaun", hi: "बदायूं", mr: "बदायूं" }, tehsils: [] },
      { name: { en: "Bagpat", hi: "बागपत", mr: "बागपत" }, tehsils: [] },
      { name: { en: "Bahraich", hi: "बहराइच", mr: "बहराइच" }, tehsils: [] },
      { name: { en: "Ballia", hi: "बलिया", mr: "बलिया" }, tehsils: [] },
      { name: { en: "Balrampur", hi: "बलरामपुर", mr: "बलरामपूर" }, tehsils: [] },
      { name: { en: "Banda", hi: "बांदा", mr: "बांदा" }, tehsils: [] },
      { name: { en: "Barabanki", hi: "बाराबंकी", mr: "बाराबंकी" }, tehsils: [] },
      { name: { en: "Bareilly", hi: "बरेली", mr: "बरेली" }, tehsils: [] },
      { name: { en: "Basti", hi: "बस्ती", mr: "बस्ती" }, tehsils: [] },
      { name: { en: "Bhadohi", hi: "भदोही", mr: "भदोही" }, tehsils: [] },
      { name: { en: "Bijnor", hi: "बिजनौर", mr: "बिजनौर" }, tehsils: [] },
      { name: { en: "Bulandshahr", hi: "बुलंदशहर", mr: "बुलंदशहर" }, tehsils: [] },
      { name: { en: "Chandauli", hi: "चंदौली", mr: "चंदौली" }, tehsils: [] },
      { name: { en: "Chitrakoot", hi: "चित्रकूट", mr: "चित्रकूट" }, tehsils: [] },
      { name: { en: "Deoria", hi: "देवरिया", mr: "देवरिया" }, tehsils: [] },
      { name: { en: "Etah", hi: "एटा", mr: "एटा" }, tehsils: [] },
      { name: { en: "Etawah", hi: "इटावा", mr: "इटावा" }, tehsils: [] },
      { name: { en: "Farrukhabad", hi: "फर्रुखाबाद", mr: "फर्रुखाबाद" }, tehsils: [] },
      { name: { en: "Fatehpur", hi: "फतेहपुर", mr: "फतेहपूर" }, tehsils: [] },
      { name: { en: "Firozabad", hi: "फिरोजाबाद", mr: "फिरोजाबाद" }, tehsils: [] },
      { name: { en: "Gautam Buddh Nagar", hi: "गौतम बुद्ध नगर", mr: "गौतम बुद्ध नगर" }, tehsils: [] },
      { name: { en: "Ghaziabad", hi: "गाजियाबाद", mr: "गाजियाबाद" }, tehsils: [] },
      { name: { en: "Ghazipur", hi: "गाजीपुर", mr: "गाजीपूर" }, tehsils: [] },
      { name: { en: "Gonda", hi: "गोंडा", mr: "गोंडा" }, tehsils: [] },
      { name: { en: "Gorakhpur", hi: "गोरखपुर", mr: "गोरखपूर" }, tehsils: [] },
      { name: { en: "Hamirpur", hi: "हमीरपुर", mr: "हमीरपूर" }, tehsils: [] },
      { name: { en: "Hapur", hi: "हापुड़", mr: "हापुड" }, tehsils: [] },
      { name: { en: "Hardoi", hi: "हरदोई", mr: "हरदोई" }, tehsils: [] },
      { name: { en: "Hathras", hi: "हाथरस", mr: "हाथरस" }, tehsils: [] },
      { name: { en: "Jalaun", hi: "जालौन", mr: "जालौन" }, tehsils: [] },
      { name: { en: "Jaunpur", hi: "जौनपुर", mr: "जौनपूर" }, tehsils: [] },
      { name: { en: "Jhansi", hi: "झांसी", mr: "झांसी" }, tehsils: [] },
      { name: { en: "Kannauj", hi: "कन्नौज", mr: "कन्नौज" }, tehsils: [] },
      { name: { en: "Kanpur Dehat", hi: "कानपुर देहात", mr: "कानपूर देहात" }, tehsils: [] },
      { name: { en: "Kanpur Nagar", hi: "कानपुर नगर", mr: "कानपूर नगर" }, tehsils: [] },
      { name: { en: "Kasganj", hi: "कासगंज", mr: "कासगंज" }, tehsils: [] },
      { name: { en: "Kaushambi", hi: "कौशांबी", mr: "कौशांबी" }, tehsils: [] },
      { name: { en: "Kheri", hi: "खीरी", mr: "खीरी" }, tehsils: [] },
      { name: { en: "Kushinagar", hi: "कुशीनगर", mr: "कुशीनगर" }, tehsils: [] },
      { name: { en: "Lalitpur", hi: "ललितपुर", mr: "ललितपूर" }, tehsils: [] },
      { name: { en: "Lucknow", hi: "लखनऊ", mr: "लखनऊ" }, tehsils: [] },
      { name: { en: "Maharajganj", hi: "महाराजगंज", mr: "महाराजगंज" }, tehsils: [] },
      { name: { en: "Mahoba", hi: "महोबा", mr: "महोबा" }, tehsils: [] },
      { name: { en: "Mainpuri", hi: "मैनपुरी", mr: "मैनपुरी" }, tehsils: [] },
      { name: { en: "Mathura", hi: "मथुरा", mr: "मथुरा" }, tehsils: [] },
      { name: { en: "Mau", hi: "मऊ", mr: "मऊ" }, tehsils: [] },
      { name: { en: "Meerut", hi: "मेरठ", mr: "मेरठ" }, tehsils: [] },
      { name: { en: "Mirzapur", hi: "मिर्जापुर", mr: "मिर्झापूर" }, tehsils: [] },
      { name: { en: "Moradabad", hi: "मुरादाबाद", mr: "मुरादाबाद" }, tehsils: [] },
      { name: { en: "Muzaffarnagar", hi: "मुजफ्फरनगर", mr: "मुजफ्फरनगर" }, tehsils: [] },
      { name: { en: "Pilibhit", hi: "पीलीभीत", mr: "पीलीभीत" }, tehsils: [] },
      { name: { en: "Pratapgarh", hi: "प्रतापगढ़", mr: "प्रतापगड" }, tehsils: [] },
      { name: { en: "Prayagraj", hi: "प्रयागराज", mr: "प्रयागराज" }, tehsils: [] },
      { name: { en: "Raebareli", hi: "रायबरेली", mr: "रायबरेली" }, tehsils: [] },
      { name: { en: "Rampur", hi: "रामपुर", mr: "रामपूर" }, tehsils: [] },
      { name: { en: "Saharanpur", hi: "सहारनपुर", mr: "सहारनपूर" }, tehsils: [] },
      { name: { en: "Sambhal", hi: "संभल", mr: "संभल" }, tehsils: [] },
      { name: { en: "Sant Kabir Nagar", hi: "संत कबीर नगर", mr: "संत कबीर नगर" }, tehsils: [] },
      { name: { en: "Shahjahanpur", hi: "शाहजहांपुर", mr: "शाहजहांपूर" }, tehsils: [] },
      { name: { en: "Shamli", hi: "शामली", mr: "शामली" }, tehsils: [] },
      { name: { en: "Shrawasti", hi: "श्रावस्ती", mr: "श्रावस्ती" }, tehsils: [] },
      { name: { en: "Siddharthnagar", hi: "सिद्धार्थनगर", mr: "सिद्धार्थनगर" }, tehsils: [] },
      { name: { en: "Sitapur", hi: "सीतापुर", mr: "सीतापूर" }, tehsils: [] },
      { name: { en: "Sonbhadra", hi: "सोनभद्र", mr: "सोनभद्र" }, tehsils: [] },
      { name: { en: "Sultanpur", hi: "सुल्तानपुर", mr: "सुलतानपूर" }, tehsils: [] },
      { name: { en: "Unnao", hi: "उन्नाव", mr: "उन्नाव" }, tehsils: [] },
      { name: { en: "Varanasi", hi: "वाराणसी", mr: "वाराणसी" }, tehsils: [] }
    ]
  },

  {
    id: "West Bengal",
    name: { en: "West Bengal", hi: "पश्चिम बंगाल", mr: "पश्चिम बंगाल" },
    districts: [
      { name: { en: "Alipurduar", hi: "अलीपुरद्वार", mr: "अलीपूरद्वार" }, tehsils: [] },
      { name: { en: "Bankura", hi: "बांकुड़ा", mr: "बांकुडा" }, tehsils: [] },
      { name: { en: "Birbhum", hi: "बीरभूम", mr: "बीरभूम" }, tehsils: [] },
      { name: { en: "Cooch Behar", hi: "कूच बिहार", mr: "कूच बिहार" }, tehsils: [] },
      { name: { en: "Dakshin Dinajpur", hi: "दक्षिण दिनाजपुर", mr: "दक्षिण दिनाजपूर" }, tehsils: [] },
      { name: { en: "Darjeeling", hi: "दार्जिलिंग", mr: "दार्जिलिंग" }, tehsils: [] },
      { name: { en: "Hooghly", hi: "हुगली", mr: "हुगळी" }, tehsils: [] },
      { name: { en: "Howrah", hi: "हावड़ा", mr: "हावडा" }, tehsils: [] },
      { name: { en: "Jalpaiguri", hi: "जलपाईगुड़ी", mr: "जलपाईगुडी" }, tehsils: [] },
      { name: { en: "Jhargram", hi: "झाड़ग्राम", mr: "झाडग्राम" }, tehsils: [] },
      { name: { en: "Kalimpong", hi: "कालिंपोंग", mr: "कालिंपोंग" }, tehsils: [] },
      { name: { en: "Kolkata", hi: "कोलकाता", mr: "कोलकाता" }, tehsils: [] },
      { name: { en: "Malda", hi: "मालदा", mr: "मालदा" }, tehsils: [] },
      { name: { en: "Murshidabad", hi: "मुर्शिदाबाद", mr: "मुर्शिदाबाद" }, tehsils: [] },
      { name: { en: "Nadia", hi: "नदिया", mr: "नदिया" }, tehsils: [] },
      { name: { en: "North 24 Parganas", hi: "उत्तर 24 परगना", mr: "उत्तर २४ परगणा" }, tehsils: [] },
      { name: { en: "Paschim Bardhaman", hi: "पश्चिम बर्धमान", mr: "पश्चिम बर्धमान" }, tehsils: [] },
      { name: { en: "Paschim Medinipur", hi: "पश्चिम मेदिनीपुर", mr: "पश्चिम मेदिनीपूर" }, tehsils: [] },
      { name: { en: "Purba Bardhaman", hi: "पूर्व बर्धमान", mr: "पूर्व बर्धमान" }, tehsils: [] },
      { name: { en: "Purba Medinipur", hi: "पूर्व मेदिनीपुर", mr: "पूर्व मेदिनीपूर" }, tehsils: [] },
      { name: { en: "Purulia", hi: "पुरुलिया", mr: "पुरुलिया" }, tehsils: [] },
      { name: { en: "South 24 Parganas", hi: "दक्षिण 24 परगना", mr: "दक्षिण २४ परगणा" }, tehsils: [] },
      { name: { en: "Uttar Dinajpur", hi: "उत्तर दिनाजपुर", mr: "उत्तर दिनाजपूर" }, tehsils: [] }
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // UNION TERRITORIES
  // ═══════════════════════════════════════════════════════════

  {
    id: "Andaman and Nicobar",
    name: { en: "Andaman and Nicobar Islands", hi: "अंडमान और निकोबार द्वीपसमूह", mr: "अंडमान आणि निकोबार बेटे" },
    districts: [
      { name: { en: "Nicobar", hi: "निकोबार", mr: "निकोबार" }, tehsils: [] },
      { name: { en: "North and Middle Andaman", hi: "उत्तर और मध्य अंडमान", mr: "उत्तर आणि मध्य अंडमान" }, tehsils: [] },
      { name: { en: "South Andaman", hi: "दक्षिण अंडमान", mr: "दक्षिण अंडमान" }, tehsils: [] }
    ]
  },

  {
    id: "Chandigarh",
    name: { en: "Chandigarh", hi: "चंडीगढ़", mr: "चंडीगड" },
    districts: [
      { name: { en: "Chandigarh", hi: "चंडीगढ़", mr: "चंडीगड" }, tehsils: [] }
    ]
  },

  {
    id: "Dadra Nagar Haveli and Daman Diu",
    name: { en: "Dadra and Nagar Haveli and Daman and Diu", hi: "दादरा और नगर हवेली और दमन और दीव", mr: "दादरा आणि नगर हवेली आणि दमण आणि दीव" },
    districts: [
      { name: { en: "Dadra and Nagar Haveli", hi: "दादरा और नगर हवेली", mr: "दादरा आणि नगर हवेली" }, tehsils: [] },
      { name: { en: "Daman", hi: "दमन", mr: "दमण" }, tehsils: [] },
      { name: { en: "Diu", hi: "दीव", mr: "दीव" }, tehsils: [] }
    ]
  },

  {
    id: "Delhi",
    name: { en: "Delhi", hi: "दिल्ली", mr: "दिल्ली" },
    districts: [
      { name: { en: "Central Delhi", hi: "मध्य दिल्ली", mr: "मध्य दिल्ली" }, tehsils: [] },
      { name: { en: "East Delhi", hi: "पूर्वी दिल्ली", mr: "पूर्व दिल्ली" }, tehsils: [] },
      { name: { en: "New Delhi", hi: "नई दिल्ली", mr: "नवी दिल्ली" }, tehsils: [] },
      { name: { en: "North Delhi", hi: "उत्तरी दिल्ली", mr: "उत्तर दिल्ली" }, tehsils: [] },
      { name: { en: "North East Delhi", hi: "उत्तर पूर्वी दिल्ली", mr: "उत्तर पूर्व दिल्ली" }, tehsils: [] },
      { name: { en: "North West Delhi", hi: "उत्तर पश्चिमी दिल्ली", mr: "उत्तर पश्चिम दिल्ली" }, tehsils: [] },
      { name: { en: "Shahdara", hi: "शाहदरा", mr: "शाहदरा" }, tehsils: [] },
      { name: { en: "South Delhi", hi: "दक्षिणी दिल्ली", mr: "दक्षिण दिल्ली" }, tehsils: [] },
      { name: { en: "South East Delhi", hi: "दक्षिण पूर्वी दिल्ली", mr: "दक्षिण पूर्व दिल्ली" }, tehsils: [] },
      { name: { en: "South West Delhi", hi: "दक्षिण पश्चिमी दिल्ली", mr: "दक्षिण पश्चिम दिल्ली" }, tehsils: [] },
      { name: { en: "West Delhi", hi: "पश्चिमी दिल्ली", mr: "पश्चिम दिल्ली" }, tehsils: [] }
    ]
  },

  {
    id: "Jammu and Kashmir",
    name: { en: "Jammu and Kashmir", hi: "जम्मू और कश्मीर", mr: "जम्मू आणि काश्मीर" },
    districts: [
      { name: { en: "Anantnag", hi: "अनंतनाग", mr: "अनंतनाग" }, tehsils: [] },
      { name: { en: "Bandipora", hi: "बांडीपोरा", mr: "बांडीपोरा" }, tehsils: [] },
      { name: { en: "Baramulla", hi: "बारामुला", mr: "बारामुला" }, tehsils: [] },
      { name: { en: "Budgam", hi: "बडगाम", mr: "बडगाम" }, tehsils: [] },
      { name: { en: "Doda", hi: "डोडा", mr: "डोडा" }, tehsils: [] },
      { name: { en: "Ganderbal", hi: "गांदरबल", mr: "गांदरबल" }, tehsils: [] },
      { name: { en: "Jammu", hi: "जम्मू", mr: "जम्मू" }, tehsils: [] },
      { name: { en: "Kathua", hi: "कठुआ", mr: "कठुआ" }, tehsils: [] },
      { name: { en: "Kishtwar", hi: "किश्तवार", mr: "किश्तवार" }, tehsils: [] },
      { name: { en: "Kulgam", hi: "कुलगाम", mr: "कुलगाम" }, tehsils: [] },
      { name: { en: "Kupwara", hi: "कुपवाड़ा", mr: "कुपवाडा" }, tehsils: [] },
      { name: { en: "Poonch", hi: "पुंछ", mr: "पुंछ" }, tehsils: [] },
      { name: { en: "Pulwama", hi: "पुलवामा", mr: "पुलवामा" }, tehsils: [] },
      { name: { en: "Rajouri", hi: "राजौरी", mr: "राजौरी" }, tehsils: [] },
      { name: { en: "Ramban", hi: "रामबन", mr: "रामबन" }, tehsils: [] },
      { name: { en: "Reasi", hi: "रियासी", mr: "रियासी" }, tehsils: [] },
      { name: { en: "Samba", hi: "सांबा", mr: "सांबा" }, tehsils: [] },
      { name: { en: "Shopian", hi: "शोपियां", mr: "शोपियां" }, tehsils: [] },
      { name: { en: "Srinagar", hi: "श्रीनगर", mr: "श्रीनगर" }, tehsils: [] },
      { name: { en: "Udhampur", hi: "उधमपुर", mr: "उधमपूर" }, tehsils: [] }
    ]
  },

  {
    id: "Ladakh",
    name: { en: "Ladakh", hi: "लद्दाख", mr: "लडाख" },
    districts: [
      { name: { en: "Kargil", hi: "कारगिल", mr: "कारगिल" }, tehsils: [] },
      { name: { en: "Leh", hi: "लेह", mr: "लेह" }, tehsils: [] }
    ]
  },

  {
    id: "Lakshadweep",
    name: { en: "Lakshadweep", hi: "लक्षद्वीप", mr: "लक्षद्वीप" },
    districts: [
      { name: { en: "Lakshadweep", hi: "लक्षद्वीप", mr: "लक्षद्वीप" }, tehsils: [] }
    ]
  },

  {
    id: "Puducherry",
    name: { en: "Puducherry", hi: "पुदुच्चेरी", mr: "पुदुच्चेरी" },
    districts: [
      { name: { en: "Karaikal", hi: "कराईकल", mr: "कराईकल" }, tehsils: [] },
      { name: { en: "Mahe", hi: "माहे", mr: "माहे" }, tehsils: [] },
      { name: { en: "Puducherry", hi: "पुदुच्चेरी", mr: "पुदुच्चेरी" }, tehsils: [] },
      { name: { en: "Yanam", hi: "यानम", mr: "यानम" }, tehsils: [] }
    ]
  }
];
