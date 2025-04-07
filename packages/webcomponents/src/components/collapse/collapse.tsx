import { AttachInternals, Component, Element, Event, EventEmitter, h, Host, Method, Prop } from '@stencil/core'
// import { CssClassMap } from '../../utils/interfaces'

/**
 * O componente `br-collapse` pode ser utilizado em dois cenários principais: collapse simples ou accordion.
 *
 * - Collapse simples: Cada instância funciona de forma independente, permitindo abrir ou fechar o conteúdo conforme necessário, sem impactar outros componentes na página.
 * - Accordion: Quando configurado com a propriedade `accordionGroup`, múltiplos componentes `br-collapse` são agrupados. Nesse caso, apenas um item pode estar expandido por vez. Ao abrir um novo item, o anteriormente expandido será automaticamente fechado.
 *
 * @slot default - O conteúdo expansível mostrado/ocultado dinamicamente.
 * @slot trigger - Permite personalizar o conteúdo do acionador (texto, imagens, etc.).
 */
@Component({
  tag: 'br-collapse',
  styleUrl: 'collapse.scss',
  shadow: true,
  formAssociated: true,
})
export class Collapse {
  /**
   * Referência ao elemento host do componente.
   * Utilize esta propriedade para acessar e manipular o elemento do DOM associado ao componente.
   */
  @Element() el: HTMLBrCollapseElement

  @AttachInternals() elementInternals: ElementInternals

  /**
   * Identificador único.
   * Caso não seja fornecido, um ID gerado automaticamente será usado.
   */
  @Prop({ reflect: true }) readonly customId: string = `br-collapse-${collapseId++}`

  /** Define se o item está inicialmente aberto */
  @Prop({ reflect: true, mutable: true }) open: boolean = false

  /** Define se o collapse faz parte de um accordion */
  @Prop() accordionGroup?: string

  /** Classe CSS para o ícone de expansão */
  @Prop() iconToShow: string = 'fa6-solid:chevron-down'

  /** Classe CSS para o ícone de recolhimento */
  @Prop() iconToHide: string = 'fa6-solid:chevron-up'

  /** Define a posição do ícone: 'left' ou 'right' */
  @Prop() iconPosition: 'left' | 'right' = 'right'

  /** Evento emitido ao expandir */
  @Event() brDidOpen: EventEmitter<{ id: string }>

  /** Evento emitido ao recolher */
  @Event() brDidClose: EventEmitter<{ id: string }>

  componentWillLoad() {
    this.syncDetailsWithOpen()
  }

  private syncDetailsWithOpen() {
    const details = this.el.shadowRoot?.querySelector('details')
    if (details !== null) {
      details.open = this.open
    }
  }

  private handleCollapse = (event: Event) => {
    const details = event.target as HTMLDetailsElement
    const isOpen = details.open

    if (this.accordionGroup && isOpen) {
      const allItems = document.querySelectorAll(`br-collapse[accordion-group="${this.accordionGroup}"]`)
      allItems.forEach((item) => {
        if (item !== this.el) {
          ;(item as HTMLBrCollapseElement).closeCollapse()
        }
      })
    }
    this.open = isOpen
    if (this.open) {
      this.brDidOpen.emit({ id: this.customId })
    } else {
      this.brDidClose.emit({ id: this.customId })
    }
  }

  /** Método público para abrir */
  @Method()
  async openCollapse() {
    this.open = true
    this.syncDetailsWithOpen()
    this.brDidOpen.emit({ id: this.customId })
  }

  /** Método público para fechar */
  @Method()
  async closeCollapse() {
    this.open = false
    this.syncDetailsWithOpen()
    this.brDidClose.emit({ id: this.customId })
  }

  private renderIcon() {
    return <br-icon icon-name={this.open ? this.iconToHide : this.iconToShow}></br-icon>
  }

  render() {
    const itemCount = this.el.querySelectorAll('br-item').length

    return (
      <Host>
        <details class="br-collapse" open={this.open} onToggle={this.handleCollapse} id={this.customId}>
          <summary
            class="trigger"
            role="button"
            aria-expanded={String(this.open)}
            aria-controls={`content-${this.customId}`}
            aria-labelledby={`label-${this.customId}`}
            tabindex="0"
            aria-live="polite"
          >
            {this.iconPosition === 'left' && this.renderIcon()}
            <div class="trigger-content" id={`label-${this.customId}`}>
              <slot name="trigger"></slot>
            </div>
            {this.iconPosition === 'right' && this.renderIcon()}
          </summary>

          <div
            class="content"
            id={`content-${this.customId}`}
            aria-live="polite"
            aria-labelledby={`label-${this.customId}`}
          >
            {this.open && itemCount > 0 && (
              <div class="visually-hidden">
                {itemCount} {itemCount === 1 ? 'item' : 'itens'} na lista
              </div>
            )}
            <slot></slot>
          </div>
        </details>
      </Host>
    )
  }
}

let collapseId = 0
