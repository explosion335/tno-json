export class JsonSyntaxValidator {
    static validateJsonSyntax(jsonString: string): boolean {
      try {
        JSON.parse(jsonString);
        return true;
      } catch (error) {
        return false;
      }
    }
  }
  