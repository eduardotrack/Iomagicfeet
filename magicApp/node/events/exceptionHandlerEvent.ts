import { AppError } from '../errors/AppError'
import { EXCEPTIONS } from '../utils/constants'

export async function exceptionHandlerEvent(
  ctx: EventContext,
  next: () => Promise<void>
) {
  try {
    await next()
  } catch (err) {
    const response = (err as { response?: unknown })?.response

    console.error(response ?? err)

    if (err instanceof AppError) {
      ctx.body = err
    } else {
      ctx.body = EXCEPTIONS['internal-server-error']
    }
  }
}
