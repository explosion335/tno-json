export interface validatorOutputFactoryInterface {
  convert(output: unknown, valid?: boolean): JSON;
}
