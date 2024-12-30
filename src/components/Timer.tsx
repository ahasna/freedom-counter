// src/components/Timer.tsx
import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

function convertToHindiNumerals(num: string): string {
  return num.replace(/[0-9]/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[parseInt(digit)]);
}

function getArabicPluralForm(count: number, forms: string[]): string {
  if (count === 1) return forms[0];
  if (count === 2) return forms[1];
  if (count >= 3 && count <= 10) return forms[2];
  return forms[3];
}

const Timer = () => {
  const { currentLanguage, t } = useLanguage();
  const [timeString, setTimeString] = useState("0 Seconds");

  const startDateUTC = new Date(Date.UTC(2024, 11, 8, 3, 18, 0));

  const updateTime = () => {
    const now = new Date();
    const nowUTC = new Date(
      Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate(),
        now.getUTCHours(),
        now.getUTCMinutes(),
        now.getUTCSeconds()
      )
    );
    const elapsed = nowUTC.getTime() - startDateUTC.getTime();

    const years = Math.floor(elapsed / (1000 * 60 * 60 * 24 * 365));
    const days = Math.floor(
      (elapsed % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24)
    );
    const hours = Math.floor(
      (elapsed % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((elapsed % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((elapsed % (1000 * 60)) / 1000);

    let output = "";

    if (currentLanguage === "ar") {
      const [y1, y2, y3, y4] = t.units.year;
      const [d1, d2, d3, d4] = t.units.day;
      const [h1, h2, h3, h4] = t.units.hour;
      const [m1, m2, m3, m4] = t.units.minute;
      const [s1, s2, s3, s4] = t.units.second;

      const toArabic = (n: number) => convertToHindiNumerals(n.toString());

      if (years > 0) {
        output += `${toArabic(years)} ${getArabicPluralForm(years, [
          y1,
          y2,
          y3,
          y4,
        ])}, `;
      }
      if (days > 0) {
        output += `${toArabic(days)} ${getArabicPluralForm(days, [
          d1,
          d2,
          d3,
          d4,
        ])}, `;
      }
      if (hours > 0) {
        output += `${toArabic(hours)} ${getArabicPluralForm(hours, [
          h1,
          h2,
          h3,
          h4,
        ])}, `;
      }
      if (minutes > 0) {
        output += `${toArabic(minutes)} ${getArabicPluralForm(minutes, [
          m1,
          m2,
          m3,
          m4,
        ])}, `;
      }
      output += `${toArabic(seconds)} ${getArabicPluralForm(seconds, [
        s1,
        s2,
        s3,
        s4,
      ])}`;
    } else {
      const [yearS, yearP] = t.units.year;
      const [dayS, dayP] = t.units.day;
      const [hourS, hourP] = t.units.hour;
      const [minS, minP] = t.units.minute;
      const [secS, secP] = t.units.second;

      if (years > 0) {
        output += `${years} ${years === 1 ? yearS : yearP}, `;
      }
      if (days > 0) {
        output += `${days} ${days === 1 ? dayS : dayP}, `;
      }
      if (hours > 0) {
        output += `${hours} ${hours === 1 ? hourS : hourP}, `;
      }
      if (minutes > 0) {
        output += `${minutes} ${minutes === 1 ? minS : minP}, `;
      }
      output += `${seconds} ${seconds === 1 ? secS : secP}`;
    }

    setTimeString(output);
  };

  useEffect(() => {
    const interval = setInterval(updateTime, 1000);
    updateTime();
    return () => clearInterval(interval);
  }, [currentLanguage]);

  return (
    <div className="w-full max-w-screen-2xl mx-auto bg-black/50 rounded-lg p-8 text-center">
      <h2 className="text-2xl sm:text-4xl mb-4 font-semibold">
        {t.description}
      </h2>
      <h1 className="text-5xl sm:text-7xl font-extrabold">{timeString}</h1>
    </div>
  );
};

export default Timer;
