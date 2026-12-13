import { useState } from "react";
import { MIN_YEAR } from "../constants/dateConstants";
import { getLocalDate } from "../utils/getLocalDate";
import { isValidDate } from "../utils/isValidDate";
import { useTranslation } from "react-i18next";

interface ApplicationFormProps {
    onAdd: (company: string, vacancy: string, appliedAt: string) => void;
}

export const ApplicationForm = ({onAdd}: ApplicationFormProps) => {

    const { t } = useTranslation();
     
    const [company, setCompany] = useState('');
    const [vacancy, setVacancy] = useState('')
    const [appliedAt, setAppliedAt] = useState('')
    const [error, setError] = useState('');



    return (
        <div className="application-form">
            <h2
            className="application-form__title"
            >{t("applicationForm.title")}
            </h2>
            <input
            className="app-input" 
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            placeholder={t("applicationForm.companyPlaceholder")} />
            <input
            className="app-input" 
            value={vacancy}
            onChange={(event) => setVacancy(event.target.value)}
            placeholder={t("applicationForm.vacancyPlaceholder")} />
            <input
            className="app-input" 
            type="date"
            value={appliedAt} 
            onChange={(event) => {setAppliedAt(event.target.value); setError('')}}/>
            {error && <p>{error}</p>}
            <button className="app-button app-button--primary" disabled={!company.trim() || !vacancy.trim() || !appliedAt}
            onClick={() => {
                if (!isValidDate(appliedAt)) {
            setError(t("validation.invalidDate"))
            return;} 
            const applicationYear = Number(appliedAt.split('-')[0]);

if (applicationYear < MIN_YEAR) {
    setError(t("validation.yearTooOld"));
    return;
}
const today = getLocalDate();
if (appliedAt > today) {
    setError(t("validation.applicationDateFuture"));
    return;
}
setError('');
            onAdd(company, vacancy, appliedAt); setCompany(''); setVacancy(''); setAppliedAt('');}
                }>
                {t("applicationForm.addApplication")}
            </button>
        </div>
    )
}