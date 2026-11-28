# Roamly · Design System A3

Catálogo de demonstrações dos componentes enviados em `components.zip`. Projeto React + TypeScript + Vite, em português, com navegação por hash, pesquisa, paginação, exemplos interativos e código TSX copiável.

## Requisitos e execução

Node.js 20.19+ ou 22.12+ e npm. Em um terminal, na raiz do projeto:

```bash
npm install
npm run dev
```

Abra a URL exibida pelo Vite (normalmente `http://localhost:5173`). Para checar tipos, gerar a versão de produção e testar o resultado:

```bash
npm run typecheck
npm run build
npm run preview
```

O `base: './'` e a navegação por hash permitem publicar o conteúdo de `dist/` também em hospedagem estática, inclusive GitHub Pages, sem regras de redirecionamento de rota.

## Como usar o catálogo

- A página inicial apresenta os 30 módulos, agrupados em quatro categorias.
- Selecione um módulo; filtre os casos por palavras de seu título (por exemplo, `perigo grande carregando`).
- Teste os elementos, clique em **Ver código React** para ver o exemplo completo, ou **Copiar TSX**. **Reiniciar** restaura o estado inicial de um exemplo.
- Os valores `0` e `1` nos títulos significam ausência/falso e presença/verdadeiro, respectivamente.
- Os exemplos mostram combinações das propriedades discretas, estados, comportamentos interativos e casos-limite relevantes. Propriedades abertas como strings, ReactNode, números, eventos e atributos HTML não têm um conjunto finito de combinações possíveis.
- Cada trecho é uma função de página exportada por padrão. Pode ser copiado para um arquivo `src/pages/ExemploPage.tsx` (os imports relativos já seguem essa estrutura). Os exemplos de navegação incluem `MemoryRouter` para execução isolada; em uma aplicação já envolvida por `BrowserRouter` ou `HashRouter`, remova esse wrapper e use o router existente. Os exemplos usam dados fictícios, sem conexão com a API.
- Alguns exemplos importam fixtures de `src/demos/data.ts` e usam classes auxiliares `demo-*` de `src/styles.css`. Para utilizar componentes isolados em outro projeto, copie os estilos/tokens necessários e substitua as fixtures pelos seus dados.

## Estrutura

```text
src/
├── components/       # Os 30 módulos de origem e respectivos CSS
│   └── layout/       # Componentes modernos de navegação
├── constants/        # Rotas usadas nos exemplos de planejamento
├── demos/            # Casos por componente e código TSX correspondente
├── types/            # Contratos mínimos reconstruídos
├── utils/            # Formatação de moeda e URL de imagem
├── App.tsx           # Catálogo, menu, pesquisa e páginas por componente
├── main.tsx          # Entrada React
└── styles.css        # Tokens, interface do catálogo e ajustes locais
```

## Adaptações ao ZIP original

1. Corrigidos imports CSS que apontavam para arquivos inexistentes (Button, Card, GrupoNav, Logo e Sidebar de layout).
2. Alinhados seletores BEM ao JSX em Alert, Card, Field, OptionRadio, SelectBox, Steps, Table, Header, ItemNav, Logo e Sidebar de layout. As duas implementações de Sidebar foram preservadas e separadas para evitar colisão de seletores.
3. Criados os contratos mínimos de `Destination`, `ItemMenu` e `GrupoMenu`, constantes `paths`, e utilitários `money` e `imageUrl` ausentes no ZIP. `PriceRow` passou a importar `money`. A formatação assumida é BRL/pt-BR e as rotas são exemplos locais.
4. Adicionados tokens CSS globais, pois os estilos de origem dependiam de variáveis externas não incluídas.
5. Badge, Grid e Hero foram mantidos como placeholders React, tal como recebidos. As variantes e composições disponíveis apenas no CSS foram documentadas como exemplos JSX/CSS, não como propriedades inexistentes.
6. Header aceita `perfil.descricao`, mas não a renderiza no código original; esse comportamento foi preservado. A sidebar de layout usa um ID fixo, adequado a uma instância por página real; o catálogo pode renderizar várias instâncias para comparação.
7. Imagens ilustrativas SVG locais e dados de exemplo substituem dependências externas. As ações são demonstrativas e não persistem dados.

