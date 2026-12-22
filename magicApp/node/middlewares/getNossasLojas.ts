import { getNossasLojasService } from '../services/getNossasLojasService'

const UF_REGEX = /^[A-Z]{2}$/

export async function getNossasLojas(ctx: Context) {
  const raw = ctx.query.state
  const state = String(Array.isArray(raw) ? raw[0] : raw || '').toUpperCase()

  // valida a UF para não montar o `where` com texto arbitrário vindo do front
  if (!UF_REGEX.test(state)) {
    ctx.status = 400
    ctx.body = { message: 'Parâmetro "state" inválido' }
    return
  }

  try {
    const stores = await getNossasLojasService(ctx, state)

    ctx.status = 200
    ctx.set('cache-control', 'public, max-age=300')
    ctx.body = stores
  } catch (error) {
    console.error(error)
    ctx.status = 500
    ctx.body = { message: 'Erro ao buscar lojas' }
  }
}
