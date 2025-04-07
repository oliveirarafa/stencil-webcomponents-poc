import { newSpecPage } from '@stencil/core/testing'
import { Divider } from '../divider'

describe('br-divider', () => {
  it('deve permitir a mudança de orientação para vertical', async () => {
    const page = await newSpecPage({
      components: [Divider],
      html: `<br-divider orientation="vertical"></br-divider>`,
    })

    expect(page.root.shadowRoot.querySelector('hr')).toHaveClass('vertical')
  })

  it('deve aplicar a classe de linha tracejada (dashed)', async () => {
    const page = await newSpecPage({
      components: [Divider],
      html: `<br-divider border-style="dashed"></br-divider>`,
    })

    expect(page.root.shadowRoot.querySelector('hr')).toHaveClass('dashed')
  })

  it('deve suportar diferentes espessuras de linha', async () => {
    const page = await newSpecPage({
      components: [Divider],
      html: `<br-divider thickness="large"></br-divider>`,
    })

    expect(page.root.shadowRoot.querySelector('hr')).toHaveClass('large')
  })

  it('deve ativar o modo escuro corretamente', async () => {
    const page = await newSpecPage({
      components: [Divider],
      html: `<br-divider is-dark-mode></br-divider>`,
    })

    expect(page.root.shadowRoot.querySelector('hr')).toHaveClass('dark-mode')
  })

  it('deve renderizar o slot quando há conteúdo', async () => {
    const page = await newSpecPage({
      components: [Divider],
      html: `<br-divider>Texto no divisor</br-divider>`,
    })

    expect(page.root.shadowRoot.querySelector('div')).toHaveClass('br-divider')
    expect(page.root.shadowRoot.querySelector('slot')).not.toBeNull()
  })

  it('deve definir corretamente a propriedade color', async () => {
    const page = await newSpecPage({
      components: [Divider],
      html: `<br-divider color="red"></br-divider>`,
    })

    expect(page.root.style.getPropertyValue('--border-color')).toBe('red')
  })

  it('deve aplicar corretamente a propriedade bleed', async () => {
    const page = await newSpecPage({
      components: [Divider],
      html: `<br-divider bleed="true"></br-divider>`,
    })

    const divider = page.root.shadowRoot.querySelector('.br-divider')

    expect(divider).not.toBeNull()
    expect(divider.getAttribute('style')).toContain('margin-left')
    expect(divider.getAttribute('style')).toContain('margin-right')
  })
})
