import { method, Service } from '@vtex/api'

import { clients } from './clients'
import { exceptionHandler } from './middlewares/exceptionHandler'
import { getNossasLojas } from './middlewares/getNossasLojas'


export default new Service({
  clients,
  routes: {
   getNossasLojas: method({
    GET: [exceptionHandler, getNossasLojas],
  })
  },
})
