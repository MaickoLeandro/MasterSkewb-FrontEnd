import { BASE_URL, getHeaders, lerJsonSeguro, tratarErroResposta } from './api';

export async function buscarCasosPorMetodo(methodId, signal) {
  const resposta = await fetch(`${BASE_URL}/metodos/${methodId}/casos`, {
    headers: getHeaders(false),
    signal,
  });

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'Falha ao buscar casos');
  }

  return await resposta.json();
}

export async function buscarCasoPorId(methodId, caseId, signal) {
  const resposta = await fetch(`${BASE_URL}/metodos/${methodId}/casos/${caseId}`, {
    headers: getHeaders(false),
    signal,
  });

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'Falha ao buscar caso');
  }

  return await resposta.json();
}

export async function cadastrarCaso(methodId, { stateId, name, category }) {
  const resposta = await fetch(`${BASE_URL}/metodos/${methodId}/casos`, {
    method: 'POST',
    headers: getHeaders(true),
    body: JSON.stringify({
      stateId: { stateId },
      name: { name },
      category,
    }),
  });

  if (!resposta.ok) {
    await tratarErroResposta(resposta, 'Erro ao cadastrar caso');
  }

  return await lerJsonSeguro(resposta);
}

export async function excluirCaso(metodoId, casoId) {
  const resposta = await fetch(
    `${BASE_URL}/metodos/${metodoId}/casos/${casoId}`,
    {
      method: "DELETE",
      headers: getHeaders(true),
    }
  );

  if (!resposta.ok) {
    await tratarErroResposta(resposta, "Erro ao excluir caso");
  }
}