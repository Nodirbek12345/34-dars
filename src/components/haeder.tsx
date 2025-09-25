import { memo } from "react";
import { useTranslation } from "react-i18next";

const Haeder = () => {
  const { t, i18n } = useTranslation();

  return (
    <nav className="flex justify-between py-5 px-10 shadow-2xl">
      <div className="flex gap-5 ">
        <a href="#home">{t("home")}</a>
        <a href="#about">{t("about")}</a>
        <a href="#contact">{t("contact")}</a>
      </div>
      <div className="flex items-center gap-3">
        <label className="text-sm text-gray-400">{t("language")}:</label>
        <select
        value={i18n.language}
          onChange={(e) => i18n.changeLanguage(e.target.value)}
          className="bg-gray-800 text-sm text-gray-200 px-2 py-1 rounded"
        >
          <option value="en">English</option>
          <option value="ru">Русский</option>
          <option value="uz">O'zbekcha</option>
        </select>
      </div>
    </nav>
  );
};

export default memo(Haeder);
