export async function copyText(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true } catch { /* старый WebView */ }
  const el = document.createElement('textarea')
  el.value = text
  el.style.position = 'fixed'; el.style.opacity = '0'
  document.body.appendChild(el)
  el.select()
  let ok = false
  try { ok = document.execCommand('copy') } catch { ok = false }
  el.remove()
  return ok
}
