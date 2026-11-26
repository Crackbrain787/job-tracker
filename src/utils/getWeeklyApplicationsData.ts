import type { Application } from "../types/application";

interface WeeklyApplicationsData {
    week: string;
    count: number;
}

export const getWeeklyApplicationsData = (applications: Application[]): WeeklyApplicationsData[] => {
    const weeklyCounts = new Map<string, number>();
    applications.forEach((application) => {
        const date = new Date(application.appliedAt);
        const diff = (date.getUTCDay() + 6) % 7;
        const weekStart = new Date(date);
        weekStart.setUTCDate(weekStart.getUTCDate() - diff);
        const weekKey = weekStart.toISOString().slice(0, 10);
        const count = weeklyCounts.get(weekKey) || 0;
        weeklyCounts.set(weekKey, count + 1);
});
const sortedWeeks = Array.from(weeklyCounts.keys()).sort();
for (let i = 1; i < sortedWeeks.length; i++) {
    const previousWeek = new Date(`${sortedWeeks[i - 1]}T00:00:00Z`);
    const currentWeek = new Date(`${sortedWeeks[i]}T00:00:00Z`);

    const nextWeek = new Date(previousWeek);
    nextWeek.setUTCDate(nextWeek.getUTCDate() + 7);

    while (nextWeek < currentWeek) {
    const weekKey = nextWeek.toISOString().slice(0, 10);
    weeklyCounts.set(weekKey, 0);
    nextWeek.setUTCDate(nextWeek.getUTCDate() + 7);
}
}
return Array.from(weeklyCounts, ([week, count]) => ({
    week,
    count
})).sort((a, b) => a.week.localeCompare(b.week));
};