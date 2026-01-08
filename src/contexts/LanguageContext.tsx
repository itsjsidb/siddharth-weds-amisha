import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'gu' | 'hi' | 'en';

interface Translations {
  [key: string]: {
    gu: string;
    hi: string;
    en: string;
  };
}

export const translations: Translations = {
  // Navigation
  navHome: { gu: 'હોમ', hi: 'होम', en: 'Home' },
  navEvents: { gu: 'પ્રસંગો', hi: 'कार्यक्रम', en: 'Events' },
  navVenue: { gu: 'સ્થળ', hi: 'स्थान', en: 'Venue' },
  navFamily: { gu: 'કુટુંબ', hi: 'परिवार', en: 'Family' },
  navRSVP: { gu: 'RSVP', hi: 'RSVP', en: 'RSVP' },

  // Ganesha Shlok
  ganeshaShlok: {
    gu: 'વક્રતુણ્ડ મહાકાય સૂર્યકોટિ સમપ્રભઃ । નિર્વિઘ્નં કુરુ મે દેવ સર્વકાર્યેષુ સર્વદા ॥',
    hi: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
    en: 'O Lord Ganesha, of curved trunk, large body, and the brilliance of a million suns, please remove all obstacles from my endeavors, always.'
  },

  // Hero Section
  weds: { gu: 'સંગ', hi: 'संग', en: 'Weds' },
  groomName: { gu: 'સિધ્ધાર્થ', hi: 'सिद्धार्थ', en: 'Siddharth' },
  brideName: { gu: 'અમીષા', hi: 'अमीषा', en: 'Amisha' },
  saveTheDate: { gu: 'તારીખ સાચવો', hi: 'तारीख सहेजें', en: 'Save the Date' },
  weddingDate: { gu: 'ગુરૂવાર, ૨૯ જાન્યુઆરી ૨૦૨૬', hi: 'गुरुवार, 29 जनवरी 2026', en: 'Thursday, January 29, 2026' },
  
  // Greeting
  greeting: { gu: 'જય શ્રી કૃષ્ણ', hi: 'जय श्री कृष्ण', en: 'Jai Shree Krishna' },
  dearGuest: { gu: 'સ્નેહી શ્રી', hi: 'प्रिय', en: 'Dear' },

  // Invitation Text
  invitationText: {
    gu: 'શ્રી કુળદેવી માતાજીની અસીમ કૃપાથી અમારા સુપુત્ર ચિ. સિધ્ધાર્થ ના શુભ લગ્ન ચિ. અમીષા સાથે સંવત ૨૦૮૨ ના મહા સુદ-૧૧ ને ગુરૂવાર તા. ૨૯-૧-૨૦૨૬ ના શુભ દિને નિરધારેલ છે. તો આ શુભ પ્રસંગે નવદંપતિને આશિર્વાદ આપવા સહકુટુંબ પધારી શોભામાં અભિવૃધ્ધિ કરશોજી.',
    hi: 'श्री कुलदेवी माताजी की असीम कृपा से हमारे सुपुत्र चि. सिद्धार्थ का शुभ विवाह चि. अमीषा के साथ संवत २०८२ के माघ शुक्ल-११ को गुरुवार दिनांक २९-१-२०२६ के शुभ दिन निश्चित है। इस शुभ अवसर पर नवदंपति को आशीर्वाद देने सहपरिवार पधारकर शोभा बढ़ाएं।',
    en: 'By the infinite grace of Shri Kuldevi Mataji, the auspicious wedding of our son Chi. Siddharth with Chi. Amisha has been fixed on the auspicious day of Thursday, January 29, 2026 (Maha Sud-11, Samvat 2082). We cordially invite you with your family to bless the newlyweds and grace the occasion with your presence.'
  },

  // Countdown
  days: { gu: 'દિવસ', hi: 'दिन', en: 'Days' },
  hours: { gu: 'કલાક', hi: 'घंटे', en: 'Hours' },
  minutes: { gu: 'મિનિટ', hi: 'मिनट', en: 'Minutes' },
  seconds: { gu: 'સેકન્ડ', hi: 'सेकंड', en: 'Seconds' },
  countdownTitle: { gu: 'લગ્નમાં બાકી', hi: 'शादी में बाकी', en: 'Counting Down to' },

  // Events Section
  eventsTitle: { gu: 'મંગલિક પ્રસંગો', hi: 'मांगलिक कार्यक्रम', en: 'Wedding Events' },
  day1: { gu: 'દિવસ ૧', hi: 'दिन 1', en: 'Day 1' },
  day2: { gu: 'દિવસ ૨', hi: 'दिन 2', en: 'Day 2' },
  day1Date: { gu: 'બુધવાર, ૨૮ જાન્યુઆરી ૨૦૨૬', hi: 'बुधवार, 28 जनवरी 2026', en: 'Wednesday, January 28, 2026' },
  day2Date: { gu: 'ગુરૂવાર, ૨૯ જાન્યુઆરી ૨૦૨૬', hi: 'गुरुवार, 29 जनवरी 2026', en: 'Thursday, January 29, 2026' },

  // Day 1 Events
  ganeshSthapan: { gu: 'ગણેશ સ્થાપન', hi: 'गणेश स्थापन', en: 'Ganesh Sthapan' },
  mandapMuhurat: { gu: 'મંડપ મુહુર્ત', hi: 'मंडप मुहूर्त', en: 'Mandap Muhurat' },
  satyanarayanKatha: { gu: 'શ્રી સત્યનારાયણની કથા', hi: 'श्री सत्यनारायण कथा', en: 'Shri Satyanarayan Katha' },
  grahShanti: { gu: 'ગ્રહશાંતિ', hi: 'ग्रहशांति', en: 'Grah Shanti' },
  raasGarba: { gu: 'રાસ ગરબા', hi: 'रास गरबा', en: 'Raas Garba' },

  // Day 2 Events
  jaanPrasthan: { gu: 'જાન પ્રસ્થાન', hi: 'जान प्रस्थान', en: 'Jaan Prasthan' },
  ringCeremony: { gu: 'રીંગ સેરેમની', hi: 'अंगूठी समारोह', en: 'Ring Ceremony' },
  hastMelap: { gu: 'હસ્ત મેળાપ', hi: 'हस्त मेलाप', en: 'Hast Melap' },
  bhojanSamarambh: { gu: 'ભોજન સમારંભ', hi: 'भोजन समारोह', en: 'Bhojan Samarambh' },

  // Venue Section
  venueTitle: { gu: 'સ્થળ', hi: 'स्थान', en: 'Venue' },
  venueName: { gu: 'ધમ્મકવાડી', hi: 'धम्मकवाड़ी', en: 'Dhammakwadi' },
  venueAddress: { gu: 'પંચશીલ ચાર રસ્તા, ધોળકા', hi: 'पंचशील चार रस्ता, धोलका', en: 'Panchsheel Char Rasta, Dholka' },
  getDirections: { gu: 'દિશાઓ મેળવો', hi: 'दिशाएं प्राप्त करें', en: 'Get Directions' },

  // Family Section
  familyTitle: { gu: 'કુટુંબ', hi: 'परिवार', en: 'Family' },
  groomSide: { gu: 'વરપક્ષ', hi: 'वर पक्ष', en: "Groom's Side" },
  brideSide: { gu: 'કન્યાપક્ષ', hi: 'कन्या पक्ष', en: "Bride's Side" },
  groomParents: { gu: 'સ્મૃત. બિંદુબેન અને શ્રી હનુમાનપ્રસાદ મહારાજદીન જૈસવાલ', hi: 'स्मृत. बिंदुबेन और श्री हनुमानप्रसाद महाराजदीन जायसवाल', en: 'Smt. Binduben & Shri Hanumanprasad Maharajdin Jaiswal' },
  brideParents: { gu: 'સ્વ. કુસુમબેન અને શ્રી પ્રેમલાલ ભગવતીપ્રસાદ શાહુ (દાહોદ)', hi: 'स्व. कुसुमबेन और श्री प्रेमलाल भगवतीप्रसाद शाहू (दाहोद)', en: 'Late Kusumben & Shri Premlal Bhagwatiprasad Shahu (Dahod Resident)' },

  // Invocation Shlok
  invocationShlok: {
    gu: 'રિધ્ધી સિધ્ધી સહિત પધારજો ગૌરી નંદન ગણેશ । સહકુટુંબ સહિત પધારજો બ્રહ્મા વિષ્ણુ મહેશ ॥',
    hi: 'रिद्धी सिद्धी सहित पधारजो गौरी नंदन गणेश । सहकुटुंब सहित पधारजो ब्रह्मा विष्णु महेश ॥',
    en: 'May Lord Ganesha with Riddhi and Siddhi grace us with their presence. May Brahma, Vishnu, and Mahesh bless us with their divine presence along with their families.'
  },

  // Tahuko (Closing Message)
  tahukoTitle: { gu: 'તાહુકો', hi: 'ताहुको', en: 'Tahuko' },
  tahukoText: {
    gu: 'કોયલના ટહુકારે, મનના મણકારે, ઉગતી ઉષાએ, આથમતી સંધ્યાએ, ડગલામાં દસવાર, પગલામાં પંદરવાર, નયનમાં નેવુવાર, સપનામાં સોવાર, હૈયામાં હજારવાર, લખતીવખતે લાખોવાર, આપને કહેવાનું કે મારા ભાઈના લગ્નમાં જરૂર જરૂર આવજો હો...',
    hi: 'कोयल की कूक से, मन की मणि से, उगती सुबह से, ढलती शाम से, कदमों में दस बार, पगों में पंद्रह बार, नयनों में नब्बे बार, सपनों में सौ बार, दिल में हज़ार बार, लिखते समय लाखों बार, आपको कहना है कि मेरे भाई की शादी में ज़रूर ज़रूर आइए...',
    en: "With the cuckoo's song, with the heart's melody, with the rising dawn, with the setting twilight, ten times in every step, fifteen times in every stride, ninety times in my eyes, a hundred times in dreams, a thousand times in my heart, millions of times while writing this, we request you to please, please come to my brother's wedding..."
  },
  tahukoFrom: { gu: 'વિશ્વ, ક્રુણાલ, તન્વી, વેદાંશ, સુમિત્રા', hi: 'विश्व, क्रुणाल, तन्वी, वेदांश, सुमित्रा', en: 'Vishva, Krunal, Tanvi, Vedansh, Sumitra' },

  // Buttons
  addToCalendar: { gu: 'કેલેન્ડરમાં ઉમેરો', hi: 'कैलेंडर में जोड़ें', en: 'Add to Calendar' },
  downloadInvitation: { gu: 'આમંત્રણ ડાઉનલોડ કરો', hi: 'निमंत्रण डाउनलोड करें', en: 'Download Invitation' },

  // Our Story Section
  ourStoryTitle: { gu: 'અમારી કહાની', hi: 'हमारी कहानी', en: 'Our Story' },
  ourStoryText: {
    gu: 'બે હૃદયોની મુલાકાત, જે નિયતિ દ્વારા લખાયેલી હતી. સિધ્ધાર્થ અને અમીષાની પ્રેમકથા એ વિશ્વાસ, પ્રેમ અને એકબીજા પ્રત્યેની અટૂટ પ્રતિબદ્ધતાની કહાની છે.',
    hi: 'दो दिलों की मुलाकात, जो नियति द्वारा लिखी गई थी। सिद्धार्थ और अमीषा की प्रेम कहानी विश्वास, प्रेम और एक दूसरे के प्रति अटूट प्रतिबद्धता की कहानी है।',
    en: 'Two hearts that met, as destiny had written. The love story of Siddharth and Amisha is a tale of trust, love, and an unwavering commitment to each other.'
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language] || translation.en || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
