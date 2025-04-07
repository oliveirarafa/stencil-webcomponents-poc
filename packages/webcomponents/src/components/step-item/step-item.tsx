import {
  AttachInternals,
  Component,
  Element,
  Event,
  EventEmitter,
  h,
  Host,
  Method,
  Prop,
  State,
  Watch,
} from '@stencil/core'

import { CssClassMap } from '../../utils/interfaces'

/**
 * Para uma descrição detalhada, consulte a [documentação do GovBR-DS](https://www.gov.br/ds/components/step?tab=designer).
 *
 * @slot nomeado label-area: insere o conteúdo customizado dentro do botão que compõe o componente.
 */
@Component({
  tag: 'br-step-item',
  styleUrl: 'step-item.scss',
  shadow: true,
  formAssociated: true,
})
export class StepItem {
  /**
   * Referência ao elemento host do componente.
   * Utilize esta propriedade para acessar e manipular o elemento do DOM associado ao componente.
   */
  @Element() el: HTMLBrStepItemElement

  @AttachInternals() elementInternals: ElementInternals

  /**
   *  Propriedade que define o conteúdo do texto auxiliar de realce do item de Step.
   */
  @Prop({ reflect: true }) label: string = ''

  /**
   *  Propriedade que define o tipo de ícone de destaque exibido pelo item Step, com quatro opções disponíveis: "success", "info", "danger" e "warning".
   */
  @Prop({ reflect: true }) highlight?: 'success' | 'info' | 'danger' | 'warning'

  /**
   *  Propriedade que define se o item Step está com estado ativo.
   */
  @Prop({ reflect: true }) active: boolean = false

  /**
   *  Propriedade que define se o item Step está com estado desativado..
   */
  @Prop({ reflect: true }) disabled: boolean = false

  /**
   *  Propriedade Define o nome do ícone do componente BRIcon que será exibido como conteúdo do step item, propriedade funciona apenas quando o state contentType assume o valor br-icon.
   */
  @Prop({ reflect: true }) brIconName?: string = ''
  /**
   *  Propriedade Define o nome do ícone o texto de acessibilidade apresentando quando o tipo de conteúdo for o br-icon
   */

  @Prop({ reflect: true }) brIconAria: string = ''

  @State() showTimeLine: boolean = false
  @State() stepItemPositionStatus: 'first' | 'middle' | 'last' = 'first'
  @State() stepLayout: 'horizontal' | 'vertical' = 'horizontal'
  @State() labelPosition: 'top' | 'right' | 'bottom' | 'left' = 'bottom'
  @State() contentType: 'default' | 'br-icon' | 'no-content' | 'slotted' = 'default'
  @State() mode: 'controller' | 'step' = 'step'
  @State() content: string = ''
  @State() ariaLabelContent: string = ''

  /**
   * Emite um evento após o componente ter sido carregado pela primeira vez.
   * Utilize este evento para realizar ações que devem ocorrer antes que o componente seja renderizado ou atualizado.
   * Consulte a documentação do [Stencil](https://stenciljs.com/docs/component-lifecycle#componentdidload) para mais detalhes.
   */
  @Event() brWillRender: EventEmitter<void>
  componentWillRender() {
    let accessibilityContent = ''
    let activeItem = ''
    if (this.contentType === 'slotted') {
      const slotedContent = this.el.lastElementChild
      accessibilityContent =
        this.label !== ''
          ? `passo ${this.content} ${slotedContent.textContent} ${this.label} ${this.highLightAriaLabel[this.highlight]}`
          : `passo ${this.content} ${slotedContent.textContent} ${this.highLightAriaLabel[this.highlight]}`
      this.ariaLabelContent = accessibilityContent
      return
    }
    if (this.contentType === 'br-icon') {
      accessibilityContent =
        `passo  ${this.content} ` + this.brIconAria + this.label + this.highLightAriaLabel[this.highlight]
      activeItem = this.active === true ? accessibilityContent + ' selecionado' : accessibilityContent
      this.ariaLabelContent = activeItem
      return
    } else {
      accessibilityContent =
        this.label !== ''
          ? `passo ${this.content} ${this.label} ${this.highLightAriaLabel[this.highlight]}`
          : `passo ${this.content} ${this.highLightAriaLabel[this.highlight]}`
      activeItem = this.active === true ? accessibilityContent + ' selecionado' : accessibilityContent
      this.ariaLabelContent = activeItem
    }
  }

  /**
   * Emite um evento após o componente ter sido carregado pela primeira vez.
   * Utilize este evento para realizar ações que devem ocorrer antes que o componente seja renderizado ou atualizado.
   * Consulte a documentação do [Stencil](https://stenciljs.com/docs/component-lifecycle#componentdidload) para mais detalhes.
   */
  @Event() brDidRender: EventEmitter<void>
  componentDidRender() {
    const button = this.el.shadowRoot.getElementById('indicator-area').lastElementChild.shadowRoot
    if (button !== null) {
      button.lastElementChild.setAttribute('role', 'option')
      button.lastElementChild.setAttribute('aria-selected', `${this.active}`)
      button.lastElementChild.setAttribute('aria-label', this.ariaLabelContent)
    }
  }

  /**
   * Watch que observa o valor da propriedade active, e ao alterar seu valor este método altera o valor do campo de acessibilidade aria-selected
   */
  @Watch('active')
  watchItemIsActive(newValue: boolean, oldValue: boolean) {
    if (newValue !== oldValue) {
      const button = this.el.shadowRoot.getElementById('indicator-area').lastElementChild.shadowRoot
      if (button !== null) {
        button.lastElementChild.setAttribute('aria-selected', `${this.active}`)
      }
    }
  }

