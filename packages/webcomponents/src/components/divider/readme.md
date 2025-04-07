## Visão Geral

Para uma descrição detalhada, consulte a [documentação do GovBR-DS](https://www.gov.br/ds/components/divider?tab=designer).

## Propriedades

| Propriedade   | Atributo       | Descrição                                                       | Tipo                             | Valor padrão                    |
| ------------- | -------------- | --------------------------------------------------------------- | -------------------------------- | ------------------------------- |
| `align`       | `align`        | Alinhamento do texto do divider                                 | `"center" \| "left" \| "right"`  | ---                             |
| `bleed`       | `bleed`        | Define se o divider deve ocupar toda a largura do container pai | `boolean`                        | `false`                         |
| `borderStyle` | `border-style` | Modifica o estilo da linha                                      | `"dashed" \| "solid"`            | `'solid'`                       |
| `color`       | `color`        | Define a cor da linha                                           | `string`                         | `''`                            |
| `customId`    | `custom-id`    | Identificador único                                             | `string`                         | ```br-divider-${dividerId++}``` |
| `isDarkMode`  | `is-dark-mode` | Ativa o modo escuro                                             | `boolean`                        | `false`                         |
| `orientation` | `orientation`  | Define a orientação                                             | `"horizontal" \| "vertical"`     | `'horizontal'`                  |
| `thickness`   | `thickness`    | Modifica a espessura da linha                                   | `"large" \| "medium" \| "small"` | `'small'`                       |



## Slots

| Slot        | Descrição                                                                                                        |
| ----------- | ---------------------------------------------------------------------------------------------------------------- |
| `"default"` | Conteúdo opcional que pode ser exibido dentro do divisor, como texto, ícones ou outros elementos personalizados. |



## Exemplos
```html
<div class="panel">
  <div class="container mt-3" id="container1">
    <p>
      Exemplo de um Divider que se estende por toda a largura do container pai ou da tela, ultrapassando os espaçamentos
      (padding):
    </p>
    <br-divider bleed></br-divider>
  </div>
</div>
```
```html
<div class="d-flex flex-wrap justify-content-evenly mt-5 p-4">
  <div class="row">
    <div class="col">
      <p>O divider com estilo de borda sólida (solid) cria uma linha contínua e consistente.</p>
      <br-divider border-style="solid" class="my-3"></br-divider>
      <p>Este estilo é a opção padrão e mais utilizada.</p>
    </div>
  </div>
  <div class="row">
    <div class="col">
      <p>O divider com estilo de borda tracejada (dashed) traz um visual diferenciado.</p>
      <br-divider border-style="dashed" class="my-3"></br-divider>
      <p>Este estilo cria uma distinção visual em relação aos dividers padrão da interface.</p>
    </div>
  </div>
</div>
```
```html
<div class="d-flex flex-wrap justify-content-evenly mt-5 p-4">
  <div class="row p-3">
    <div class="col">
      <p>O componente divider permite criar separações visuais entre diferentes seções de conteúdo em uma página.</p>
      <br-divider color="#ff0000" class="my-3"></br-divider>
      <p>Este é um divider horizontal com cor vermelha, usando a espessura padrão (small).</p>
    </div>

    <div class="col">
      <p>
        O divider pode ser personalizado com diferentes cores para atender às necessidades visuais e de identidade do
        projeto.
      </p>
      <br-divider color="#00ff00" class="my-3"></br-divider>
      <p>Este divider verde demonstra como usar cores para melhor organização do conteúdo.</p>
    </div>

    <div class="col">
      <p>
        Divisores acessíveis devem incluir atributos aria-label que descrevam sua função e aparência para tecnologias
        assistivas.
      </p>
      <br-divider color="#0000ff" class="my-3"></br-divider>
      <p>
        Este divider azul demonstra o uso correto de atributos de acessibilidade, facilitando o entendimento de sua
        função.
      </p>
    </div>
  </div>
</div>
```
```html
<div class="d-flex flex-wrap justify-content-evenly mt-5 p-4">
  <div class="row p-3">
    <div class="col">
      <p>O componente divider é uma linha neutra que separa conteúdos, sessões ou temas afins.</p>
      <br-divider class="my-3"></br-divider>
      <p>Este é um exemplo do divider padrão com estilo solid e espessura small.</p>
    </div>
  </div>

  <div class="row">
    <div class="col">
      <div class="bg-secondary-07 text-secondary-01 p-3">
        <p>
          Em fundos escuros, o divider mantém sua funcionalidade de separação visual e seu contraste garante boa
          visibilidade.
        </p>
        <br-divider class="my-3" is-dark-mode></br-divider>
        <p>Este divider utiliza o modo escuro para adaptar-se ao fundo escuro.</p>
      </div>
    </div>
  </div>
</div>
```
```html
<div class="panel">
  <br-divider align="center">Conteúdo centralizado</br-divider>
  <br-divider align="right">Conteúdo alinhado à direita</br-divider>
  <br-divider align="left">Conteúdo alinhado à esquerda</br-divider>
</div>
```
```html
<div class="d-flex flex-wrap justify-content-evenly mt-5 p-4">
  <div class="row p-3">
    <div class="col">
      <p>
        O divider com espessura pequena (small) é ideal para criar separações sutis entre conteúdos relacionados na
        mesma seção.
      </p>
      <br-divider thickness="small" class="my-3"></br-divider>
      <p>
        Os dividers devem ser usados quando os elementos não puderem ser separados por distanciamento (espaços vazios).
      </p>
    </div>

    <div class="col">
      <p>O divider com espessura média (medium) proporciona uma separação mais visível entre seções.</p>
      <br-divider thickness="medium" class="my-3"></br-divider>
      <p>Esta opção equilibra visibilidade e sutileza.</p>
    </div>

    <div class="col">
      <p>O divider com espessura grande (large) estabelece uma divisão forte entre seções distintas de conteúdo.</p>
      <br-divider thickness="large" class="my-3"></br-divider>
      <p>
        Lembre que os dividers devem ser visíveis em um layout, porém não devem “destoar” chamando mais atenção que o
        próprio conteúdo.
      </p>
    </div>
  </div>
</div>
```
```html
<div class="d-flex flex-wrap justify-content-evenly mt-5 p-4">
  <div class="p-3 mb-2">
    <p>O divider vertical é útil para criar separações entre elementos que estão dispostos lado a lado.</p>
    <br-divider orientation="vertical" class="mx-3"></br-divider>
    <p>
      Esta orientação é eficaz em layouts onde o espaço horizontal precisa ser dividido em seções distintas sem quebrar
      o fluxo de leitura.
    </p>
  </div>
  <div class="bg-secondary-07 text-secondary-01 p-3">
    <p>
      Em fundos escuros, o divider vertical mantém sua função de separação espacial e o contraste deve garantir que seja
      visível.
    </p>
    <br-divider orientation="vertical" is-dark-mode class="mx-3"></br-divider>
    <p>
      A combinação do modo escuro com a orientação vertical cria uma separação elegante que mantém a clareza
      organizacional do conteúdo.
    </p>
  </div>
</div>
```

---
## Guia de Migração de Web Components de 1.x (em Vue) para 2.x (em Stencil)

### Nomes de Propriedades

| **Propriedade Vue** | **Propriedade Stencil** | **Descrição**                                                                    | **Tipo**  | **Padrão**          |
| ------------------- | ----------------------- | -------------------------------------------------------------------------------- | --------- | ------------------- |
| —                   | `align`                 | Define o alinhamento do conteúdo do divider (`left`, `center`, `right`, `full`). | `string`  | `"full"`            |
| —                   | `bleed`                 | Permite que o divider ocupe toda a largura do container pai.                     | `boolean` | `false`             |
| —                   | `color`                 | Define a cor da linha do divisor.                                                | `string`  | `""`                |
| —                   | `customId`              | Identificador exclusivo gerado automaticamente.                                  | `string`  | `"br-divider-{id}"` |
| —                   | `isDarkMode`            | Ativa o modo escuro para o divider.                                              | `boolean` | `false`             |
| `dashed`            | `styleBorder`           | Define se a linha é contínua (`solid`) ou tracejada (`dashed`).                  | `string`  | `"solid"`           |
| `size`              | `lineWeight`            | Define a espessura da linha (`small`, `medium`, `large`).                        | `string`  | `"small"`           |
| `vertical`          | `orientation`           | Define a orientação do divisor (`horizontal` ou `vertical`).                     | `string`  | `"horizontal"`      |

---

## Uso de Slots

### Versão Antiga (Vue)

- Sem uso de slots
- Componente puramente estrutural, renderizando apenas uma linha horizontal ou vertical com base nas props fornecidas (vertical, size, dashed).

### Versão Nova (Stencil)

- Possui um slot default que permite inserir textos, ícones ou outros elementos.
- Se o slot estiver vazio, o componente renderiza um `<hr>` simples.

```html
<br-divider>
  <span>Texto no divisor</span>
</br-divider>
```