import { Component, Element, h, Host, Prop, State, Watch } from '@stencil/core'

/**
 * Para uma descrição detalhada, consulte a [documentação do GovBR-DS](https://www.gov.br/ds/components/divider?tab=designer).
 *
 * @slot default - Conteúdo opcional que pode ser exibido dentro do divisor, como texto, ícones ou outros elementos personalizados.
 */
@Component({
  tag: 'br-divider',
  styleUrl: 'divider.scss',
  shadow: true,
})
export class Divider {
  @Element() el: HTMLBrDividerElement

  /** Identificador único */
  @Prop({ reflect: true }) readonly customId: string = `br-divider-${dividerId++}`

  /** Define a orientação */
  @Prop({ reflect: true }) orientation: 'horizontal' | 'vertical' = 'horizontal'

  /** Modifica a espessura da linha */
  @Prop({ reflect: true }) thickness: 'small' | 'medium' | 'large' = 'small'

  /** Modifica o estilo da linha */
  @Prop({ reflect: true }) borderStyle: 'dashed' | 'solid' = 'solid'

  /** Ativa o modo escuro */
  @Prop({ reflect: true }) isDarkMode: boolean = false

  /** Define a cor da linha */
  @Prop({ reflect: true }) color: string = ''

  /** Alinhamento do texto do divider */
  @Prop() align: 'left' | 'center' | 'right'

  /** Define se o divider deve ocupar toda a largura do container pai */
  @Prop() bleed: boolean = false

  @State() slotDefault: boolean = false

  @Watch('color')
  updateColor() {
    this.el.style.setProperty('--border-color', this.color)
  }

  connectedCallback() {
    this.hasSlotContentDefault()
  }

  componentDidLoad() {
    if (this.orientation === 'vertical') {
      this.el.parentElement?.style.setProperty('display', 'flex')
    }
    if (this.bleed) {
      this.applyPaddingToChild()
      window.addEventListener('resize', this.applyPaddingToChild.bind(this))
    }
    this.updateColor()
  }

  disconnectedCallback() {
    if (this.bleed) {
      window.removeEventListener('resize', this.applyPaddingToChild.bind(this))
    }
  }

  private hasSlotContentDefault(): void {
    this.slotDefault = this.el.innerHTML.trim() !== ''
  }

  private getPaddingOfParent() {
    const parent = this.el.parentElement
    if (parent !== null) {
      const style = getComputedStyle(parent)
      return { paddingLeft: parseFloat(style.paddingLeft), paddingRight: parseFloat(style.paddingRight) }
    }
    return { paddingLeft: 0, paddingRight: 0 }
  }

  private applyPaddingToChild() {
    const { paddingLeft, paddingRight } = this.getPaddingOfParent()
    const child = this.el.shadowRoot?.querySelector('.br-divider')
    child.setAttribute('style', `margin-left: -${paddingLeft}px; margin-right: -${paddingRight * 2}px;`)
  }

  private getCssClassMap() {
    return `br-divider divider-${this.align} ${this.orientation} ${this.borderStyle} ${this.thickness} ${this.isDarkMode ? 'dark-mode' : ''}`
  }

  render() {
    return (
      <Host>
        {this.slotDefault ? (
          <div
            class={this.getCssClassMap()}
            role="separator"
            aria-orientation={this.orientation}
            aria-labelledby={this.customId}
          >
            <span id={this.customId}>
              <slot></slot>
            </span>
          </div>
        ) : (
          <hr class={this.getCssClassMap()} />
        )}
      </Host>
    )
  }
}

let dividerId = 0
