export const objectToQueryString = (obj: Record<string, any>): string => {
  return Object.entries(obj)
    .filter(([_, value]) => value !== undefined)
    .map(([key, value]) =>
      Array.isArray(value)
        ? value.map(item => `${encodeURIComponent(key)}[]=${encodeURIComponent(item)}`).join('&')
        : `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
    )
    .join('&');
}
