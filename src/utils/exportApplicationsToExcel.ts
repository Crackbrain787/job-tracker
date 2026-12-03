import type { Application } from "../types/application";
import { statusLabels } from "./applicationStatus";
import type { ApplicationEvent } from "../types/applicationEvent";
import { eventLabels } from "./applicationEventLabels";

const getColumnWidth = (
    rows: (string | number | Date)[][],
    columnIndex: number
): number => {
    const lengths = rows.map(row =>
        row[columnIndex] instanceof Date
        ? 10
        : String(row[columnIndex]).length
    );

    const maxLength = Math.max(...lengths);

    return Math.min(maxLength + 2, 50);
};

const convertToExcelDate = (date: string): Date => {
    const [year, month, day] = date.split("-").map(Number);

    return new Date(year, month - 1, day);
};

export const exportApplicationsToExcel = async (
    applications: Application[],
    events: ApplicationEvent[]
) => {
  const ExcelJS = (await import("exceljs")).default;
  
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Статистика");

  const applicationRows = applications.map(application => (
    [application.company, application.vacancy, convertToExcelDate(application.appliedAt), statusLabels[application.status]]
  )
  );

  worksheet.addTable({
    name: "Applications",
    ref: "A1",
    headerRow: true,
    columns: [
        { name: "Компания" },
        { name: "Вакансия" },
        { name: "Дата отклика" },
        { name: "Статус" }
    ],
    rows: applicationRows
  });
  for (let row = 2; row <= applications.length + 1; row++) {
    worksheet.getCell(row, 3).numFmt = "dd.mm.yyyy";}

  worksheet.getRow(1).font = {
    bold: true,
    color: { argb: "FFFFFFFF" }
  };
  worksheet.getRow(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF2563EB" }
  };
  worksheet.getRow(1).alignment = {
    vertical: "middle",
    horizontal: "center"
  };
  worksheet.getRow(1).height = 25;

  const applicationsMap = new Map(
    applications.map(application => [
        application.id,
        application
    ])
  );

    const eventRows = events.flatMap(event => {
        const application = applicationsMap.get(event.applicationId);

        if (!application) {
            return [];
        }
        return [[application.company, application.vacancy, eventLabels[event.type], convertToExcelDate(event.date)]]
    });

    const allRows = [
    ["Компания", "Вакансия", "Дата отклика", "Статус"],
    ...applicationRows,
    ["Компания", "Вакансия", "Событие", "Дата события"],
    ...eventRows ];

    worksheet.getColumn(1).width = getColumnWidth(allRows, 0);
    worksheet.getColumn(2).width = getColumnWidth(allRows, 1);
    worksheet.getColumn(3).width = getColumnWidth(allRows, 2);
    worksheet.getColumn(4).width = getColumnWidth(allRows, 3);

  const eventsStartRow = applications.length + 3;

  worksheet.getRow(eventsStartRow).font = {
    bold: true,
    color: { argb: "FFFFFFFF" }
  };
  worksheet.getRow(eventsStartRow).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF2563EB" }
  };
  worksheet.getRow(eventsStartRow).alignment = {
    vertical: "middle",
    horizontal: "center"
  };
  worksheet.getRow(eventsStartRow).height = 25;

  worksheet.addTable({
    name: "Events",
    ref: `A${eventsStartRow}`,
    headerRow: true,
    columns: [
        { name: "Компания" },
        { name: "Вакансия"},
        { name: "Событие" },
        { name: "Дата события" }
    ],
    rows: eventRows
});
for (
    let row = eventsStartRow + 1;
    row <= eventsStartRow + eventRows.length;
    row++
) {
    worksheet.getCell(row, 4).numFmt = "dd.mm.yyyy";
}

const buffer = await workbook.xlsx.writeBuffer();

const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
});

const url = URL.createObjectURL(blob);

const link = document.createElement("a");
link.href = url;
link.download = "hh-job-tracker.xlsx";

document.body.appendChild(link);
link.click();
document.body.removeChild(link);

setTimeout(() => {
    URL.revokeObjectURL(url);
}, 1000);


};