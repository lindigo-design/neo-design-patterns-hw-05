import { ReportAdapter } from "./ReportAdapter";
import { DirectoryReport } from "./DirectoryReport";

export class CsvReportAdapter implements ReportAdapter {
  public export(report: DirectoryReport): string {
    const rows: string[] = [
      "Metric,Value",
      `Total Files,${report.files}`,
      `Total Directories,${report.directories}`,
      `Total Size (bytes),${report.totalSize}`,
      "",
      "Extension,Count",
    ];

    for (const [extension, count] of Object.entries(report.extensions)) {
      rows.push(`${extension},${count}`);
    }

    return rows.join("\n");
  }
}
