## Guia de Migração de Web Components de 1.x (em Vue) para 2.x (em Stencil)

## Nomes de Propriedades

| **Propriedade Vue**    | **Propriedade Stencil** | **Descrição**                                                                       | **Tipo**  | **Padrão**                 |
| ---------------------- | ----------------------- | ----------------------------------------------------------------------------------- | --------- | -------------------------- |
| `title`                | —                       | Título do collapse (não mais usado; utilize slots para customização)                | `string`  | `""`                       |
| `showIcon`             | —                       | Determina se o ícone deve ser exibido. Na nova versão, o ícone sempre será exibido. | `boolean` | `false`                    |
| `collapsed`            | `open`                  | Indica se o componente está expandido.                                              | `boolean` | `false`                    |
| `nameIconCollapsed`    | `iconToHide`            | Classe CSS do ícone para estado recolhido                                           | `string`  | `"fa6-solid:chevron-up"`   |
| `nameIconNotCollapsed` | `iconToShow`            | Classe CSS do ícone para estado expandido                                           | `string`  | `"fa6-solid:chevron-down"` |
| —                      | `iconPosition`          | Determina a posição do ícone (‘left’ ou ‘right’)                                    | `string`  | `"right"`                  |
| `id`                   | `customId`              | Identificador exclusivo, gerado automaticamente.                                    | `string`  | `"br-collapse-{id}"`       |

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
