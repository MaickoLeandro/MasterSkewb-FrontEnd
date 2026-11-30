import { BASE_URL, getHeaders, lerJsonSeguro, tratarErroResposta } from './api';

export async function buscarAlgoritmosPorCaso(methodId, caseId, signal) {
  const resposta = await fetch(
    `${BASE_URL}/metodos/${methodId}/casos/${caseId}/algoritmos`,
    {
      headers: getHeaders(false),
      signal,
    }
  );

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'Falha ao buscar algoritmos');
  }

  return await resposta.json();
}

export async function buscarAlgoritmoPorId(methodId, caseId, algorithmId, signal) {
  const resposta = await fetch(
    `${BASE_URL}/metodos/${methodId}/casos/${caseId}/algoritmos/${algorithmId}`,
    {
      headers: getHeaders(false),
      signal,
    }
  );

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'Falha ao buscar algoritmo');
  }

  return await resposta.json();
}

export async function cadastrarAlgoritmo(methodId, caseId, moves) {
  const resposta = await fetch(
    `${BASE_URL}/metodos/${methodId}/casos/${caseId}/algoritmos`,
    {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify({
        moves: { moves },
      }),
    }
  );

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'Erro ao cadastrar algoritmo');
  }

  return await lerJsonSeguro(resposta);
}

export async function atualizarAlgoritmo(methodId, caseId, algorithmId, moves) {
  const resposta = await fetch(
    `${BASE_URL}/metodos/${methodId}/casos/${caseId}/algoritmos/${algorithmId}`,
    {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify({
        moves: { moves },
      }),
    }
  );

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'Erro ao atualizar algoritmo');
  }

  return await lerJsonSeguro(resposta);
}

export async function excluirAlgoritmo(methodId, caseId, algorithmId) {
  const resposta = await fetch(
    `${BASE_URL}/metodos/${methodId}/casos/${caseId}/algoritmos/${algorithmId}`,
    {
      method: 'DELETE',
      headers: getHeaders(true),
    }
  );

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'Erro ao excluir algoritmo');
  }
}