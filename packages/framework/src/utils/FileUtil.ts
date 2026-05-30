import * as fs from 'fs';
import * as path from 'path';

export class FileUtil {
  static readJSON<T>(filePath: string): T {
    const absolute = path.resolve(process.cwd(), filePath);
    if (!fs.existsSync(absolute)) throw new Error(`File not found: ${absolute}`);
    return JSON.parse(fs.readFileSync(absolute, 'utf-8')) as T;
  }

  static writeJSON(filePath: string, data: unknown): void {
    const absolute = path.resolve(process.cwd(), filePath);
    fs.mkdirSync(path.dirname(absolute), { recursive: true });
    fs.writeFileSync(absolute, JSON.stringify(data, null, 2), 'utf-8');
  }

  static readText(filePath: string): string {
    return fs.readFileSync(path.resolve(process.cwd(), filePath), 'utf-8');
  }

  static exists(filePath: string): boolean {
    return fs.existsSync(path.resolve(process.cwd(), filePath));
  }

  static ensureDir(dirPath: string): void {
    fs.mkdirSync(path.resolve(process.cwd(), dirPath), { recursive: true });
  }

  static deleteFile(filePath: string): void {
    const absolute = path.resolve(process.cwd(), filePath);
    if (fs.existsSync(absolute)) fs.unlinkSync(absolute);
  }
}
