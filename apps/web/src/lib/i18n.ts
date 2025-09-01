export const i18n = {
  he: {
    companyName: 'אליט מוטורס',
    searchPlaceholder: 'חפש רכבים, מותגים, סוג דלק...',
    categories: 'קטגוריות',
    allCars: 'כל הרכבים',
    electric: 'חשמלי',
    gasoline: 'בנזין',
    hybrid: 'היברידי',
    automatic: 'אוטומטי',
    manual: 'ידני',
    availableVehicles: 'רכבים זמינים',
    showingResults: 'מציג {filtered} מתוך {total} רכבים',
    noVehiclesFound: 'לא נמצאו רכבים',
    tryAdjustingSearch: 'נסה לשנות את קריטריוני החיפוש או טווח המחירים.',
    listings: 'רשימת {carName}',
    year: 'שנה',
    mileage: "קילומטראז'",
    transmission: 'תיבת הילוכים',
    fuel: 'דלק',
    price: 'מחיר',
    location: 'מיקום',
    miles: 'מיילים',
    availableModels: 'דגמים זמינים',
    description: 'תיאור',
    details: 'פרטים',
    browseModels: 'עיין בדגמים',
    browseCars: 'עיין ברכבים',
    selectCar: 'בחר רכב',
    selectCarToViewListings: 'בחר רכב כדי לראות את הרשימות',
    noListingsAvailable: 'אין רשימות זמינות',
    model: 'דגם',
    carNames: {
      'BMW 3 Series': 'ב.מ.וו סדרה 3',
      'Mercedes-Benz C-Class': 'מרצדס-בנץ סי-קלאס',
      'Audi A4': 'אאודי איי4',
      'Tesla Model 3': 'טסלה מודל 3',
      'Honda Accord': 'הונדה אקורד',
      'Toyota Camry': 'טויוטה קאמרי',
      'Porsche 911': 'פורשה 911',
      'Ford Mustang': 'פורד מוסטנג',
    },
    carDescriptions: {
      'Luxury sedan with premium features': 'רכב יוקרה עם תכונות פרימיום',
      'Well-maintained with extended warranty': 'מתוחזק היטב עם אחריות מורחבת',
      'Sport package with upgraded interior': 'חבילת ספורט עם פנים משודרג',
      'Elegant design with advanced tech': 'עיצוב אלגנטי עם טכנולוגיה מתקדמת',
      'AMG package with performance upgrades': 'חבילת AMG עם שדרוגי ביצועים',
      'Quattro all-wheel drive system': 'מערכת הנעה כפולה קוואטרו',
      'Premium Plus trim with navigation': 'גימור פרימיום פלוס עם ניווט',
      'Long Range with Autopilot': 'טווח ארוך עם טייס אוטומטי',
      'Performance edition with track mode': 'מהדורת ביצועים עם מצב מסלול',
      'Reliable sedan with great fuel economy': 'רכב אמין עם צריכת דלק מעולה',
      'Touring trim with leather seats': 'גימור טורינג עם מושבי עור',
      'Hybrid LE with excellent MPG': 'היברידי LE עם צריכת דלק מעולה',
      'XSE V6 with sport styling': 'XSE V6 עם עיצוב ספורטיבי',
      'Carrera S with premium package': 'קאררה S עם חבילת פרימיום',
      'GT3 with track-focused setup': 'GT3 עם הגדרות למסלול',
      'GT Premium with performance pack': 'GT פרימיום עם חבילת ביצועים',
      'Mach 1 with handling package': 'מאך 1 עם חבילת טיפול',
    },

    // Fuel Types
    fuelTypes: {
      Electric: 'חשמלי',
      Gasoline: 'בנזין',
      Hybrid: 'היברידי',
    },

    // Transmission Types
    transmissionTypes: {
      Automatic: 'אוטומטי',
      Manual: 'ידני',
    },
    locations: {
      'New York': 'ניו יורק',
      'Los Angeles': "לוס אנג'לס",
      Chicago: 'שיקגו',
      Miami: 'מיאמי',
      Seattle: 'סיאטל',
      Denver: 'דנוור',
      Austin: 'אוסטין',
      'San Francisco': 'סן פרנסיסקו',
      Portland: 'פורטלנד',
      Phoenix: 'פיניקס',
      Nashville: 'נאשוויל',
      Atlanta: 'אטלנטה',
      Dallas: 'דאלאס',
      'Beverly Hills': 'בוורלי הילס',
      'Newport Beach': "ניופורט ביץ'",
      Detroit: 'דטרויט',
      Charlotte: 'שארלוט',
    },
  },
};

export type Locale = keyof typeof i18n;

// Create specific types for string-only translation keys
type StringTranslationKeys = {
  [K in keyof typeof i18n.he]: (typeof i18n.he)[K] extends string ? K : never;
}[keyof typeof i18n.he];

export type TranslationKey = StringTranslationKeys;

export const t = (key: TranslationKey, locale: Locale = 'he', params?: Record<string, string | number>): string => {
  const translation = i18n[locale][key] as string;

  if (!translation) {
    console.warn(`Translation key "${key}" not found for locale "${locale}"`);
    return key;
  }

  if (params) {
    return Object.entries(params).reduce((str, [param, value]) => {
      return str.replace(new RegExp(`{${param}}`, 'g'), String(value));
    }, translation);
  }

  return translation;
};

export const tCarName = (englishName: string, locale: Locale = 'he'): string => {
  return i18n[locale].carNames[englishName as keyof typeof i18n.he.carNames] || englishName;
};

export const tCarDescription = (englishDescription: string, locale: Locale = 'he'): string => {
  return i18n[locale].carDescriptions[englishDescription as keyof typeof i18n.he.carDescriptions] || englishDescription;
};

export const tFuelType = (englishFuel: string, locale: Locale = 'he'): string => {
  return i18n[locale].fuelTypes[englishFuel as keyof typeof i18n.he.fuelTypes] || englishFuel;
};

export const tTransmissionType = (englishTransmission: string, locale: Locale = 'he'): string => {
  return (
    i18n[locale].transmissionTypes[englishTransmission as keyof typeof i18n.he.transmissionTypes] || englishTransmission
  );
};

export const tLocation = (englishLocation: string, locale: Locale = 'he'): string => {
  return i18n[locale].locations[englishLocation as keyof typeof i18n.he.locations] || englishLocation;
};
