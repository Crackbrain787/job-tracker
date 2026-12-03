import type { Application } from "../types/application";
import { statusLabels } from "./applicationStatus";


export const exportApplications = (applications: Application[]) => {

const escapeCsvValue = (value: string): string => {
  if (
    value.includes(';') ||
    value.includes('"') ||
    value.includes('\n')
  ) {
    const escapedValue = value.replace(/"/g, '""');
    return `"${escapedValue}"`;
  } else {
    return value;
  }
};



const headers = "Компания;Вакансия;Дата отклика;Статус";
const rows = applications
  .map(application =>
    `${escapeCsvValue(application.company)};${escapeCsvValue(application.vacancy)};${escapeCsvValue(application.appliedAt)};${escapeCsvValue(statusLabels[application.status])}`
  )
  .join("\n");

  const csvContent = `${headers}\n${rows}`

  const blob = new Blob(["\uFEFF", csvContent], {type:"text/csv;charset=utf-8"});
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "applications.csv"

  link.click();

  URL.revokeObjectURL(url);

  
}