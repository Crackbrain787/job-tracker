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
import type { ApplicationEvent} from "../types/applicationEvent";
import { filterEventsByDate, getInterviewStats } from "../utils/applicationEventStats";
import "./ApplicationStats.css";

import { useTranslation } from "react-i18next";

interface ApplicationStatsProps {
    applications: Application[];
    events: ApplicationEvent[];
}

export const ApplicationStats = ({
    applications, events
}: ApplicationStatsProps) => {

    const { t, i18n } = useTranslation();

    const localeMap: Record<string, string> = {
    ru: "ru-RU",
    en: "en-GB",
    be: "be-BY",
    kk: "kk-KZ",
    zh: "zh-CN",
    et: "et-EE"
    };

    const currentLocale = localeMap[i18n.resolvedLanguage ?? "ru"] ?? "ru-RU";

    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [selectedPeriod, setSelectedPeriod] = useState<PeriodType | null>(null);

    const isValidPeriod = Boolean(startDate && endDate && startDate <= endDate);

    const periodApplications =
    isValidPeriod
        ? filterApplicationsByDate(applications, startDate, endDate)
        : [];

    const periodEvents = isValidPeriod
        ? filterEventsByDate(events, startDate, endDate)
        : [];

    const interviewStats = {
        hr: getInterviewStats(
            periodEvents,
            events,
            "hr_interview_invited",
            "hr_interview_completed"
        ),
        technical: getInterviewStats(
            periodEvents,
            events,
            "technical_interview_invited",
            "technical_interview_completed"
        ),
        final: getInterviewStats(
            periodEvents,
            events,
            "final_interview_invited",
            "final_interview_completed"
        )
    };
    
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
        {name: t("statistics.waitingForResponse"), value: getApplicationCount(applications, "pending") - getPendingApplicationCount(applications, 3)},
        {name: t("statistics.noResponse"), value: getPendingApplicationCount(applications, 3)},
        {name: t("statistics.invitations"), value: getApplicationCount(applications, "invitation")},
        {name: t("	statistics.rejections"), value: getApplicationCount(applications, "rejected")}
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
            <h2>{t("statistics.title")}</h2>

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
                <section className="application-stats__period">
                    <h3>{t("statistics.periodAnalytics")}</h3>
                    <div className="application-stats__period-cards">
                    <StatCard
                    label={t("statistics.applicationsForPeriod")}
                    value={periodApplications.length}
                    />
                    <StatCard
                    label={t("statistics.invitationsForPeriod")}
                    value={getApplicationCount(periodApplications, "invitation")}
                    />
                    <StatCard
                    label={t("statistics.rejectionsForPeriod")}
                    value={getApplicationCount(periodApplications, "rejected")}
                    />
                    <StatCard
                    label={t("statistics.hrInvitations")}
                    value={interviewStats.hr.invited}
                    />
                    <StatCard
                    label={t("statistics.completedHrInterviews")}
                    value={interviewStats.hr.completed}
                    />
                    <StatCard
                    label={t("statistics.hrConversion")}
                    displayValue={interviewStats.hr.conversion === null 
                        ? t("statistics.noData") 
                        : `${interviewStats.hr.conversion.toFixed(1)}%`
                    }
                    />
                    <StatCard
                    label={t("statistics.technicalInvitations")}
                    value={interviewStats.technical.invited}
                    />
                    <StatCard
                    label={t("statistics.completedTechnicalInterviews")}
                    value={interviewStats.technical.completed}
                    />
                    <StatCard
                    label={t("statistics.technicalConversion")}
                    displayValue={interviewStats.technical.conversion === null 
                        ? t("statistics.noData") 
                        : `${interviewStats.technical.conversion.toFixed(1)}%`
                    }
                    />
                    <StatCard
                    label={t("statistics.finalInterviewInvitations")}
                    value={interviewStats.final.invited}
                    />
                    <StatCard
                    label={t("statistics.completedFinalInterviews")}
                    value={interviewStats.final.completed}
                    />
                    <StatCard
                    label={t("statistics.finalInterviewConversion")}
                    displayValue={interviewStats.final.conversion === null 
                        ? t("statistics.noData") 
                        : `${interviewStats.final.conversion.toFixed(1)}%`
                    }
                    />
                    </div>
                    <div className="application-stats__period-chart">
            <ResponsiveContainer width="100%" height={300}>
               <LineChart data={periodWeeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" 
                tickFormatter={(value) => 
                    new Date(`${value}T00:00:00`).toLocaleDateString(currentLocale, {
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
                   name={t("statistics.applicationsCount")}
                   dot={true}
                   strokeWidth={3}
                />
                <Tooltip 
                contentStyle={{
                    backgroundColor: "var(--color-bg-tertiary)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "8px"
                }}
                labelStyle={{
                    color: "var(--color-accent)"
                }}
                itemStyle={{
                    color: "var(--color-text-primary)"
                }}
                />
               </LineChart>
            </ResponsiveContainer>
            </div>
                </section>
            )}

            <div className="stats-list">
                <StatCard
                    label={t("statistics.totalApplications")}
                    value={applications.length}
                />

                <StatCard
                    label={t("statistics.waitingForResponse")}
                    value={
                        getApplicationCount(applications, "pending") -
                        getPendingApplicationCount(applications, 3)
                    }
                />

                <StatCard
                    label={t("statistics.invitations")}
                    value={invitationCount}
                    percentage={formattedInvitationRate}
                />

                <StatCard
                    label={t("statistics.noResponse")}
                    value={getPendingApplicationCount(applications, 3)}
                />

                <StatCard
                    label={t("statistics.rejections")}
                    value={rejectedCount}
                    percentage={formattedRejectedRate}
                />
                <StatCard
                    label={t("statistics.invitationConversion")}
                    displayValue={formattedInvitationConversion}
                />
                <StatCard
                    label={t("statistics.invitationConversionForPeriod")}
                    displayValue={formattedPeriodInvitationConversion}
                />
            </div>
            {applications.length === 0 ? (
                <p>{t("statistics.noStatisticsData")}</p>
                    ) : (
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Tooltip 
                        formatter={(value) => {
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
                            fontWeight="bold"
                            fill="var(--color-text-primary)"
                            >
                            {applications.length}
                            </text>
                            <text x={cx}
                             y={cy + 22}
                             textAnchor="middle"
                             dominantBaseline="middle"
                             fontSize={12}
                             fill="var(--color-text-secondary)">{t("statistics.totalApplicationsChart")}</text>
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
                    new Date(`${value}T00:00:00`).toLocaleDateString(currentLocale, {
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
                   name={t("statistics.applicationsCount")}
                   dot={true}
                   strokeWidth={3}
                />
                <Tooltip 
                contentStyle={{
                    backgroundColor: "var(--color-bg-tertiary)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "8px"
                }}
                labelStyle={{
                    color: "var(--color-accent)"
                }}
                itemStyle={{
                    color: "var(--color-text-primary)"
                }}    
                />
               </LineChart>
            </ResponsiveContainer>
        </div>
    );
};