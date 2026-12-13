import "./ApplicationFilter.css"
import type { ApplicationFilterValue } from "../types/application";
import { useTranslation } from "react-i18next";

interface ApplicationFilterProps {
    value: ApplicationFilterValue;
    onChange: (value: ApplicationFilterValue) => void;
}

interface FilterOption {
    value: ApplicationFilterValue;
    label: string
}

export const ApplicationFilter = ({ value, onChange}: ApplicationFilterProps) => {

   const { t } = useTranslation();

   const filterOptions: FilterOption[] = [
    { value: 'all', label: t("filters.all") },
    { value: 'pending', label: t("filters.pending") },
    { value: 'invitation', label: t("filters.invitation") },
    { value: 'rejected', label: t("filters.rejected") },
    { value: 'noResponse', label: t("filters.noResponse") }
   ];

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