import { ReportAdapter } from "./ReportAdapter";
import { JsonReportAdapter } from "./JsonReportAdapter";
import { CsvReportAdapter } from "./CsvReportAdapter";
import { XmlReportAdapter } from "./XmlReportAdapter";
import { AnalyzerFacade } from "./AnalyzerFacade";
import * as fs from "fs";
import * as path from "path";

export class ReportManager {
  private static readonly REPORTS_DIR = "reports";

  private adapter: ReportAdapter;
  private fileExtension: string;
  private facade: AnalyzerFacade;

  constructor(format: string = "json") {
    this.initReportsDirectory();

    const adapterConfig = this.getAdapter(format);

    this.adapter = adapterConfig.adapter;
    this.fileExtension = adapterConfig.fileExtension;
    this.facade = new AnalyzerFacade(this.adapter);
  }

  public generateReport(targetPath: string): void {
    try {
      const reportContent = this.facade.generateReport(targetPath);
      const filePath = this.createReportFilePath();

      fs.writeFileSync(filePath, reportContent, "utf-8");

      console.log(`Report generated successfully: ${filePath}`);
    } catch (error) {
      if (error instanceof Error) {
        console.error(`Failed to generate report: ${error.message}`);
      } else {
        console.error("Failed to generate report: Unknown error");
      }
    }
  }

  private initReportsDirectory(): void {
    if (!fs.existsSync(ReportManager.REPORTS_DIR)) {
      fs.mkdirSync(ReportManager.REPORTS_DIR);
    }
  }

  private getAdapter(format: string): {
    adapter: ReportAdapter;
    fileExtension: string;
  } {
    switch (format.toLowerCase()) {
      case "json":
        return {
          adapter: new JsonReportAdapter(),
          fileExtension: "json",
        };

      case "csv":
        return {
          adapter: new CsvReportAdapter(),
          fileExtension: "csv",
        };

      case "xml":
        return {
          adapter: new XmlReportAdapter(),
          fileExtension: "xml",
        };

      default:
        throw new Error(`Unsupported report format: ${format}`);
    }
  }

  private createReportFilePath(): string {
    const timestamp = new Date()
      .toISOString()
      .replace(/[:.]/g, "-");

    return path.join(
      ReportManager.REPORTS_DIR,
      `report-${timestamp}.${this.fileExtension}`
    );
  }
}
