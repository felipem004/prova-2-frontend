export function checkAuthentication(): void {
  const hasCookie = document.cookie.split(';').some((c) => c.trim().startsWith('auth_token='))
  if (!hasCookie) window.location.href = '/login.html'
}
