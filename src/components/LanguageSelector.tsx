// src/components/LanguageSelector.tsx
import { useLanguage } from "../context/LanguageContext";

const LanguageSelector = () => {
  const { setCurrentLanguage } = useLanguage();

  return (
    <div className="flex items-center justify-center gap-4 mt-4">
      <button
        onClick={() => setCurrentLanguage("ar")}
        className="px-4 py-2 bg-black/70 hover:bg-black/90 text-white rounded-md"
      >
        عربي
      </button>
      <button
        onClick={() => setCurrentLanguage("en")}
        className="px-4 py-2 bg-black/70 hover:bg-black/90 text-white rounded-md"
      >
        English
      </button>
      <button
        onClick={() => setCurrentLanguage("de")}
        className="px-4 py-2 bg-black/70 hover:bg-black/90 text-white rounded-md"
      >
        Deutsch
      </button>
    </div>
  );
};

export default LanguageSelector;
