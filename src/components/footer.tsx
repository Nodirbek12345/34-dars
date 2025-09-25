import { memo } from "react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="max-w-7xl mx-auto px-10 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-semibold">{t("company")}</h3>
        </div>
        <div>
          <h4 className="font-semibold mb-3">{t("about")}</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <a href="#" className="hover:underline">
                {t("home")}
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                {t("about")}
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                {t("contact")}
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-start sm:items-end">
          <div className="mb-4">
            <span className="block font-semibold">{t("follow")}</span>
            <div className="flex gap-3 mt-2">
              <a href="#" aria-label="twitter" className="hover:opacity-80">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="text-gray-300"
                >
                  <path d="M22 5.92c-.63.28-1.3.47-2.01.56.72-.43 1.27-1.1 1.53-1.9-.67.4-1.4.68-2.18.84C18.6 4.7 17.4 4 16.01 4c-2.1 0-3.81 1.7-3.81 3.8 0 .3.03.6.1.88C9.7 8.5 6.5 6.9 4.5 4.1c-.33.57-.52 1.22-.52 1.92 0 1.33.68 2.5 1.7 3.19-.62-.02-1.2-.19-1.7-.48v.05c0 1.83 1.3 3.36 3.02 3.71-.31.08-.64.12-.98.12-.24 0-.47-.02-.7-.06.47 1.45 1.82 2.5 3.43 2.53-1.26.99-2.85 1.58-4.58 1.58-.3 0-.6-.02-.9-.05 1.64 1.05 3.58 1.66 5.66 1.66 6.79 0 10.51-5.62 10.51-10.5v-.48c.72-.53 1.34-1.2 1.83-1.96-.66.3-1.38.5-2.12.59z" />
                </svg>
              </a>
              <a href="#" aria-label="facebook" className="hover:opacity-80">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="text-gray-300"
                >
                  <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 4.98 3.66 9.11 8.44 9.93v-7.03H7.9v-2.9h2.53V9.84c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.46h-1.25c-1.23 0-1.62.77-1.62 1.56v1.88h2.76l-.44 2.9h-2.32v7.03C18.34 21.18 22 17.05 22 12.07z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 text-sm text-gray-500 flex flex-col sm:flex-row justify-between">
          <span>
            © {new Date().getFullYear()} {t("company")}
          </span>
        </div>
      </div>
    </footer>
  );
};

export default memo(Footer);
