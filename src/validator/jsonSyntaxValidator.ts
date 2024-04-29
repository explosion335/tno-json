export class JsonSyntaxValidator {
  //A class that allows us to validate the syntax of the JSON input.

  /**
   * A function that allows us to validate the syntax of the JSON object
   * we recieve from the user's input by making sure it is of the right type
   * and that the object is not null, making use of the fact that the JSON
   * object cannot be properly initialized if the user's input does not abide
   * by JSON syntax rules.
   * 
   * @param jsonObject The object containing the JSON to be validated.
   * @returns A boolean value that represents whether or not the JSON syntax
   * is valid.
   */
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
