// src/components/Footer.tsx
import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const Footer = () => {
  const [footerDate, setFooterDate] = useState("");
  const { currentLanguage, t } = useLanguage();

  useEffect(() => {
    updateFooterDate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLanguage]);

  function convertToHindiNumerals(num: number): string {
    return num
      .toString()
      .replace(/[0-9]/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[parseInt(digit)]);
  }

  const updateFooterDate = () => {
    const now = new Date();
    const day =
      currentLanguage === "ar"
        ? convertToHindiNumerals(now.getDate())
        : now.getDate().toString();
    const month = t.months[now.getMonth()];
    const year =
      currentLanguage === "ar"
        ? convertToHindiNumerals(now.getFullYear())
        : now.getFullYear().toString();

    setFooterDate(`${day} ${month} ${year}`);
  };

  return (
    <footer className="w-full bg-black/70 text-white text-center p-4 shadow-inner">
      <p className="text-sm sm:text-base">
        {t.footer}{" "}
        <a
          href="https://assem.sh"
          target="_blank"
          rel="noreferrer"
          className="font-bold text-white hover:text-blue-400 underline transition-colors duration-200"
        >
          {t.page}
        </a>
      </p>
      <div id="footer-date" className="text-sm mt-2">
        {footerDate}
      </div>
    </footer>
  );
};

export default Footer;
