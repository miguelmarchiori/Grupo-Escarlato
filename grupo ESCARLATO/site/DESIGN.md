# Sistema de design — Grupo ESCARLATO

**Versão:** 1.0  
**Aplicação:** site institucional e páginas comerciais  
**Stack:** HTML, CSS e JavaScript puros

Este documento define a linguagem visual do site da ESCARLATO. Deve ser consultado antes de criar novas seções, componentes ou páginas, para que o projeto evolua como um sistema consistente.

## 1. Direção criativa

A ESCARLATO deve parecer um estúdio digital independente, preciso e confiável. A direção é **editorial, escura e técnica**, com a tipografia conduzindo a composição e o vermelho funcionando como sinal de ação, não como decoração.

A interface transmite cuidado de execução sem recorrer a padrões genéricos de SaaS. O ritmo vem da alternância entre áreas de conteúdo, linhas finas, tipografia em escala e demonstrações visuais bem identificadas.

### Referências de método

As referências abaixo foram consultadas na coleção [VoltAgent / awesome-design-md](https://github.com/VoltAgent/awesome-design-md/tree/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md):

- [Runway — DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/runwayml/DESIGN.md): hierarquia editorial, interface escura, ausência de sombras e conteúdo visual como parte da composição.
- [Sanity — DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md): contraste entre títulos expressivos e etiquetas técnicas, estrutura de seções e contenção visual.

Essas referências são pontos de análise, não modelos para copiar. Cores, logotipos, tipografias proprietárias e componentes de outras marcas não devem ser transplantados para a ESCARLATO.

## 2. Paleta e papéis

A paleta oficial da marca é fixa. Tons neutros auxiliares podem ser usados para texto e superfícies, sem introduzir uma segunda identidade cromática.

| Token | Valor | Uso |
|---|---|---|
| Ink | `#040101` | Fundo principal |
| Ink soft | `#0D0B0B` | Alternância entre seções |
| Ink raised | `#141111` | Superfícies de formulário e demonstrações |
| Red | `#650A0B` | Vermelho institucional |
| Red signal | `#9A0101` | CTA, foco e detalhes prioritários |
| Red soft | `#C66B6D` | Ênfase tipográfica sobre fundo escuro |
| Steel | `#909595` | Metadados e linhas auxiliares |
| Text | `#F1EFEC` | Texto principal |
| Text muted | `#B4B6B3` | Texto secundário |
| Text dim | `#8E9492` | Legendas e informações de baixa prioridade |
| Line | `rgba(144,149,149,.24)` | Divisores discretos |

**Regras de cor:** vermelho é reservado a ações, foco visual e pequenos marcadores. Não usar vermelho como fundo dominante de grandes seções consecutivas. Não adicionar gradientes, brilhos neon ou cores decorativas.

## 3. Tipografia

Usar duas famílias, com funções distintas:

- **Manrope:** títulos, texto corrido, navegação, botões e interface.
- **IBM Plex Mono:** etiquetas editoriais, numeração, metadados, microtextos e detalhes técnicos.

| Papel | Tamanho de referência | Peso | Altura de linha | Tracking |
|---|---:|---:|---:|---:|
| Hero | 64–90 px | 500 | 0.92–1.00 | -0.07em |
| Título de seção | 38–58 px | 500 | 1.02–1.10 | -0.055em |
| Título de item | 20–28 px | 500 | 1.15–1.25 | -0.035em |
| Corpo | 15–16 px | 400 | 1.60–1.75 | normal |
| Corpo compacto | 12–14 px | 400 | 1.60–1.75 | normal |
| Etiqueta | 9–11 px | 400–500 | 1.35 | 0.10–0.15em |

Títulos devem ser compactos, mas não sacrificam legibilidade. Texto corrido mantém altura de linha confortável. Caixa alta é para sinalização e metadados, nunca para parágrafos inteiros.

## 4. Layout e ritmo

- Largura máxima do conteúdo: **1240 px**.
- Margem lateral: `clamp(22px, 6vw, 88px)`.
- Unidade-base de espaçamento: **4 px**.
- Espaçamento entre grandes seções: **88–128 px** em desktop.
- Espaçamento interno de grupos: **16–32 px**.
- Grelha editorial: colunas assimétricas quando houver uma razão clara; não centralizar tudo por padrão.
- Alinhamento: usar as mesmas guias laterais no cabeçalho, conteúdo e rodapé.

O espaço vazio separa ideias. Não preencher áreas apenas para deixar a página visualmente ocupada.

## 5. Componentes

### Cabeçalho
- Fundo sólido, sem blur.
- Altura aproximada de 82 px em desktop.
- Logo original e favicon oficial da ESCARLATO preservados.
- Navegação compacta, com estado atual claro.
- CTA como link de ação com divisor e acento vermelho; evitar botão em formato de cápsula.
- Abaixo de 760 px, menu recolhível com estado acessível via `aria-expanded`.

### Hero
- Título dominante e proposta de valor objetiva.
- Composição assimétrica de texto e demonstração visual.
- Uma prévia principal é suficiente; precisa estar identificada como estudo ou conceito quando não for trabalho real de cliente.
- CTA primário preenchido em vermelho institucional; CTA secundário discreto.

### Benefícios
- Lista ou colunas editoriais com ícones lineares simples.
- Divisores e numeração podem estruturar a leitura.
- Não transformar cada benefício em um cartão independente.

### Demonstrações e prévias de sites
- Mockups explicam formatos de entrega, não simulam clientes reais.
- Usar fundo neutro próprio da prévia, sem sombras exageradas.
- Manter rótulos como “Prévia conceitual” e “Layout ilustrativo” quando aplicável.
- Não publicar depoimentos, logos, métricas ou projetos fictícios como prova social.

### Formatos e investimento
- Preferir linhas editoriais a grids de cartões repetidos.
- Cada formato precisa mostrar identificação, nome, finalidade, escopo, faixa estimada e ação.
- O valor deve ser fácil de localizar e não competir com o nome do serviço.
- Manter explícito que faixas estimadas não equivalem a orçamento fechado.

### Formulários
- Campos sólidos, quadrados ou com raio máximo de 3 px.
- Borda fina e foco vermelho de alto contraste.
- Rótulos sempre visíveis; mensagens de validação claras.
- Não sugerir envio ou armazenamento quando os dados são tratados apenas no navegador.

### Rodapé
- Fundo escuro, colunas simples, links funcionais e divisor superior.
- Não criar links para redes sociais ou canais que não tenham sido fornecidos e confirmados.

## 6. Geometria, profundidade e movimento

- Raio padrão: 0–4 px. Não usar cápsulas como padrão.
- Sem glassmorphism, sombras decorativas ou gradientes de fundo.
- Profundidade por contraste entre superfícies e divisores, não por elevação artificial.
- Transições entre 160 e 220 ms, somente em ações perceptíveis (hover, foco, abertura do menu).
- Animação nunca deve esconder conteúdo ou atrasar a navegação.
- Respeitar `prefers-reduced-motion`.

## 7. Responsividade e acessibilidade

| Faixa | Comportamento |
|---|---|
| Acima de 1080 px | Composição completa e colunas assimétricas |
| 761–1080 px | Reduzir gaps e condensar colunas |
| Até 760 px | Navegação recolhível e seções em coluna |
| Até 560 px | Tipografia e prévias reduzidas; preços e listas em coluna |

- Alvos interativos com pelo menos 44 px de altura sempre que possível.
- Contraste legível em texto secundário e metadados.
- Foco visível para teclado.
- Usar HTML semântico, rótulos associados aos campos e estados ARIA corretos.
- Não depender apenas de cor para indicar estado.

## 8. Restrições do projeto

- Manter HTML, CSS e JavaScript puros.
- Não introduzir React, frameworks, bibliotecas visuais ou dependências apenas para reproduzir um efeito.
- Preservar a logo e o favicon oficiais existentes.
- Não inventar clientes, depoimentos, resultados, certificações ou canais de contato.
- Não alterar a paleta da marca sem decisão explícita.
- Evitar grids genéricos, excesso de cartões, ícones desnecessários, gradientes, blur e animações decorativas.
- Toda seção precisa ter um propósito comercial ou informativo identificável.

## 9. Critério de aprovação

Uma mudança só está pronta quando:
1. Mantém consistência com os tokens e regras deste documento.
2. Funciona em desktop e mobile.
3. Preserva navegação, formulários, acessibilidade e links.
4. Não apresenta dados fictícios como fatos.
5. Não introduz dependências ou efeitos sem necessidade.
