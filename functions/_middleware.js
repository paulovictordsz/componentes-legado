/**
 * Login por senha única na borda (Cloudflare Pages Function).
 * Mostra uma tela de login com APENAS o campo de senha (sem usuário).
 * Valida no servidor e grava um cookie httpOnly. A senha vem do secret
 * SITE_PASSWORD (não vai no bundle do front-end).
 */
const COOKIE = 'cl_auth'

async function tokenFor(pass) {
  const data = new TextEncoder().encode('cl::' + pass)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

function loginPage(error) {
  return `<!doctype html>
<html lang="pt-br">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Acesso — Componentes Legado</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center;
         font-family: -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
         background: #f3f4f6; color: #1f2937; }
  .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 14px; padding: 32px;
          width: 100%; max-width: 360px; box-shadow: 0 4px 16px rgba(0,0,0,.06); }
  h1 { font-size: 18px; margin: 0 0 4px; }
  p { font-size: 13px; color: #6b7280; margin: 0 0 20px; }
  label { font-size: 12px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px; }
  input { width: 100%; padding: 10px 12px; font-size: 14px; border: 1px solid #d1d5db;
          border-radius: 8px; outline: none; }
  input:focus { border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,.15); }
  button { width: 100%; margin-top: 16px; padding: 10px 12px; font-size: 14px; font-weight: 600;
           color: #fff; background: #2563eb; border: none; border-radius: 8px; cursor: pointer; }
  button:hover { background: #1d4ed8; }
  .err { color: #b91c1c; font-size: 13px; margin-top: 12px; }
</style>
</head>
<body>
  <form class="card" method="POST" action="/__auth">
    <h1>Componentes Legado</h1>
    <p>Digite a senha de acesso para continuar.</p>
    <label for="password">Senha</label>
    <input id="password" name="password" type="password" autocomplete="current-password" autofocus required />
    ${error ? '<div class="err">Senha incorreta. Tente novamente.</div>' : ''}
    <button type="submit">Entrar</button>
  </form>
</body>
</html>`
}

export const onRequest = async (context) => {
  const { request, env, next } = context

  const expectedPass = env.SITE_PASSWORD
  // Se o secret ainda não foi configurado, libera para evitar lockout acidental.
  if (!expectedPass) return next()

  const url = new URL(request.url)
  const token = await tokenFor(expectedPass)

  // Submissão do login
  if (request.method === 'POST' && url.pathname === '/__auth') {
    const form = await request.formData()
    const pass = (form.get('password') || '').toString()
    if (pass === expectedPass) {
      return new Response(null, {
        status: 303,
        headers: {
          'Location': '/',
          'Set-Cookie': `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=86400`,
        },
      })
    }
    return new Response(loginPage(true), {
      status: 401,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    })
  }

  // Já autenticado via cookie?
  const cookie = request.headers.get('Cookie') || ''
  const match = cookie.match(new RegExp(`${COOKIE}=([a-f0-9]+)`))
  if (match && match[1] === token) {
    return next()
  }

  // Não autenticado → tela de login (só senha)
  return new Response(loginPage(false), {
    status: 401,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })
}