## Novidades da versão 1.1 — Formulários

O antigo placeholder `Formulario` foi substituído por um componente genérico que renderiza `<form>` e aceita `children`, atributos HTML nativos e `ref`. Não gerencia estado ou regras de negócio internamente.

| Componente | Uso |
|---|---|
| `Formulario` | Container, submissão, reset e espaçamento pequeno/médio/grande |
| `FormularioGrupo` | 1, 2, 3 ou 4 colunas, responsivas à largura do formulário |
| `FormularioSecao` | Fieldset semântico, título, descrição e estado disabled |
| `FormularioAcoes` | Botões alinhados ao início, centro, fim ou entre |
| `Campo` | Input genérico, rótulo, ícone, erro e descrição |
| `CampoSelect` | Select simples ou múltiplo; recebe elementos option em children |
| `CampoTextarea` | Texto longo, limites e estados nativos |
| `CampoCheckbox` / `CampoRadio` | Seleção booleana ou exclusiva, com label associado |
| `CampoArquivo` | Seleção de arquivos, accept e multiple; não realiza upload |
| `CampoRange` | Controle de faixa, min/max/step |

Os campos continuam compatíveis com os imports originais e agora encaminham `ref` e atributos nativos ao controle correspondente. O CSS legado do formulário foi mantido. Não foram adicionadas dependências; a gestão do estado pode ser nativa, controlada com React ou integrada posteriormente a React Hook Form/Zod. Essas bibliotecas não foram instaladas nem testadas.

### Onde estão os exemplos

- **Formulario**: 24 demonstrações (login, cadastro, campos dinâmicos, controles variados, validação personalizada, HTML legado, dois tipos de integração com Modal e todas as opções discretas de layout).
- **Field / Campo e controles**: 38 exemplos anteriores + 24 novos casos para os controles especializados.
- **Modal**: dois exemplos anteriores e os dois exemplos de formulário.
- `src/pages/`: 48 páginas TSX completas. O catálogo carrega o arquivo correspondente também como texto (`?raw` do Vite), garantindo que o código exibido nos novos casos seja o mesmo usado na prévia.

### Formulário dentro de Modal

Use `Formulario` como filho de `Modal`. Se o botão de submissão ficar no rodapé externo, associe-o ao formulário pelo ID nativo:

```tsx
const formularioId = useId();

<Modal aberto={aberto} titulo="Cadastrar" aoFechar={fechar}
  rodape={<Button type="submit" form={formularioId}>Salvar</Button>}>
  <Formulario id={formularioId} onSubmit={enviar}>
    <Campo rotulo="Nome" name="nome" required />
  </Formulario>
</Modal>
```

O botão externo usa a validação nativa e dispara `onSubmit` normalmente. Alternativamente, coloque `FormularioAcoes` no corpo do formulário. Não aninhe tags `<form>`; mantenha o modal de cadastro fora de outro formulário. Use nomes de campo e `FormData.getAll` para seleções múltiplas, e `FormData.has` para checkboxes. Os exemplos são locais, não enviam arquivos ou dados à API. O atributo `accept` é apenas um filtro de seleção, não uma validação de segurança.

## Validação

Nesta revisão foram verificados 120 arquivos TypeScript/TSX, 748 trechos de código legados, os imports relativos e a sintaxe dos quatro arquivos CSS alterados. O catálogo mantém os 30 módulos originais e contém 798 casos de demonstração (incluindo as 48 páginas novas; duas delas aparecem nas duas categorias relevantes). Nenhum erro sintático ou import relativo ausente foi encontrado. Nesta revisão, o ambiente também não conseguiu resolver `registry.npmjs.org` (EAI_AGAIN), portanto não foi possível instalar as dependências, executar o typecheck completo, o build Vite nem testar o navegador. Execute os comandos acima em seu ambiente com acesso ao npm para completar a validação.
