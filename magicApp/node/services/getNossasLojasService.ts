const STORES_DATA_ENTITY = 'SL'
const PAGE_SIZE = 100
const MAX_PAGES = 10

// Lista fixa no servidor: o front não escolhe os campos
const STORE_FIELDS = [
  'id',
  'store',
  'name',
  'phone',
  'address',
  'number',
  'complement',
  'neighborhood',
  'postalCode',
  'city',
  'state',
  'latitude',
  'longitude',
  'email',
  'openingHours',
  'whatsapp',
]
export async function getNossasLojasService(ctx: Context, state: string) {
  const { masterdata } = ctx.clients
  const stores: Record<string, unknown>[] = []

  for (let page = 1; page <= MAX_PAGES; page++) {
    const data = await masterdata.searchDocuments<Record<string, unknown>>({
      dataEntity: STORES_DATA_ENTITY,
      fields: STORE_FIELDS,
      pagination: { page, pageSize: PAGE_SIZE },
      sort: 'name ASC',
    })

    stores.push(...data)
    if (data.length < PAGE_SIZE) break
  }

  return stores.filter((store) => store.state === state)
}
