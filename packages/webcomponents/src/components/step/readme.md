## Visão Geral

Para uma descrição detalhada, consulte a [documentação do GovBR-DS](https://www.gov.br/ds/components/step?tab=designer).

## Propriedades

| Propriedade       | Atributo           | Descrição                                                                                        | Tipo                                                  | Valor padrão   |
| ----------------- | ------------------ | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------- | -------------- |
| `contentType`     | `content-type`     |  Propriedade que define o tipo de conteúdo a ser exibido dentro do componente step  e stepItem   | `"br-icon" \| "default" \| "no-content" \| "slotted"` | `'default'`    |
| `initialStep`     | `initial-step`     |  define o passo que começará destacado                                                           | `string`                                              | `'0'`          |
| `labelPosition`   | `label-position`   |  Propriedade que  define a posição onde o texto de destaque,label, ficará localizado no stepItem | `"bottom" \| "left" \| "right" \| "top"`              | `'bottom'`     |
| `layout`          | `layout`           | propriedade responsável por definir a orientação do componente Step                              | `"horizontal" \| "vertical"`                          | `'horizontal'` |
| `mode`            | `mode`             |  Propriedade que define o tipo de comportamento que o componente Step deverá seguir              | `"controller" \| "step"`                              | `'step'`       |
| `progressionType` | `progression-type` |  Propriedade que define o tipo de progressão de etapas que o step vai executar                   | `"linear" \| "nonlinear"`                             | `'nonlinear'`  |

## Eventos

| Evento           | Descrição                                                                                                                                                                                                                                                                                                                                                                      | Tipo                |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| `brDidLoad`      | Emite um evento após o componente ter sido carregado pela primeira vez. Utilize este evento para realizar ações que devem ocorrer depois que o componente foi totalmente carregado. Consulte a documentação do [Stencil](https://stenciljs.com/docs/component-lifecycle#componentdidload) para mais detalhes.                                                                  | `CustomEvent<void>` |
| `brShouldUpdate` | Emite um evento para indicar se o componente deve ser atualizado ou não. Este evento é chamado antes de qualquer atualização do componente para decidir se a atualização deve prosseguir. Consulte a documentação do [Stencil](https://stenciljs.com/docs/component-lifecycle#componentshouldupdate) para mais detalhes.                                                       | `CustomEvent<void>` |
| `brWilLoad`      | Emite um evento antes do componente ser renderizado pela primeira vez, permitindo a preparação de dados ou inicializações necessárias. Utilize este evento para realizar ações que devem ocorrer depois que o componente foi totalmente carregado. Consulte a documentação do [Stencil](https://stenciljs.com/docs/component-lifecycle#componentdwillLoad) para mais detalhes. | `CustomEvent<void>` |

## Métodos

### `BackToPreviousStep() => Promise<void>`


Método disponibilizado via API do elemento que controla o componente Step, responsável por retornar ao passo anterior e atualizar o valor do estado activeStep

#### Retorna

Tipo: `Promise<void>`



### `GetActiveStep() => Promise<number>`


Método disponibilizado via API do elemento que permite a um componente externo obter a etapa com o estado ativo do componente Step.

#### Retorna

Tipo: `Promise<number>`



### `ProceedToNextStep() => Promise<void>`


Método disponibilizado via API do elemento que controla o componente Step, responsável por avançar para o próximo passo e atualizar o valor do estado activeStep

#### Retorna

Tipo: `Promise<void>`



### `StepValidation(validationStatus: "success" | "info" | "danger" | "warning") => Promise<void>`


Método disponibilizado via API do elemento que integra um componente externo ao componente Step, permitindo sinalizar validações ou destacar a etapa com estado ativo.

#### Parâmetros

| Nome               | Tipo                                           | Descrição |
| ------------------ | ---------------------------------------------- | --------- |
| `validationStatus` | `"success" \| "info" \| "warning" \| "danger"` |           |

#### Retorna

Tipo: `Promise<void>`




## Slots

| Slot        | Descrição                                                                                                                                                                                                                                                                                 |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `"default"` | Slot que abriga o componente step-item. Este slot tem a particularidade de aceitar somente o componente step-item em sua composição. Caso outro elemento ou componente seja incluído dentro dele, o componente Step não será renderizado, e uma mensagem de erro será exibida no console. |



## Exemplos
```html
<div class="br-divider mb-2x"></div>
<div class="d-flex justify-content-evenly mt-5 p-4" style="flex-direction: column">
  <h4>default</h4>
  <br-step layout="horizontal" mode="step" timeline progression-type="linear">
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
  </br-step>
  <h4>no-content</h4>
  <br-step layout="horizontal" mode="step" content-type="no-content" timeline>
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
  </br-step>
  <h4>br-icon</h4>
  <br-step layout="horizontal" mode="step" content-type="br-icon" timeline>
    <br-step-item br-icon-aria="explicação do passo com icone" br-icon-name="fa-lock"></br-step-item>
    <br-step-item br-icon-aria="explicação do passo com icone" br-icon-name="fa-truck"></br-step-item>
    <br-step-item br-icon-aria="explicação do passo com icone" br-icon-name="fa-credit-card"></br-step-item>
    <br-step-item br-icon-aria="explicação do passo com icone" br-icon-name="fa-check"></br-step-item>
  </br-step>
  <h4>slotted</h4>
  <br-step layout="horizontal" mode="step" content-type="slotted" timeline>
    <br-step-item> <span slot="content-area"> teste </span> </br-step-item>
    <br-step-item> <span slot="content-area"> II </span> </br-step-item>
    <br-step-item> <span slot="content-area"> III </span> </br-step-item>
    <br-step-item> <span slot="content-area"> IV </span> </br-step-item>
  </br-step>
</div>
```
```html
<div class="br-divider mb-2x"></div>
<div class="d-flex justify-content-evenly mt-5 p-4" style="flex-direction: column">
  <h4>with label position bottom</h4>
  <br-step layout="horizontal" mode="step" timeline label-position="bottom">
    <br-step-item label="Indicador 1"></br-step-item>
    <br-step-item label="Indicador 2"></br-step-item>
    <br-step-item label="Indicador 3"></br-step-item>
    <br-step-item label="Indicador 4"></br-step-item>
  </br-step>

  <h4>with label position Top</h4>
  <br-step layout="horizontal" mode="step" timeline label-position="top">
    <br-step-item label="Indicador 1"></br-step-item>
    <br-step-item label="Indicador 2"></br-step-item>
    <br-step-item label="Indicador 3"></br-step-item>
    <br-step-item label="Indicador 4"></br-step-item>
  </br-step>

  <h4>with label position Right</h4>
  <br-step layout="horizontal" mode="step" timeline label-position="right">
    <br-step-item label="Indicador 1"></br-step-item>
    <br-step-item label="Indicador 2"></br-step-item>
    <br-step-item label="Indicador 3"></br-step-item>
    <br-step-item label="Indicador 4"></br-step-item>
  </br-step>

  <h4>with label position Left</h4>
  <br-step layout="horizontal" mode="step" timeline label-position="left">
    <br-step-item label="Indicador 1"></br-step-item>
    <br-step-item label="Indicador 2"></br-step-item>
    <br-step-item label="Indicador 3"></br-step-item>
    <br-step-item label="Indicador 4"></br-step-item>
  </br-step>

  <h4>with label position highlight</h4>
  <br-step layout="horizontal" mode="step" timeline label-position="bottom">
    <br-step-item label="Indicador 1" highlight="success"></br-step-item>
    <br-step-item label="Indicador 2" highlight="danger"></br-step-item>
    <br-step-item label="Indicador 3" highlight="info"></br-step-item>
    <br-step-item label="Indicador 4" highlight="warning"></br-step-item>
  </br-step>
</div>
```
```html
<div class="br-divider mb-2x"></div>
<div class="d-flex justify-content-evenly flex-column mt-5 p-4">
  <div class="d-flex flex-column"></div>
  <h4>Step mode</h4>
  <br-step layout="horizontal" mode="step">
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
  </br-step>
</div>
<div class="d-flex flex-column">
  <h4>Controller Mode</h4>
  <br-step layout="horizontal" mode="controller">
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
  </br-step>
</div>
```
```html
<div class="br-divider mb-2x"></div>
<div class="d-flex justify-content-evenly mt-5 p-4" style="flex-direction: column">
  <div style="display: flex; flex-direction: column">
    <h4>Linear</h4>
    <br-step id="linear" layout="horizontal" mode="step" timeline progression-type="linear">
      <br-step-item></br-step-item>
      <br-step-item></br-step-item>
      <br-step-item></br-step-item>
      <br-step-item></br-step-item>
    </br-step>
    <div class="d-flex">
      <br-button id="prev" emphasis="primary"> Previous </br-button>
      <br-button id="next" emphasis="primary" class="ml-2"> Next </br-button>
    </div>
  </div>
  <h4>NonLinear</h4>
  <br-step layout="horizontal" mode="step" timeline>
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
    <br-step-item></br-step-item>
  </br-step>
</div>
```
```html
<div class="br-divider mb-2x"></div>
<div class="d-flex justify-content-start mt-5 p-4 flex-column">
  <div class="d-flex flex-row">
    <div class="d-flex flex-column flex-fill">
      <h4> without label </h4>
      <br-step layout="vertical" content-type="no-content" mode="step"> 
        <br-step-item ></br-step-item>
        <br-step-item ></br-step-item>
        <br-step-item ></br-step-item>
        <br-step-item ></br-step-item>
      </br-step>
    </div>
    <div class="d-flex flex-column flex-fill">
      <h4> Label bottom </h4>
      <br-step layout="vertical" mode="step" label-position="bottom" initial-step="10"> 
        <br-step-item label="Indicador 1"></br-step-item>
        <br-step-item label="Indicador 1"></br-step-item>
        <br-step-item label="Indicador 1"></br-step-item>
        <br-step-item label="Indicador 1"></br-step-item>
      </br-step>
    </div>
    <div class="d-flex flex-column flex-fill">
      <h4> Label top </h4>
      <br-step layout="vertical" mode="step" label-position="top"> 
        <br-step-item label="Indicador 1"></br-step-item>
        <br-step-item label="Indicador 1"></br-step-item>
        <br-step-item label="Indicador 1"></br-step-item>
        <br-step-item label="Indicador 1"></br-step-item>
      </br-step>
    </div>
    <div class="d-flex flex-column flex-fill">
      <h4> Label right </h4>
      <br-step layout="vertical" mode="step" label-position="right"> 
        <br-step-item label="Indicador 1"></br-step-item>
        <br-step-item label="Indicador 1"></br-step-item>
        <br-step-item label="Indicador 1"></br-step-item>
        <br-step-item label="Indicador 1"></br-step-item>
      </br-step>
    </div>
    <div class="d-flex flex-column flex-fill">
      <h4> Label left </h4>
      <br-step layout="vertical" mode="step" label-position="left"> 
        <br-step-item label="Indicador 1"></br-step-item>
        <br-step-item label="Indicador 1"></br-step-item>
        <br-step-item label="Indicador 1"></br-step-item>
        <br-step-item label="Indicador 1"></br-step-item>
      </br-step>
    </div>
  </div>
  <div class="d-flex flex-row">
    <div class="d-flex flex-column">
      <h4> without label  </h4>
      <br-step layout="vertical" mode="step" content-type="no-content" timeline> 
        <br-step-item highlight="success" ></br-step-item>
        <br-step-item highlight="warning"  ></br-step-item>
        <br-step-item highlight="danger"  ></br-step-item>
        <br-step-item highlight="info"  ></br-step-item>
      </br-step>
    </div>
  
    <div class="d-flex flex-column">
      <h4> Label left and highlight </h4>
      <br-step layout="vertical" mode="step" label-position="left" timeline> 
        <br-step-item label="Indicador 1"  highlight="warning"></br-step-item>
        <br-step-item label="Indicador 1"  highlight="danger"></br-step-item>
        <br-step-item label="Indicador 1"  highlight="info"></br-step-item>
        <br-step-item label="Indicador 1 " highlight="success"></br-step-item>
      </br-step>
    </div>

  </div>
</div>
<div class="d-flex justify-content-start mt-5 p-4 "  style="flex-direction: row;"></div>```

---
## Guia de Migração de Web Components de 1.x (em Vue) para 2.x (em Stencil)

Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit molestiae eaque nemo dolor adipisci eius quae, rem, tempore neque est veritatis maxime, iusto nostrum ab! Quo at deleniti atque voluptate!