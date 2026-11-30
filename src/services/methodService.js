import { BASE_URL, getHeaders, lerJsonSeguro, tratarErroResposta } from './api';

export async function buscarMetodos(signal) {
  const resposta = await fetch(`${BASE_URL}/metodos`, {
    headers: getHeaders(false),
    signal,
  });

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'Falha ao buscar métodos');
  }

  return await resposta.json();
}

export async function buscarMetodoPorId(methodId, signal) {
  const resposta = await fetch(`${BASE_URL}/metodos/${methodId}`, {
    headers: getHeaders(false),
    signal,
  });

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'Falha ao buscar detalhes do método');
  }

  return await resposta.json();
}

export async function cadastrarMetodo(dadosMetodo) {
  const resposta = await fetch(`${BASE_URL}/metodos`, {
    method: 'POST',
    headers: getHeaders(true),
    body: JSON.stringify(dadosMetodo),
  });

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'Erro ao cadastrar método');
  }

  return await lerJsonSeguro(resposta);
}

export async function atualizarMetodo(methodId, dadosMetodo) {
  const resposta = await fetch(`${BASE_URL}/metodos/${methodId}`, {
    method: 'PUT',
    headers: getHeaders(true),
    body: JSON.stringify(dadosMetodo),
  });

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'Erro ao atualizar método');
  }

  return await lerJsonSeguro(resposta);
}

export async function excluirMetodo(methodId) {
  const resposta = await fetch(`${BASE_URL}/metodos/${methodId}`, {
    method: 'DELETE',
    headers: getHeaders(true),
  });

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'Erro ao excluir método');
  }
}