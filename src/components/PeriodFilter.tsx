import type { PeriodType } from "../utils/getDateRange";
import "./PeriodFilter.css";
import { getLocalDate } from "../utils/getLocalDate";
import { useTranslation } from "react-i18next";

interface PeriodFilterProps {
    startDate: string;
    endDate: string;
    onStartDateChange: (date: string) => void;
    onEndDateChange: (date: string) => void;
    onPeriodChange: (period: PeriodType) => void;
    selectedPeriod: PeriodType | null;
    onReset: () => void;
}

export const PeriodFilter = ({startDate, endDate,  onStartDateChange, onEndDateChange, onPeriodChange, selectedPeriod, onReset}: PeriodFilterProps) => {

    const { t } = useTranslation();

    const maxDate = getLocalDate();

    const isInvalidRange = startDate && endDate && startDate > endDate;

    return (
        <div className="period-filter">
            <div className="period-filter__presets">
                <button className={`app-button app-button--secondary ${selectedPeriod === "7days" ? "active" : ""}`} 
                type="button" 
                onClick={() => onPeriodChange("7days") }>
                    {t("periodFilter.last7Days")}
                </button>
                <button className={`app-button app-button--secondary ${selectedPeriod === "14days" ? "active" : ""}`}
                type="button" 
                onClick={() => onPeriodChange("14days")}>
                    {t("periodFilter.last14Days")}
                </button>
                <button className={`app-button app-button--secondary ${selectedPeriod === "30days" ? "active" : ""}`} 
                type="button" 
                onClick={() => onPeriodChange("30days")}>
                    {t("periodFilter.last30Days")}
                </button>
                <button className={`app-button app-button--secondary ${selectedPeriod === "currentMonth" ? "active" : ""}`} 
                type="button" 
                onClick={() => onPeriodChange("currentMonth")}>
                    {t("periodFilter.currentMonth")}
                </button>
                <button className={`app-button app-button--secondary ${selectedPeriod === "previousMonth" ? "active" : ""}`}
                type="button" 
                onClick={() => onPeriodChange("previousMonth")}>
                    {t("periodFilter.previousMonth")}
                </button>
            </div>
                <button 
                className="app-button app-button--secondary"
                type="button" 
                onClick={onReset}>
                    {t("periodFilter.reset")}
                </button>
           <label>
            {t("periodFilter.startDate")}
            <input
            className="period-filter__date-input"
            max={maxDate} 
            type="date"
            value={startDate}
            onChange={(event) => onStartDateChange(event.target.value)} />
           </label>
           <label>
            {t("periodFilter.endDate")}
            <input
            className="period-filter__date-input"
            max={maxDate} 
            type="date"
            value={endDate}
            onChange={(event) => onEndDateChange(event.target.value)} />
           </label>
           {isInvalidRange && (
              <p>{t("periodFilter.invalidRange")}</p>
            )}
        </div>
    )
}