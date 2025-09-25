import { memo } from "react";
import { useTranslation } from "react-i18next";
const Hero = () => {
  const { t } = useTranslation();
  return (
    <section id="home" className="h-[1000px]">
      <h2>{t("home")}</h2>
    </section>
  );
};

export default memo(Hero);
