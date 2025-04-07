import { newSpecPage } from '@stencil/core/testing'
import { Collapse } from '../collapse'

describe('br-collapse', () => {
  it('deve inicializar com as propriedades padrão', async () => {
    const page = await newSpecPage({
      components: [Collapse],
      html: /*html*/ `<br-collapse></br-collapse>`,
    })

    const ELEMENT_CSS_CLASS = 'br-collapse'
    const elementWithClass = page.root.shadowRoot.querySelector(`.${ELEMENT_CSS_CLASS}`)

    expect(elementWithClass).toBeTruthy()
    expect(elementWithClass).toHaveClass(ELEMENT_CSS_CLASS)
  })

  it('deve setar o estado open/expandido', async () => {
    const page = await newSpecPage({
      components: [Collapse],
      html: /*html*/ `<br-collapse open></br-collapse>`,
    })

    expect(page.root.open).toBeTruthy()
  })

  it('deve alternar o estado expandido', async () => {
    const page = await newSpecPage({
      components: [Collapse],
      html: /*html*/ `<br-collapse></br-collapse>`,
    })

    const collapse = page.rootInstance as Collapse
    expect(collapse.open).toBeFalsy()

    await collapse.openCollapse()
    expect(collapse.open).toBeTruthy()
  })

  it('deve emitir o evento brDidOpen quando o estado é modificado', async () => {
    const page = await newSpecPage({
      components: [Collapse],
      html: /*html*/ `<br-collapse></br-collapse>`,
    })

    const collapse = page.rootInstance as Collapse

    // Mock do método emit para capturar o valor emitido
    const brDidOpenSpy = jest.spyOn(collapse.brDidOpen, 'emit')

    await collapse.openCollapse()

    expect(brDidOpenSpy).toHaveBeenCalledTimes(1)
    expect(brDidOpenSpy).toHaveBeenCalledWith({ id: collapse.customId })
  })

  it('deve renderizar o conteúdo dentro do collapse', async () => {
    const page = await newSpecPage({
      components: [Collapse],
      html: /*html*/ `<br-collapse><div>Content</div></br-collapse>`,
    })

    expect(page.root.shadowRoot.innerHTML).toContain('<slot></slot>')
    expect(page.root.innerHTML).toContain('<div>Content</div>')
  })
})
