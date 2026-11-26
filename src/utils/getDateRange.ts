interface DateRange {
    startDate: string;
    endDate: string;
}

export type PeriodType =
    | "7days"
    | "14days"
    | "30days"
    | "currentMonth"
    | "previousMonth";

    export const getDateRange = (period: PeriodType): DateRange => {
        const today = new Date();

        let endDate = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        const start = new Date(today);
        switch (period) {
            case "7days":
            start.setDate(start.getDate() - 6);
        break;

            case "14days":
            start.setDate(start.getDate() - 13);
        break;

            case "30days":
            start.setDate(start.getDate() - 29);
        break;

            case "currentMonth":
            start.setDate(1);
        break;

           case "previousMonth": {
           start.setDate(1);
           start.setMonth(start.getMonth() - 1);

           const previousMonthEnd = new Date(
                today.getFullYear(),
                today.getMonth(),
                0
                 );

                 endDate = [
                    previousMonthEnd.getFullYear(),
                    String(previousMonthEnd.getMonth() + 1).padStart(2, "0"),
                    String(previousMonthEnd.getDate()).padStart(2, "0")
                 ].join("-");
                break;
           }
                }

const formattedStartDate = [
    start.getFullYear(),
    String(start.getMonth() + 1).padStart(2, "0"),
    String(start.getDate()).padStart(2, "0")
].join("-");

return  {
        startDate: formattedStartDate,
        endDate: endDate
    }
};