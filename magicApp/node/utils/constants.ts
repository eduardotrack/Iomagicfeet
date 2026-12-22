
// Exceptions constants
export const HTTP_STATUS_CODE = {
  CREATED: 201,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
}

export const EXCEPTIONS = {
  'internal-server-error': {
    message: 'Internal server error!',
    code: HTTP_STATUS_CODE.INTERNAL_SERVER_ERROR,
  },
  'not-found-person': {
    message: 'Person not found!',
    code: HTTP_STATUS_CODE.NOT_FOUND
  },
  'not-found-sku': {
    message: 'SKU not found!',
    code: HTTP_STATUS_CODE.NOT_FOUND
  },
  'missing-sku-id-input': {
    message: 'Missing SKU ID!',
    code: HTTP_STATUS_CODE.BAD_REQUEST
  },
  'sku-isnt-kit': {
    message: "This SKU isn't kit!",
    code: HTTP_STATUS_CODE.BAD_REQUEST
  },
  'missing-order-id': {
    message: 'Missing Order ID!',
    code: HTTP_STATUS_CODE.BAD_REQUEST
  }
}
