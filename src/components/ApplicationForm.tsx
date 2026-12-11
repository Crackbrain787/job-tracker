import { useState } from "react";
import { MIN_YEAR } from "../constants/dateConstants";
import { getLocalDate } from "../utils/getLocalDate";
import { isValidDate } from "../utils/isValidDate";

interface ApplicationFormProps {
    onAdd: (company: string, vacancy: string, appliedAt: string) => void;
}

export const ApplicationForm = ({onAdd}: ApplicationFormProps) => {
     
    const [company, setCompany] = useState('');
    const [vacancy, setVacancy] = useState('')
    const [appliedAt, setAppliedAt] = useState('')
    const [error, setError] = useState('');



    return (
        <div className="application-form">
            <h2
            className="application-form__title"
            >Форма добавления отклика</h2>
            <input
            className="app-input" 
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            placeholder="Название компании" />
            <input
            className="app-input" 
            value={vacancy}
            onChange={(event) => setVacancy(event.target.value)}
            placeholder="Название вакансии" />
            <input
            className="app-input" 
            type="date"
            value={appliedAt} 
            onChange={(event) => {setAppliedAt(event.target.value); setError('')}}/>
            {error && <p>{error}</p>}
            <button className="app-button app-button--primary" disabled={!company.trim() || !vacancy.trim() || !appliedAt}
            onClick={() => {
                if (!isValidDate(appliedAt)) {
            setError('Введи корректную дату')
            return;} 
            const applicationYear = Number(appliedAt.split('-')[0]);

if (applicationYear < MIN_YEAR) {
    setError('Год не может быть раньше 2000');
    return;
}
const today = getLocalDate();
if (appliedAt > today) {
    setError('Дата отклика не может быть в будущем');
    return;
}
setError('');
            onAdd(company, vacancy, appliedAt); setCompany(''); setVacancy(''); setAppliedAt('');}
                }>
                Добавить отклик
            </button>
        </div>
    )
}