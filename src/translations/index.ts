// src/translations/index.ts

// We define the shape of each language's translations
export interface LanguageDefinition {
  description: string;
  question: string;
  showVideo: string;
  footer: string;
  page: string;
  months: string[];
  units: {
    [unit: string]: string[];
  };
}

export const translations: Record<string, LanguageDefinition> = {
  ar: {
    description: "سوريا حرة منذ",
    question: "هل تتذكر متى بدأ هذا العداد؟",
    showVideo: "عرض الفيديو",
    footer: "أُنشئت هذه الصفحة بحب وحرية بواسطة",
    page: "صفحة قطنا الآن",
    months: [
      "كانون الثاني",
      "شباط",
      "آذار",
      "نيسان",
      "أيار",
      "حزيران",
      "تموز",
      "آب",
      "أيلول",
      "تشرين الأول",
      "تشرين الثاني",
      "كانون الأول",
    ],
    units: {
      year: ["سنة", "سنتان", "سنوات", "سنة"],
      day: ["يوم", "يومان", "أيام", "يوماً"],
      hour: ["ساعة", "ساعتان", "ساعات", "ساعة"],
      minute: ["دقيقة", "دقيقتان", "دقائق", "دقيقة"],
      second: ["ثانية", "ثانيتان", "ثواني", "ثانية"],
    },
  },
  en: {
    description: "Syria has been free for",
    question: "Do you remember when this counter started?",
    showVideo: "Show Video",
    footer: "This page was created with love and freedom by",
    page: "Qatana Now Page",
    months: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    units: {
      year: ["year", "years"],
      day: ["day", "days"],
      hour: ["hour", "hours"],
      minute: ["minute", "minutes"],
      second: ["second", "seconds"],
    },
  },
  de: {
    description: "Syrien ist frei seit",
    question: "Erinnern Sie sich, wann dieser Zähler begann?",
    showVideo: "Video ansehen",
    footer: "Diese Seite wurde mit Liebe und Freiheit erstellt von",
    page: "Qatana Now Seite",
    months: [
      "Januar",
      "Februar",
      "März",
      "April",
      "Mai",
      "Juni",
      "Juli",
      "August",
      "September",
      "Oktober",
      "November",
      "Dezember",
    ],
    units: {
      year: ["Jahr", "Jahre"],
      day: ["Tag", "Tage"],
      hour: ["Stunde", "Stunden"],
      minute: ["Minute", "Minuten"],
      second: ["Sekunde", "Sekunden"],
    },
  },
};
