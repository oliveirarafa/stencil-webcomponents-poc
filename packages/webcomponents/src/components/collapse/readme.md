## Visão Geral

O componente `br-collapse` pode ser utilizado em dois cenários principais: collapse simples ou accordion.

- Collapse simples: Cada instância funciona de forma independente, permitindo abrir ou fechar o conteúdo conforme necessário, sem impactar outros componentes na página.
- Accordion: Quando configurado com a propriedade `accordionGroup`, múltiplos componentes `br-collapse` são agrupados. Nesse caso, apenas um item pode estar expandido por vez. Ao abrir um novo item, o anteriormente expandido será automaticamente fechado.

## Propriedades

| Propriedade      | Atributo          | Descrição                                                                              | Tipo                | Valor padrão                      |
| ---------------- | ----------------- | -------------------------------------------------------------------------------------- | ------------------- | --------------------------------- |
| `accordionGroup` | `accordion-group` | Define se o collapse faz parte de um accordion                                         | `string`            | ---                               |
| `customId`       | `custom-id`       | Identificador único. Caso não seja fornecido, um ID gerado automaticamente será usado. | `string`            | ```br-collapse-${collapseId++}``` |
| `iconPosition`   | `icon-position`   | Define a posição do ícone: 'left' ou 'right'                                           | `"left" \| "right"` | `'right'`                         |
| `iconToHide`     | `icon-to-hide`    | Classe CSS para o ícone de recolhimento                                                | `string`            | `'fa6-solid:chevron-up'`          |
| `iconToShow`     | `icon-to-show`    | Classe CSS para o ícone de expansão                                                    | `string`            | `'fa6-solid:chevron-down'`        |
| `open`           | `open`            | Define se o item está inicialmente aberto                                              | `boolean`           | `false`                           |

## Eventos

| Evento       | Descrição                  | Tipo                           |
| ------------ | -------------------------- | ------------------------------ |
| `brDidClose` | Evento emitido ao recolher | `CustomEvent<{ id: string; }>` |
| `brDidOpen`  | Evento emitido ao expandir | `CustomEvent<{ id: string; }>` |

## Métodos

### `closeCollapse() => Promise<void>`

Método público para fechar

#### Retorna

Tipo: `Promise<void>`



### `openCollapse() => Promise<void>`

Método público para abrir

#### Retorna

Tipo: `Promise<void>`




## Slots

| Slot        | Descrição                                                            |
| ----------- | -------------------------------------------------------------------- |
| `"default"` | O conteúdo expansível mostrado/ocultado dinamicamente.               |
| `"trigger"` | Permite personalizar o conteúdo do acionador (texto, imagens, etc.). |



## Exemplos
```html
<div class="d-flex flex-wrap justify-content-evenly mt-5 p-4">
  <div class="br-list">
    <br-collapse accordion-group="group-01">
      <span slot="trigger">Rótulo 01</span>
      <br-item>
        <br-icon slot="start" icon-name="fa6-solid:heart-pulse"></br-icon>
        Sub-item
      </br-item>
      <br-item>
        <br-icon slot="start" icon-name="fa6-solid:heart-pulse"></br-icon>
        Sub-item
      </br-item>
    </br-collapse>

    <br-collapse accordion-group="group-01">
      <span slot="trigger">Rótulo 02</span>
      <br-item>
        <br-icon slot="start" icon-name="fa6-solid:heart-pulse"></br-icon>
        Sub-item
      </br-item>
      <br-item>
        <br-icon slot="start" icon-name="fa6-solid:heart-pulse"></br-icon>
        Sub-item
      </br-item>
    </br-collapse>
  </div>
</div>
```
```html
<div class="d-flex flex-wrap justify-content-evenly mt-5 p-4">
  <br-collapse icon-to-hide="fa6-solid:minus" icon-to-show="fa6-solid:plus">
    <span slot="trigger">TÍTULO COLLAPSE</span>
    <br-item density="medium">
      <br-icon slot="start" icon-name="fa6-solid:heart-pulse"></br-icon>
      Densidade padrão
    </br-item>
  </br-collapse>
</div>
```
```html
<div class="d-flex flex-wrap justify-content-evenly mt-5 p-4">
  <br-list>
    <br-collapse icon-position="left">
      <span slot="trigger">Rótulo 01</span>
      <br-item>
        <br-icon slot="start" icon-name="fa6-solid:heart-pulse"></br-icon>
        Sub-item
        <span slot="end">META</span>
      </br-item>
      <br-item>
        <br-icon slot="start" icon-name="fa6-solid:heart-pulse"></br-icon>
        Sub-item
        <span slot="end">META</span>
      </br-item>
    </br-collapse>

    <br-collapse icon-position="left">
      <span slot="trigger">Rótulo 02</span>
      <br-item>
        <br-icon slot="start" icon-name="fa6-solid:heart-pulse"></br-icon>
        Sub-item
        <span slot="end">META</span>
      </br-item>
      <br-item>
        <br-icon slot="start" icon-name="fa6-solid:heart-pulse"></br-icon>
        Sub-item
        <span slot="end">META</span>
      </br-item>
    </br-collapse>
  </br-list>
</div>
```
```html
<div class="d-flex flex-wrap justify-content-evenly mt-5 p-4">
  <br-collapse icon-to-hide="fa6-solid:minus" icon-to-show="fa6-solid:plus">
    <span slot="trigger">TÍTULO COLLAPSE</span>
    <br-item density="medium">
      <br-icon slot="start" icon-name="fa6-solid:heart-pulse"></br-icon>
      Densidade padrão
    </br-item>
  </br-collapse>
</div>
```
```html
<div class="d-flex flex-wrap justify-content-evenly mt-5 p-4">
  <br-collapse icon-position="left">
    <div slot="trigger" class="row">
      <div class="col-3">
        <br-checkbox id="check-line-1" aria-label="Selecionar linha 1"></br-checkbox>
      </div>
      <div class="col-2">Linha 1 coluna 1</div>
      <div class="col-2">Linha 1 coluna 2</div>
      <div class="col-2">Linha 1 coluna 3</div>
    </div>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer ultricies aliquet lacinia. Vestibulum in interdum
    eros. Donec vel tempus diam. Aenean pulvinar mattis nisi in laoreet. Integer felis mi, vehicula sed pretium sit
    amet, pellentesque vel nisl. Curabitur metus ante, pellentesque in lectus a, sagittis imperdiet mi.
  </br-collapse>
</div>
```
## Dependências

