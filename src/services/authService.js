function integrationPending() {
  throw new Error(
    "A integração de autenticação ainda não foi configurada para o backend."
  );
}

export async function fazerLogin() {
  integrationPending();
}

export async function fazerCadastro() {
  integrationPending();
}
