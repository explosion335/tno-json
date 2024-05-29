/**
 * Interface for returning the data of a 400 response to the user
 */
export interface InvalidRequestModel {
  status: number,
  message?: string,
  error?: object
  index?: number,
  field?: string
}