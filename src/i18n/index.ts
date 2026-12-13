import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import ru from "./locales/ru";
import en from "./locales/en";
import be from "./locales/be";
import kk from "./locales/kk";
import zh from "./locales/zh";
import et from "./locales/et";

const resources = {
    ru: { translation: ru },
    en: { translation: en },
    be: { translation: be },
    kk: { translation: kk },
    zh: { translation: zh },
    et: { translation: et },
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: "ru",
        detection: {
            order: ["localStorage", "navigator"],
            caches: ["localStorage"],
        },
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;