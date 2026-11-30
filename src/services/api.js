export const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1';

export function getHeaders(autenticado = true) {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (autenticado) {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  return headers;
}

export async function tratarErroResposta(resposta, mensagemPadrao) {
  let mensagem = `${mensagemPadrao} (Status: ${resposta.status})`;
  try {
    const erroData = await resposta.json();
    mensagem = erroData.message || erroData.detail || mensagem;
  } catch {
  }
  throw new Error(mensagem);
}

export async function lerJsonSeguro(resposta) {
  const texto = await resposta.text();
  return texto ? JSON.parse(texto) : null;
}