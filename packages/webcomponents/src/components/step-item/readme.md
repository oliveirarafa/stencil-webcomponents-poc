## Visão Geral

Para uma descrição detalhada, consulte a [documentação do GovBR-DS](https://www.gov.br/ds/components/step?tab=designer).

## Propriedades

| Propriedade  | Atributo       | Descrição                                                                                                                                                                           | Tipo                                           | Valor padrão |
| ------------ | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ------------ |
| `active`     | `active`       | Propriedade que define se o item Step está com estado ativo.                                                                                                                        | `boolean`                                      | `false`      |
| `brIconAria` | `br-icon-aria` | Propriedade Define o nome do ícone o texto de acessibilidade apresentando quando o tipo de conteúdo for o br-icon                                                                   | `string`                                       | `''`         |
| `brIconName` | `br-icon-name` | Propriedade Define o nome do ícone do componente BRIcon que será exibido como conteúdo do step item, propriedade funciona apenas quando o state contentType assume o valor br-icon. | `string`                                       | `''`         |
| `disabled`   | `disabled`     | Propriedade que define se o item Step está com estado desativado..                                                                                                                  | `boolean`                                      | `false`      |
| `highlight`  | `highlight`    | Propriedade que define o tipo de ícone de destaque exibido pelo item Step, com quatro opções disponíveis: "success", "info", "danger" e "warning".                                  | `"danger" \| "info" \| "success" \| "warning"` | ---          |
| `label`      | `label`        | Propriedade que define o conteúdo do texto auxiliar de realce do item de Step.                                                                                                      | `string`                                       | `''`         |

## Eventos

| Evento         | Descrição                                                                                                                                                                                                                                                                                                          | Tipo                |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| `brDidRender`  | Emite um evento após o componente ter sido carregado pela primeira vez. Utilize este evento para realizar ações que devem ocorrer antes que o componente seja renderizado ou atualizado. Consulte a documentação do [Stencil](https://stenciljs.com/docs/component-lifecycle#componentdidload) para mais detalhes. | `CustomEvent<void>` |
| `brWillRender` | Emite um evento após o componente ter sido carregado pela primeira vez. Utilize este evento para realizar ações que devem ocorrer antes que o componente seja renderizado ou atualizado. Consulte a documentação do [Stencil](https://stenciljs.com/docs/component-lifecycle#componentdidload) para mais detalhes. | `CustomEvent<void>` |

## Métodos

### `handleShowTimeLine(value: boolean, layout: any) => Promise<void>`

Método que define a orientação do stepItem e controla a exibição da linha do tempo após o componente.

#### Parâmetros

| Nome     | Tipo      | Descrição |
| -------- | --------- | --------- |
| `layout` | `any`     |           |
| `value`  | `boolean` |           |

#### Retorna

Tipo: `Promise<void>`



### `setContent(value: string) => Promise<void>`


Método disponibilizado via api do elemento que atribui o valor que irá ser exibido dentro do componente stepItem

#### Parâmetros

| Nome    | Tipo     | Descrição |
| ------- | -------- | --------- |
| `value` | `string` |           |

#### Retorna

Tipo: `Promise<void>`



### `setContentType(value: "default" | "br-icon" | "no-content" | "slotted") => Promise<void>`


Método disponibilizado via api do elemento que atribui o valor que irá definir o tipo de conteúdo apresentado dentro do componente stepItem

#### Parâmetros

| Nome    | Tipo                                                  | Descrição |
| ------- | ----------------------------------------------------- | --------- |
| `value` | `"default" \| "br-icon" \| "no-content" \| "slotted"` |           |

#### Retorna

Tipo: `Promise<void>`



### `setLabelPosition(value: "top" | "right" | "bottom" | "left") => Promise<void>`


Método disponibilizado via api do elemento que atribui o valor ao estado que define onde o label, o texto de destaque, irá ficar localizado

#### Parâmetros

| Nome    | Tipo                                     | Descrição |
| ------- | ---------------------------------------- | --------- |
| `value` | `"left" \| "top" \| "right" \| "bottom"` |           |

#### Retorna

Tipo: `Promise<void>`



### `setMode(value: "controller" | "step") => Promise<void>`


Método disponibilizado via api do elemento que atribui o valor que irá definir o modo como o componente irá se comportar e exibir seu estilo.

#### Parâmetros

| Nome    | Tipo                     | Descrição |
| ------- | ------------------------ | --------- |
| `value` | `"step" \| "controller"` |           |

#### Retorna

Tipo: `Promise<void>`



### `setStepItemPositionStatus(value: "first" | "middle" | "last") => Promise<void>`


Método disponibilizado via api do elemento que indica a posição do step item, ele serve para setar o state stepItemPositionStatus do componente

#### Parâmetros

| Nome    | Tipo                            | Descrição |
| ------- | ------------------------------- | --------- |
| `value` | `"first" \| "middle" \| "last"` |           |

#### Retorna

Tipo: `Promise<void>`




## Slots

| Slot                                                                                           | Descrição |
| ---------------------------------------------------------------------------------------------- | --------- |
| `"nomeado label-area: insere o conteúdo customizado dentro do botão que compõe o componente."` |           |



## Exemplos
## Dependências

### Depende de

- [br-icon](../icon)
- [br-button](../button)

### Gráfico
```mermaid
graph TD;
  br-step-item --Depende---> br-icon
  click br-icon "src/components/icon" "Link para a documentação do componente icon"
  class br-icon depComponent
  br-step-item --Depende---> br-button
  click br-button "src/components/button" "Link para a documentação do componente button"
  class br-button depComponent
  class br-step-item mainComponent
```

---
## Guia de Migração de Web Components de 1.x (em Vue) para 2.x (em Stencil)

Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit molestiae eaque nemo dolor adipisci eius quae, rem, tempore neque est veritatis maxime, iusto nostrum ab! Quo at deleniti atque voluptate!