### Depende de

- [br-icon](../icon)

### Gráfico
```mermaid
graph TD;
  br-collapse --Depende---> br-icon
  click br-icon "src/components/icon" "Link para a documentação do componente icon"
  class br-icon depComponent
  class br-collapse mainComponent
```

---
## Guia de Migração de Web Components de 1.x (em Vue) para 2.x (em Stencil)

## Nomes de Propriedades

| **Propriedade Vue**    | **Propriedade Stencil** | **Descrição**                                                                       | **Tipo**  | **Padrão**                 |
| ---------------------- | ----------------------- | ----------------------------------------------------------------------------------- | --------- | -------------------------- |
| —                      | `iconPosition`          | Determina a posição do ícone (‘left’ ou ‘right’)                                    | `string`  | `"right"`                  |
| `collapsed`            | `open`                  | Indica se o componente está expandido.                                              | `boolean` | `false`                    |
| `id`                   | `customId`              | Identificador exclusivo, gerado automaticamente.                                    | `string`  | `"br-collapse-{id}"`       |
| `nameIconCollapsed`    | `iconToHide`            | Classe CSS do ícone para estado recolhido                                           | `string`  | `"fa6-solid:chevron-up"`   |
| `nameIconNotCollapsed` | `iconToShow`            | Classe CSS do ícone para estado expandido                                           | `string`  | `"fa6-solid:chevron-down"` |
| `showIcon`             | —                       | Determina se o ícone deve ser exibido. Na nova versão, o ícone sempre será exibido. | `boolean` | `false`                    |
| `title`                | —                       | Título do collapse (não mais usado; utilize slots para customização)                | `string`  | `""`                       |

---

## Uso de Slots

### Versão Antiga

- **`default`**: Conteúdo interno do collapse (obrigatório).

**Exemplo:**

```html
<br-collapse title="Meu Collapse">
  <p>Conteúdo interno</p>
</br-collapse>
```

### Versão Nova

- **`trigger`**: Customiza o conteúdo do acionador do collapse.
- **`default`**: Conteúdo interno mostrado/ocultado dinamicamente.

**Exemplo:**

```html
<br-collapse>
  <div slot="trigger">Meu Título Personalizado</div>
  <p>Conteúdo interno</p>
</br-collapse>
```

---

## Uso de Eventos

| **Versão Antiga** | **Versão Nova**          | **Descrição**                                                |
| ----------------- | ------------------------ | ------------------------------------------------------------ |
| `toggle-collapse` | `brDidOpen`/`brDidClose` | Emitido ao expandir (`brDidOpen`) ou recolher (`brDidClose`) |

**Exemplo com Eventos na Versão Nova:**

```javascript
const collapse = document.querySelector('br-collapse')
collapse.addEventListener('brDidOpen', (event) => {
  console.log('Collapse aberto:', event.detail.id)
})
collapse.addEventListener('brDidClose', (event) => {
  console.log('Collapse fechado:', event.detail.id)
})
```

---

## Considerações de Design

- **Personalização do ícone:** Agora é possível controlar a posição do ícone (‘left’ ou ‘right’) através da propriedade `iconPosition`.
- **Flexibilidade:** Títulos e ícones são definidos usando slots, proporcionando maior controle sobre o layout.

---

## Exemplo Comparativo

### Versão 1.0

```html
<br-collapse title="Meu Collapse" show-icon name-icon-collapsed="chevron-up" name-icon-not-collapsed="chevron-down">
  <p>Conteúdo interno</p>
</br-collapse>
```

### Versão 2.0

```html
<br-collapse icon-to-show="fa6-solid:plus" icon-to-hide="fa6-solid:minus" icon-position="left">
  <div slot="trigger">Meu Título</div>
  <p>Conteúdo interno</p>
</br-collapse>
```