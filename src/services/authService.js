import { BASE_URL, getHeaders, tratarErroResposta } from './api';

function decodificarToken(token) {
  try {
    const payloadBase64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(payloadBase64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

function extrairNomeDoToken(token) {
  const payload = decodificarToken(token);
  if (!payload) return '';
  return payload.name || payload.nome || payload.username || payload.sub || '';
}

function possuiRoleAdmin(valor) {
  if (!valor) return false;
  if (valor === true) return true;

  if (Array.isArray(valor)) {
    return valor.some((item) => possuiRoleAdmin(item?.authority || item?.role || item));
  }

  if (typeof valor === 'string') {
    const normalizado = valor.toUpperCase();
    return (
      normalizado === 'ADMIN' ||
      normalizado === 'ROLE_ADMIN' ||
      normalizado.split(/[\s,]+/).includes('ADMIN') ||
      normalizado.split(/[\s,]+/).includes('ROLE_ADMIN')
    );
  }

  return false;
}

export function eAdmin() {
  const roleSalva = localStorage.getItem('role');
  if (possuiRoleAdmin(roleSalva)) return true;

  const token = localStorage.getItem('token') || sessionStorage.getItem('token');
  if (!token) return false;

  const payload = decodificarToken(token);
  if (!payload) return false;

  return (
    possuiRoleAdmin(payload.role) ||
    possuiRoleAdmin(payload.roles) ||
    possuiRoleAdmin(payload.authorities) ||
    possuiRoleAdmin(payload.scope) ||
    possuiRoleAdmin(payload.isAdmin)
  );
}

export function obterHandleUsuario() {
  const salvo = localStorage.getItem('usuario');
  const token = localStorage.getItem('token') || sessionStorage.getItem('token');
  const bruto = salvo || (token ? extrairNomeDoToken(token) : '');

  if (!bruto) return '@usuario';

  const limpo = bruto.includes('@') ? bruto.split('@')[0] : bruto;
  return `@${limpo.trim()}`;
}

export async function autenticarUsuario(emailOuDados, passwordArg) {
  const payload =
    typeof emailOuDados === 'object' && emailOuDados !== null
      ? {
          email: { email: emailOuDados.email },
          password: { password: emailOuDados.password ?? emailOuDados.senha },
        }
      : {
          email: { email: emailOuDados },
          password: { password: passwordArg },
        };

  const resposta = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: getHeaders(false),
    body: JSON.stringify(payload),
  });

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'E-mail ou senha inválidos');
  }

  const dados = await resposta.json();
  if (dados.token) {
    localStorage.setItem('token', dados.token);

    const nomeUsuario =
      dados.name?.name ||
      dados.name ||
      dados.nome ||
      dados.user?.name?.name ||
      dados.user?.name ||
      extrairNomeDoToken(dados.token);

    if (nomeUsuario) {
      localStorage.setItem('usuario', nomeUsuario);
    }

    const roleUsuario =
      dados.role ||
      dados.roles ||
      dados.user?.role ||
      dados.user?.roles;

    if (roleUsuario) {
      localStorage.setItem(
        'role',
        Array.isArray(roleUsuario) ? roleUsuario.join(',') : String(roleUsuario)
      );
    }
  }
  return dados;
}

export async function cadastrarUsuario(dadosOuNome, emailArg, passwordArg) {
  const payload =
    typeof dadosOuNome === 'object' && dadosOuNome !== null
      ? {
          name: { name: dadosOuNome.name ?? dadosOuNome.nome },
          email: { email: dadosOuNome.email },
          password: { password: dadosOuNome.password ?? dadosOuNome.senha },
          role: dadosOuNome.role || 'USER',
        }
      : {
          name: { name: dadosOuNome },
          email: { email: emailArg },
          password: { password: passwordArg },
          role: 'USER',
        };

  const resposta = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: getHeaders(false),
    body: JSON.stringify(payload),
  });

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'Erro ao cadastrar usuário');
  }
}

export function logoutUsuario() {
  localStorage.removeItem('token');
  sessionStorage.removeItem('token');
  localStorage.removeItem('usuario');
  localStorage.removeItem('role');
}

export const fazerLogin = autenticarUsuario;
export const fazerCadastro = cadastrarUsuario;
export const fazerLogout = logoutUsuario;