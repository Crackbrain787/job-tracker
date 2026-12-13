import "./LanguagePage.css";
import "flag-icons/css/flag-icons.min.css";
import { useTranslation } from "react-i18next";

const languages = [
    { code: "ru", name: "Русский", flagCode: "ru" },
    { code: "en", name: "English", flagCode: "gb" },
    { code: "be", name: "Беларуская", flagCode: "by" },
    { code: "kk", name: "Қазақша", flagCode: "kz" },
    { code: "zh", name: "简体中文", flagCode: "cn" },
    { code: "et", name: "Eesti", flagCode: "ee" },
];

function LanguagePage() {

    const { i18n, t } = useTranslation();

    const currentLanguage = i18n.language;


    return (
        <section className="language-page">
            <div className="language-page__header">
                <h1 className="language-page__title">
                    {t("languagePage.title")}
                </h1>

                <p className="language-page__description">
                    {t("languagePage.description")}
                </p>
            </div>

            <div className="language-page__list">
                {languages.map((language) => (
                    <button
                    key={language.code}
                    type="button"
                    className={
                        currentLanguage === language.code
                        ? "language-page__item language-page__item--active"
                        : "language-page__item"
                    }                    
                    onClick={() => i18n.changeLanguage(language.code)}
                    >
                        <span className="language-page__flag" aria-hidden="true">
                            <span className={`fi fi-${language.flagCode}`} />
                        </span>
                        <span className="language-page__name">
                            {language.name}
                        </span>
                        {currentLanguage === language.code && (
                            <span className="language-page__check">✓</span>
                        )}
                    </button>
                ))}
            </div>
        </section>
    );
}

export default LanguagePage;