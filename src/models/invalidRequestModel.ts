export interface InvalidRequestModel {
  status: number,
  message?: string,
  error?: object
  index?: number,
  field?: string
}