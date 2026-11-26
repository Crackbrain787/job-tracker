import type { Application } from "../types/application";
import {
    getApplicationCount,
    getPendingApplicationCount
} from "../utils/applicationStats";
import { StatCard } from "./StatCard";
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Label,
    Legend,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid
} from "recharts";
import { getWeeklyApplicationsData } from "../utils/getWeeklyApplicationsData";
import { useState } from "react";
import { filterApplicationsByDate } from "../utils/filterApplicationsByDate";
import { PeriodFilter } from "./PeriodFilter";
import type { PeriodType } from "../utils/getDateRange";
import { getDateRange } from "../utils/getDateRange";

interface ApplicationStatsProps {
    applications: Application[];
}

export const ApplicationStats = ({
    applications
}: ApplicationStatsProps) => {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [selectedPeriod, setSelectedPeriod] = useState<PeriodType | null>(null);
    const isValidPeriod = startDate && endDate && startDate <= endDate;

    const periodApplications =
    isValidPeriod
        ? filterApplicationsByDate(applications, startDate, endDate)
        : [];

    const invitationCount = getApplicationCount(applications, "invitation");
    const rejectedCount = getApplicationCount(applications, "rejected");

    const invitationRate = applications.length === 0 ? 0 : (invitationCount / applications.length) * 100;
    const rejectedRate = applications.length === 0 ? 0 : (rejectedCount / applications.length) * 100;
    
    const formattedInvitationRate = `${invitationRate.toFixed(1)}%`;
    const formattedRejectedRate = `${rejectedRate.toFixed(1)}%`;

    const decidedCount = invitationCount + rejectedCount;
    const invitationConversion = decidedCount === 0 ? 0 : (invitationCount / decidedCount) * 100;
    const formattedInvitationConversion = `${invitationConversion.toFixed(1)}%`;

    const chartData = [
        {name: "Ожидают ответа", value: getApplicationCount(applications, "pending") - getPendingApplicationCount(applications, 3)},
        {name: "Нет ответа", value: getPendingApplicationCount(applications, 3)},
        {name: "Приглашения", value: getApplicationCount(applications, "invitation")},
        {name: "Отказы", value: getApplicationCount(applications, "rejected")}
    ];
    const weeklyData = getWeeklyApplicationsData(applications);
    const periodWeeklyData = getWeeklyApplicationsData(periodApplications);

    const COLORS = [
    "#3B82F6",
    "#F59E0B",
    "#22C55E",
    "#EF4444"
];
     
    const periodInvitationCount = getApplicationCount(periodApplications, "invitation");
    const periodRejectedCount = getApplicationCount(periodApplications, "rejected");
    const periodDecidedCount = periodInvitationCount + periodRejectedCount;
    const periodInvitationConversion = periodDecidedCount === 0
        ? 0
        : (periodInvitationCount / periodDecidedCount) * 100;

    const formattedPeriodInvitationConversion = `${periodInvitationConversion.toFixed(1)}%`;

    const handlePeriodChange = (period: PeriodType) => {
    const range = getDateRange(period);

    setStartDate(range.startDate);
    setEndDate(range.endDate);
    setSelectedPeriod(period);
    };
    const handleResetPeriod = () => {
    setStartDate("");
    setEndDate("");
    setSelectedPeriod(null);
    };

    return (
        <div className="application-stats">
            <h2>Статистика</h2>

            <PeriodFilter 
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={(date) => {
                setStartDate(date);
                setSelectedPeriod(null)
            }}
            onEndDateChange={(date) => {
                setEndDate(date);
                setSelectedPeriod(null)
            }}
            selectedPeriod={selectedPeriod}
            onPeriodChange={handlePeriodChange}
            onReset={handleResetPeriod}
            />
            {isValidPeriod && (
                <section>
                    <h3>Аналитика за период</h3>
                    <StatCard
                    label="Откликов за период"
                    value={periodApplications.length}
                    />
                    <StatCard
                    label="Приглашений за период"
                    value={getApplicationCount(periodApplications, "invitation")}
                    />
                    <StatCard
                    label="Отказов за период"
                    value={getApplicationCount(periodApplications, "rejected")}
                    />
            <ResponsiveContainer width="100%" height={300}>
               <LineChart data={periodWeeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" 
                tickFormatter={(value) => 
                    new Date(`${value}T00:00:00`).toLocaleDateString("ru-RU", {
                      day: "numeric",
                      month: "short"
                   }) 
                }
                />
                <YAxis allowDecimals={false}/>
                <Line
                   type="monotone"
                   dataKey="count"
                   stroke="#3B82F6"
                   name="Количество откликов"
                   dot={true}
                   strokeWidth={3}
                />
                <Tooltip />
               </LineChart>
            </ResponsiveContainer>
                </section>
            )}

            <div className="stats-list">
                <StatCard
                    label="Всего заявок"
                    value={applications.length}
                />

                <StatCard
                    label="Ожидают ответа"
                    value={
                        getApplicationCount(applications, "pending") -
                        getPendingApplicationCount(applications, 3)
                    }
                />

                <StatCard
                    label="Приглашений"
                    value={invitationCount}
                    percentage={formattedInvitationRate}
                />

                <StatCard
                    label="Нет ответа"
                    value={getPendingApplicationCount(applications, 3)}
                />

                <StatCard
                    label="Отказов"
                    value={rejectedCount}
                    percentage={formattedRejectedRate}
                />
                <StatCard
                    label="Конверсия в приглашения"
                    displayValue={formattedInvitationConversion}
                />
                <StatCard
                    label="Конверсия в приглашения за период"
                    displayValue={formattedPeriodInvitationConversion}
                />
            </div>
            {applications.length === 0 ? (
                <p>Пока нет данных</p>
                    ) : (
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Tooltip formatter={(value) => {
                        const percentage = applications.length === 0
                         ? 0
                         : (Number(value) / applications.length) * 100;

                        return `${value} (${percentage.toFixed(1)}%)`;
                    }}/>
                    <Legend />
                   <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={65} outerRadius={105}>
                     {COLORS.map((color, index) => (
                      <Cell key={index} fill={color} />
                    ))}
                    <Label position="center"
                    content={({viewBox}) => {

                        if (!viewBox) {
                          return null;
                        }

                        if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox)) {
                         return null;
                        }

                        const { cx, cy } = viewBox;

                        return(
                               <g>
                            <text x={cx} y={cy}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize={24}
                            fontWeight="bold">
                            {applications.length}
                            </text>
                            <text x={cx}
                             y={cy + 22}
                             textAnchor="middle"
                             dominantBaseline="middle"
                             fontSize={12}
                             fill="#6B7280">Всего откликов</text>
                              </g>
                              )
                    }}/>
                   </Pie>
                </PieChart>
            </ResponsiveContainer> 
            )}

            <ResponsiveContainer width="100%" height={300}>
               <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" 
                tickFormatter={(value) => 
                    new Date(`${value}T00:00:00`).toLocaleDateString("ru-RU", {
                      day: "numeric",
                      month: "short"
                   }) 
                }
                />
                <YAxis allowDecimals={false}/>
                <Line
                   type="monotone"
                   dataKey="count"
                   stroke="#3B82F6"
                   name="Количество откликов"
                   dot={true}
                   strokeWidth={3}
                />
                <Tooltip />
               </LineChart>
            </ResponsiveContainer>
        </div>
    );
};