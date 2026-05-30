export class RandomDataUtil {
  static randomString(length = 8): string {
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  }

  static randomNumber(min = 1, max = 9999): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static randomEmail(domain = 'test.example.com'): string {
    return `test.${this.randomString(6)}.${Date.now()}@${domain}`;
  }

  static randomUsername(prefix = 'user'): string {
    return `${prefix}_${this.randomString(5)}_${Date.now()}`;
  }

  static uuid(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  static randomFromArray<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  static randomBoolean(): boolean {
    return Math.random() < 0.5;
  }
}
