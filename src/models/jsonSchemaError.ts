/**
 * Class JsonSchemaError.
 * Used to differentiate between and JSON schema error
 * and all other types of errors.
 */
export class JsonSchemaError extends Error {
  constructor(msg: string) {
    super(msg);
  }
}