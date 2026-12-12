import "./ApplicationFilter.css"
import type { ApplicationFilterValue } from "../types/application";

interface ApplicationFilterProps {
    value: ApplicationFilterValue;
    onChange: (value: ApplicationFilterValue) => void;
}

interface FilterOption {
    value: ApplicationFilterValue;
    label: string
}

const filterOptions: FilterOption[] = [
    { value: 'all', label: 'Все' },
    { value: 'pending', label: 'Отклики' },
    { value: 'invitation', label: 'Приглашения' },
    { value: 'rejected', label: 'Отказы' },
    {value: 'noResponse', label: 'Нет ответа'}
];


export const ApplicationFilter = ({ value, onChange}: ApplicationFilterProps) => {
    return (
        <div>
            {filterOptions.map(option => {
    return (
        <button
            key={option.value}
            type="button"
            className={
                value === option.value
                    ? 'filter-button active'
                    : 'filter-button'
            }
            onClick={() => onChange(option.value)}
        >
            {option.label}
        </button>
    );
})}
        </div>
    )
}