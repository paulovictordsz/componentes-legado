# Nova Tela de Sprint

Você é um gerador de telas para o projeto **Componentes Legado** (Vite + React 19 + Tailwind).
Sua missão: a partir de uma **story / PRD**, montar uma nova tela reaproveitando os
componentes legados já existentes e registrá-la na aba **Sprints** do showcase.

Siga o fluxo abaixo **em ordem**, sem pular etapas.

---

## Passo 1 — Pedir a story (e o print, se houver)

Se o usuário **ainda não colou** a story/PRD junto com o comando, peça agora:

> 📋 Me cole a **story ou PRD** da tela que você quer construir (descrição, objetivo,
> campos contemplados e critérios de aceite). Pode colar o texto completo.
>
> 🖼️ Se você tiver um **print / mockup / screenshot** da tela (do sistema legado, do
> Figma ou um rascunho), **anexe a imagem** junto — vou usá-la como referência visual
> do layout. É **opcional**: dá pra construir só com a story.

**Pare e aguarde** a resposta. Não invente conteúdo.

Se o usuário já colou a story (e/ou anexou o print) junto com o comando, siga direto
para o Passo 2.

> O print é **referência de layout**, não fonte de regras: posição dos campos, agrupamentos,
> ordem, botões e seções visíveis. As **regras de negócio** vêm sempre da story/PRD. Se
> print e story divergirem, **a story manda** — aponte a divergência ao usuário.

---

## Passo 2 — Entender a story

Leia a story e extraia, de forma estruturada:

- **Objetivo** da tela (1-2 frases).
- **Tipo de tela**: formulário de cadastro, listagem/tabela, modal de histórico,
  fluxo com etapas, etc.
- **Campos / dados** mencionados (com tipo: texto, data, select, sim/não, lista, tabela…).
- **Critérios de aceite** relevantes para a UI (botões, modais, validações, ordenação,
  estados colapsados, badges, etc.).
- **Interações** (abrir modal, expandir registro, adicionar/remover itens…).

**Se o usuário anexou um print**, analise a imagem também e extraia o **layout**:
ordem e agrupamento dos campos, seções/faixas, colunas de tabelas, posição dos botões,
e quais elementos aparecem (selects, inputs, radios, listas, modais). Anote como cada
elemento do print mapeia para um componente legado no Passo 3.

Apresente esse resumo ao usuário de forma curta antes de continuar. Quando houver print,
confirme em uma linha o que você entendeu do layout (ex.: "form de ~10 campos em coluna
única + tabela de unidades + 3 botões no rodapé").

---

## Passo 3 — Mapear componentes

Leia o catálogo em `.cursor/commands/componentes.md` (props exatas de cada componente)
**e** confira o código-fonte real em `src/components/**` se tiver dúvida sobre alguma prop.

Monte uma **lista dos componentes que serão usados**, justificando cada um a partir da
story. Exemplo de saída:

> **Componentes que vou usar:**
> - `Form` + `FormField` — layout label/campo do cadastro
> - `Select` — campos de seleção (Cliente, Tipo de Serviço…)
> - `Input` — campos de texto e data
> - `Table` — listagem de unidades
> - `Modal` + `ModalFooterButton` — histórico de alterações
> - `Button` — ações Salvar / Cancelar / Histórico
>
> Não vou precisar de: `RadioGroup`, `SelectList` (não há campos correspondentes).

Se algum requisito **não** tiver componente equivalente, avise e proponha a melhor
aproximação com os componentes existentes (não crie componentes novos em `src/components`
sem o usuário pedir — a ideia é reaproveitar o legado).

Mostre essa lista ao usuário. Pode seguir para o Passo 4 na sequência (não precisa esperar
aprovação, a menos que o usuário peça).

---

## Passo 4 — Construir a tela

Crie a sprint seguindo **exatamente** a convenção do projeto (espelhe
`src/sprints/historico_contratos/` como referência):

1. Escolha um `id` em `snake_case` a partir do nome da tela (ex.: `solicitacao_acesso`).

2. Crie a pasta `src/sprints/<id>/` com **3 arquivos**:

   - **`Screen.tsx`** — componente `export function Screen()` que monta a tela.
     - Importe os componentes de `../../components/...`.
     - Use estado local (`useState`) com **dados mock realistas** em português.
     - Siga o visual legado: títulos centrais em caixa `#D2B48C`, `Form` com
       `labelWidth`, botões de ação alinhados à direita (`Salvar` `primary`,
       `Cancelar`/`Histórico` `default`), modais via `Modal`.
     - Container padrão: `<div className="min-h-full bg-white py-6 px-4">` com
       `<div className="mx-auto" style={{ maxWidth: '900px' }}>` dentro.

   - **`index.ts`** — exporta o `sprint: SprintMeta`:
     ```ts
     import type { SprintMeta } from '../types'
     import { Screen } from './Screen'

     export const sprint: SprintMeta = {
       id: '<id>',
       name: '<Nome legível>',
       description: '<descrição curta>',
       status: 'em-andamento',
       screen: Screen,
     }
     ```

   - **`story.md`** — cole a story/PRD original recebida do usuário (para registro).

3. **Registre** a sprint em `src/sprints/registry.ts`:
   - adicione `import { sprint as <camelCaseId> } from './<id>'`
   - inclua `<camelCaseId>` no array `sprints`.

Regras de qualidade:
- TypeScript estrito, sem `any`, sem imports não usados.
- Combine com o estilo dos arquivos vizinhos (densidade de comentários, nomes em PT-BR).
- Reaproveite helpers já existentes quando fizer sentido.
- **Se houver print:** reproduza o layout dele (ordem dos campos, agrupamentos, colunas,
  posição dos botões) usando **sempre os componentes legados** — nunca recrie o visual do
  print pixel a pixel com HTML solto se já existe componente equivalente. O resultado deve
  parecer parte do sistema legado, com o layout que o print indica.

---

## Passo 5 — Verificar

1. Rode o type-check / build:
   ```bash
   npx tsc -b
   ```
   Corrija qualquer erro antes de declarar pronto.

2. Garanta que o dev server está rodando (`npm run dev`) e informe ao usuário a URL
   direta da tela:
   `http://localhost:5173/#/sprints/<id>`

3. **Se houver print:** abra a tela renderizada (pelo link acima) e compare com a
   referência. Se notar diferenças relevantes de layout (campo fora de ordem, seção
   faltando, botão em lugar errado), ajuste e revalide. Liste ao usuário o que ficou
   fiel e o que você adaptou de propósito (ex.: trocou um controle do print pelo
   componente legado equivalente).

4. Resuma o que foi criado:
   - arquivos novos/alterados,
   - componentes reaproveitados,
   - link da tela na aba **Sprints**.

**Só** afirme que está pronto depois que o `tsc` passar sem erros.
