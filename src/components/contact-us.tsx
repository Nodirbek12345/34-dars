import { memo } from "react";
import { useTranslation } from "react-i18next";

const ContactUs = () => {
  const { t } = useTranslation();
  return (
    <section id="contact" className="h-[500px]">
      <h2>{t("contact")}</h2>
    </section>
  );
};

export default memo(ContactUs);
