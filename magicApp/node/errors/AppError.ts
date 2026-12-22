import { HTTP_STATUS_CODE } from "../utils/constants"

interface IException {
  message: string
  code?: number
}

export class AppError {
  public readonly message: string

  public readonly code: number

  constructor({ message, code = HTTP_STATUS_CODE.BAD_REQUEST }: IException) {
    this.message = message
    this.code = code
  }
}
