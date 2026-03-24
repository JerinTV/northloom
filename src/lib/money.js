export function formatMoney(amount, currency = 'USD') {
  const numericAmount = Number(amount || 0)
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(numericAmount)
  } catch {
    const symbol = currency === 'USD' ? '$' : ''
    return `${symbol}${numericAmount}`
  }
}

