/*
* An interface that represents a basic implementation of a class that can format
* the output of a validator so that it can be sent to a frontend and presented
* to a user.
* 
* It contains a function that converts validator outputs into JSON objects
* when the validator input is considered to not be valid.
*/
export interface validatorOutputFactoryInterface {
  convert(output: unknown, valid?: boolean): JSON;
}
