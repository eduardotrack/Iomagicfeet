import { AppError } from '../errors/AppError'
import { EXCEPTIONS, HTTP_STATUS_CODE } from '../utils/constants'

const CACHE_CONTROL = 'Cache-Control'
const NO_CACHE = 'no-cache'

export async function exceptionHandler(
  ctx: Context,
  next: () => Promise<void>
) {
  try {
    ctx.set(CACHE_CONTROL, NO_CACHE)

    await next()
  } catch (err) {
    const response = (err as { response?: unknown })?.response

    console.error(response ?? err)

    if (err instanceof AppError) {
      ctx.status = err.code
      ctx.body = err
    } else {
      ctx.status = HTTP_STATUS_CODE.INTERNAL_SERVER_ERROR
      ctx.body = EXCEPTIONS['internal-server-error']
    }
  }
}
