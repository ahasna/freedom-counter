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
        {t.footer} <strong>{t.page}</strong>
      </p>
      <div id="footer-date" className="text-sm mt-2">
        {footerDate}
      </div>
      <div className="mt-3">
        <a
          href="https://www.facebook.com/QatanaMediaOffice"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center"
        >
          <img
            className="w-6 h-6 sm:w-8 sm:h-8"
            src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
            alt="Facebook"
          />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
