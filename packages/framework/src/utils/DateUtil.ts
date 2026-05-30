export class DateUtil {
  static now(): Date {
    return new Date();
  }

  static formatDate(date: Date, format = 'YYYY-MM-DD'): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return format.replace('YYYY', String(y)).replace('MM', m).replace('DD', d);
  }

  static todayFormatted(format = 'YYYY-MM-DD'): string {
    return this.formatDate(new Date(), format);
  }

  static addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  static subtractDays(date: Date, days: number): Date {
    return this.addDays(date, -days);
  }

  static timestamp(): string {
    return Date.now().toString();
  }

  static isoString(): string {
    return new Date().toISOString();
  }
}
