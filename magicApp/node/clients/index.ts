import type { ClientsConfig } from '@vtex/api'
import { IOClients } from '@vtex/api'

const FIFTEEN_SECONDS_MS = 15000
const TWO_RETRIES = 2

export class Clients extends IOClients {}

export const clients: ClientsConfig<Clients> = {
  implementation: Clients,
  options: {
    default: {
      timeout: FIFTEEN_SECONDS_MS,
      retries: TWO_RETRIES,
    },
  },
}
