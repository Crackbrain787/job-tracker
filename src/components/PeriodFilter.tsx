import type { PeriodType } from "../utils/getDateRange";
import "./PeriodFilter.css";
import { getLocalDate } from "../utils/getLocalDate";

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

    const maxDate = getLocalDate();

    const isInvalidRange = startDate && endDate && startDate > endDate;

    return (
        <div className="period-filter">
            <div>
                <button className={selectedPeriod === "7days" ? "active" : ""} type="button" onClick={() => onPeriodChange("7days") }>
                    7 дней
                </button>
                <button className={selectedPeriod === "14days" ? "active" : ""} type="button" onClick={() => onPeriodChange("14days")}>
                    14 дней
                </button>
                <button className={selectedPeriod === "30days" ? "active" : ""} type="button" onClick={() => onPeriodChange("30days")}>
                    30 дней
                </button>
                <button className={selectedPeriod === "currentMonth" ? "active" : ""} type="button" onClick={() => onPeriodChange("currentMonth")}>
                    Текущий месяц
                </button>
                <button className={selectedPeriod === "previousMonth" ? "active" : ""} type="button" onClick={() => onPeriodChange("previousMonth")}>
                    Предыдущий месяц
                </button>
            </div>
                <button type="button" onClick={onReset}>
                    Сбросить период
                </button>
           <label>
            Начало периода
            <input
            max={maxDate} 
            type="date"
            value={startDate}
            onChange={(event) => onStartDateChange(event.target.value)} />
           </label>
           <label>
            Конец периода
            <input
            max={maxDate} 
            type="date"
            value={endDate}
            onChange={(event) => onEndDateChange(event.target.value)} />
           </label>
           {isInvalidRange && (
              <p>Дата начала не может быть позже даты окончания</p>
            )}
        </div>
    )
}