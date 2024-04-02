export class JsonSyntaxValidator {
  static validateJsonSyntax(jsonObject: unknown): boolean {
    try {
      return typeof jsonObject === "object" && jsonObject !== null
        ? true
        : false;
    } catch (error) {
      return false;
    }
  }
}
