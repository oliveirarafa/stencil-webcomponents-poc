## Guia de Migração de Web Components de 1.x (em Vue) para 2.x (em Stencil)

### Nomes de Propriedades

| **Propriedade Vue** | **Propriedade Stencil** | **Descrição**                                                                    | **Tipo**  | **Padrão**          |
| ------------------- | ----------------------- | -------------------------------------------------------------------------------- | --------- | ------------------- |
| `vertical`          | `orientation`           | Define a orientação do divisor (`horizontal` ou `vertical`).                     | `string`  | `"horizontal"`      |
| `size`              | `lineWeight`            | Define a espessura da linha (`small`, `medium`, `large`).                        | `string`  | `"small"`           |
| `dashed`            | `styleBorder`           | Define se a linha é contínua (`solid`) ou tracejada (`dashed`).                  | `string`  | `"solid"`           |
| —                   | `align`                 | Define o alinhamento do conteúdo do divider (`left`, `center`, `right`, `full`). | `string`  | `"full"`            |
| —                   | `bleed`                 | Permite que o divider ocupe toda a largura do container pai.                     | `boolean` | `false`             |
| —                   | `isDarkMode`            | Ativa o modo escuro para o divider.                                              | `boolean` | `false`             |
| —                   | `color`                 | Define a cor da linha do divisor.                                                | `string`  | `""`                |
| —                   | `customId`              | Identificador exclusivo gerado automaticamente.                                  | `string`  | `"br-divider-{id}"` |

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
