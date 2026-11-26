

interface StatCardProps {
    label: string;
    value?: number;
    percentage?: string;
    displayValue?: string;
}

export const StatCard = ({ label, value, percentage, displayValue }: StatCardProps) => {
    return (
<div className="stat-card">
    <span>{label}</span>
    <strong>{displayValue || value}</strong>
    {percentage && <span>{percentage}</span>}
</div>
    )
}