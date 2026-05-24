import * as fs from "fs";
import * as path from "path";
import { DirectoryReport } from "./DirectoryReport";

export class DirectoryAnalyzer {
  public analyze(dirPath: string): DirectoryReport {
    const report: DirectoryReport = {
      files: 0,
      directories: 0,
      totalSize: 0,
      extensions: {},
    };

    this.scanDirectory(dirPath, report);

    return report;
  }

  private scanDirectory(dirPath: string, report: DirectoryReport): void {
    const items = fs.readdirSync(dirPath);

    for (const item of items) {
      const fullPath = path.join(dirPath, item);
      const stats = fs.statSync(fullPath);

      if (stats.isDirectory()) {
        report.directories += 1;
        this.scanDirectory(fullPath, report);
      }

      if (stats.isFile()) {
        report.files += 1;
        report.totalSize += stats.size;

        const extension = path.extname(item) || "no-extension";

        report.extensions[extension] =
          (report.extensions[extension] || 0) + 1;
      }
    }
  }
}
