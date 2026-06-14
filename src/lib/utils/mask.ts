export function maskNumber(value: string, visibleDigits = 4): string {
  if (!value || value.length <= visibleDigits) return value
  const visible = value.slice(-visibleDigits)
  const dots = '•'.repeat(Math.min(5, value.length - visibleDigits))
  return dots + visible
}
