/*
 * CONFIGURAÇÃO DA PÁGINA DE VENDAS — Pizzas Econômicas
 * -----------------------------------------------------
 * Este é o ÚNICO lugar onde o link de compra aparece.
 * Todos os botões de compra da página leem o endereço daqui.
 *
 * Quando tiver o link oficial do checkout da Kiwify, substitua o texto
 * KIWIFY_CHECKOUT_URL_A_DEFINIR pelo link completo, mantendo as aspas.
 * Exemplo do formato (não é um link real):  "https://pay.kiwify.com.br/XXXXXXX"
 *
 * Enquanto o link não estiver definido, os botões ficam visíveis, mas não
 * levam a lugar nenhum: mostram um aviso de que a compra ainda não está disponível.
 */
window.PIZZAS_CONFIG = {
  KIWIFY_CHECKOUT_URL: "https://pay.kiwify.com.br/52mdY7O",

  // Preço exibido na página (confirmado em Produto/informacoes_produto.md).
  PRECO: "R$ 19,90",

  // Dados do vendedor para o rodapé. Preencha antes de publicar a página.
  // Deixe em branco ("") para não exibir.
  VENDEDOR_NOME: "",
  VENDEDOR_CPF_OU_CNPJ: "",
  CONTATO_EMAIL: ""
};
