import i18n from "i18next";
import { initReactI18next } from "react-i18next";


const resources = {
    en: {
        translation: require("./locales/en/translation.json"),
    },
    es: {
        translation: require("./locales/es/translation.json"),
    },
};

i18n.use(initReactI18next).init({
    resources,
    lng: sessionStorage.getItem("i18nextLng") || "en", // Dynamically set language
    fallbackLng: "en", // Fallback to English if language is not available
    interpolation: {
        escapeValue: false,
    },
});

export default i18n;