  /**
   *
   * Método disponibilizado via api do elemento que indica a posição do step item, ele serve para setar o state stepItemPositionStatus do componente
   */
  @Method()
  async setStepItemPositionStatus(value: 'first' | 'middle' | 'last') {
    this.stepItemPositionStatus = value
  }

  /**
   * Método que define a orientação do stepItem e controla a exibição da linha do tempo após o componente.
   */
  @Method()
  async handleShowTimeLine(value: boolean, layout) {
    this.showTimeLine = value
    this.stepLayout = layout
  }

  /**
   *
   * Método disponibilizado via api do elemento que atribui o valor ao estado que define onde o label, o texto de destaque, irá ficar localizado
   */
  @Method()
  async setLabelPosition(value: 'top' | 'right' | 'bottom' | 'left') {
    this.labelPosition = value
  }

  /**
   *
   * Método disponibilizado via api do elemento que atribui o valor que irá definir o tipo de conteúdo apresentado dentro do componente stepItem
   */
  @Method()
  async setContentType(value: 'default' | 'br-icon' | 'no-content' | 'slotted') {
    this.contentType = value
  }

  /**
   *
   * Método disponibilizado via api do elemento que atribui o valor que irá definir o modo como o componente irá se comportar e exibir seu estilo.
   */
  @Method()
  async setMode(value: 'controller' | 'step') {
    this.mode = value
  }
  /**
   *
   * Método disponibilizado via api do elemento que atribui o valor que irá ser exibido dentro do componente stepItem
   */
  @Method()
  async setContent(value: string) {
    this.content = value
  }

  private getStepContainerClassMap(): CssClassMap {
    return {
      'step-item-container-horizontal': this.stepLayout === 'horizontal',
      'step-item-container-vertical': this.stepLayout === 'vertical',
      last: this.stepItemPositionStatus == 'last',
      'label-top': this.labelPosition === 'top',
      'label-left': this.labelPosition === 'left',
      'label-right': this.labelPosition === 'right',
      'label-bottom': this.labelPosition === 'bottom' && this.label !== '',
      controller: this.mode === 'controller',
      'disabled-div': true,
    }
  }

  private getStepItemContentClassMap(): CssClassMap {
    return {
      'step-item-content': true,
      'label-bottom': this.labelPosition === 'bottom',
      'label-top': this.labelPosition === 'top',
      'label-left': this.labelPosition === 'left',
      'label-right': this.labelPosition === 'right',
      timeline: this.showTimeLine === true,
      middle: this.stepItemPositionStatus === 'middle',
      first: this.stepItemPositionStatus === 'first',
      controller: this.mode === 'controller',
    }
  }

  private getStepItemIndicatorAreaClassMap(): CssClassMap {
    return {
      'step-item-indicator-area': true,
    }
  }

  private getStepItemLabelAreaClassMap(): CssClassMap {
    return {
      'step-item-label-area': true,
      vertical: this.stepLayout === 'vertical',
      horizontal: this.stepLayout === 'horizontal',
      'label-bottom': this.labelPosition === 'bottom',
      'label-top': this.labelPosition === 'top',
      'label-left': this.labelPosition === 'left',
      'label-right': this.labelPosition === 'right',
      'no-label': this.label === '',
    }
  }

  private getHighlightClass(): CssClassMap {
    return {
      icon: true,
      success: this.highlight === 'success',
      info: this.highlight === 'info',
      warning: this.highlight === 'warning',
      danger: this.highlight === 'danger',
      'no-content': this.contentType === 'no-content',
    }
  }

  private getStepItemIndicatorClass(): CssClassMap {
    return {
      'step-button': true,
      controller: this.mode === 'controller',
      'disabled-host': this.disabled,
    }
  }

  private highLightAriaLabel = {
    success: 'passo completo',
    info: 'passo com item informativo',
    warning: 'passo com alerta',
    danger: 'passo com erro',
    undefined: '',
  }

  private IconsName = {
    success: 'fa-check',
    info: 'fa-info-circle',
    warning: 'fa-exclamation-triangle',
    danger: 'fa-times',
  }

  render() {
    return (
      <Host>
        <div id="item-container" class={this.getStepContainerClassMap()}>
          <div id="item-content" class={this.getStepItemContentClassMap()}>
            <div id="indicator-area" data-active={this.active} class={this.getStepItemIndicatorAreaClassMap()}>
              {this.mode === 'step' && this.highlight && (
                <div class={this.getHighlightClass()}>
                  <br-icon
                    icon-name={this.IconsName[this.highlight]}
                    class={`${this.highlight === 'warning' && 'warning-color'}`}
                  ></br-icon>
                </div>
              )}

              {this.mode === 'step' && (
                <br-button
                  shape="circle"
                  emphasis="secondary"
                  isActive={this.active}
                  class={this.getStepItemIndicatorClass()}
                >
                  {this.contentType === 'no-content' && ''}
                  {this.contentType === 'default' && this.content}
                  {this.contentType === 'br-icon' && (
                    <div>
                      <br-icon icon-name={this.brIconName} class={'content-type-br-icon'}></br-icon>
                    </div>
                  )}
                  {this.contentType === 'slotted' && <slot name={'content-area'}></slot>}
                </br-button>
              )}

              {this.mode === 'controller' && <button data-active={this.active} class={'mode-controller'}></button>}
            </div>
            <div id="label-area" class={this.getStepItemLabelAreaClassMap()}>
              <span> {this.label} </span>
            </div>
          </div>
        </div>
      </Host>
    )
  }
}
