import type { ServiceContext, EventContext as VtexEventContext } from '@vtex/api'

import type { Clients } from './clients'

declare global {
  type Context = ServiceContext<Clients>

  type EventContext = VtexEventContext<Clients>
}
