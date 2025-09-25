import { memo } from "react";
import { useTranslation } from "react-i18next";
const AboutUs = () => {
  const { t } = useTranslation();
  return (
    <section id="about" className="h-[1000px]">
      <h2>{t("about")}</h2>
    </section>
  );
};

export default memo(AboutUs);
