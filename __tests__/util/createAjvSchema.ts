import { AnySchemaObject } from "ajv"

export const createSchema = function(schemaVersion?: string, id?: string): AnySchemaObject {
    return {
      $schema: schemaVersion,
      $id: id
    } as AnySchemaObject
  }