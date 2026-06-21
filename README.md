# ReVeste — Brechó Online

Projeto final da disciplina **Desenvolvimento Web I**. O ReVeste é um front-end de brechó circular que permite anunciar, vender e trocar roupas por meio de uma moeda virtual de referência chamada VAT.

## Integrantes — Equipe 03

- Pedro Yan da Silva Gois
- Danillo Silva Alexandre Vaz
- Jonatas Silva Lima
- Jhonatan Teixeira Lobo
- Ana Ingridy Belem

Curso: graduação do IFCE — disciplina Projeto de Desenvolvimento Web I.

## Executar

Pré-requisito: Node.js 18 ou superior.

```bash
npm install
npm start
```

Acesse o endereço exibido pelo Vite (normalmente `http://localhost:5173`). Para testar rapidamente, entre com `maria@email.com` e senha `123456`, ou crie uma conta. Os dados ficam no `localStorage` do navegador.

## Funcionalidades implementadas

- [x] Login, cadastro, sessão persistente e logout
- [x] Perfil com nome, e-mail, telefone, endereço e avatar
- [x] CRUD de anúncios com categoria, tamanho, conservação, foto, modalidade e VATs
- [x] Exploração pública, busca e filtros por categoria, tamanho, modalidade e preço
- [x] Compra e conversão simulada de VATs, saldo e histórico visual
- [x] Propostas de venda com limite máximo do anúncio
- [x] Troca com 1 a 5 peças, complemento em VATs e alerta de equivalência de 20%
- [x] Aceite, recusa, contraproposta e linha do tempo da negociação
- [x] Chat liberado após aceite, com data e hora das mensagens
- [x] Conclusão da negociação, transferência de VATs e histórico do item
- [x] Garagem com listas Disponível, Negociação e Trocado/Vendido
- [x] Avaliação de 1 a 10, comentários, média e total de negociações
- [x] Layout responsivo para desktop e mobile
- [x] Persistência integral em `localStorage`

### Diferenciais

- [x] Tema escuro persistente
- [x] Selos de confiabilidade por histórico
- [x] Transições e feedback visual
- [x] Mini gráfico do histórico de VATs

## Telas principais

As telas disponíveis são: login/cadastro, início, explorar, detalhe do anúncio, formulário de anúncio, garagem, negociações, chat e perfil. Para incluir screenshots na entrega, execute o projeto e salve imagens dessas telas em uma pasta `docs/screenshots`.

## Organização

```text
src/
├── App.jsx       # componentes, páginas e regras de negócio
├── main.jsx      # inicialização do React
├── storage.js    # persistência, IDs e dados de demonstração
└── styles.css    # design system, tema escuro e responsividade
```

## Decisões e dificuldades

Como o trabalho não permite back-end, as relações entre usuários, anúncios, negociações, mensagens e avaliações são mantidas por IDs em um único banco local serializado. Toda alteração passa por uma função de atualização que sincroniza o estado React e o `localStorage`. A equivalência de troca é apenas uma recomendação, como exige o enunciado, e não bloqueia propostas com diferença acima de 20%.

O pagamento e a retirada de VATs são simulações acadêmicas: nenhum pagamento real é processado.
