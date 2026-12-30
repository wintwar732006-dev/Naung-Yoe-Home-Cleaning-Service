import i18n from "i18next"; 
import { initReactI18next } from "react-i18next";
import English from './locales/english.json'; 
import Burmese from './locales/burmese.json'; 

const savedLanguage = localStorage.getItem("lang");
const initialLanguage = ["Myanmar", "my"].includes(savedLanguage) ? "my" : "en";

i18n.use(initReactI18next).init({
    resources: {
        en: { translation: English }, 
        my: { translation: Burmese }, 
    }, 
    lng: initialLanguage,
    fallbackLng: "en",
    interpolation: { escapeValue: false},
})

export default i18n; 