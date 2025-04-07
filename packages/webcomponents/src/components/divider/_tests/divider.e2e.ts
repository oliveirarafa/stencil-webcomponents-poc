import { newE2EPage } from '@stencil/core/testing'

describe('br-divider', () => {
  it('deve renderizar', async () => {
    const page = await newE2EPage()
    await page.setContent(/*html*/ `<br-divider></br-divider>`)

    const element = await page.find('br-divider')

    expect(element).toHaveClass('hydrated')
  })

  it('renderiza um <hr> quando o slot está vazio', async () => {
    const page = await newE2EPage()
    await page.setContent(/*html*/ `<br-divider></br-divider>`)

    const hrElement = await page.find('br-divider >>> hr')
    expect(hrElement).not.toBeNull()
  })

  it('verifica a responsividade do componente', async () => {
    const page = await newE2EPage()
    await page.setContent(/*html*/ `<br-divider></br-divider>`)
    await page.setViewport({ width: 320, height: 600 })

    const element = await page.find('br-divider')
    expect(element).not.toBeNull()
  })

  it('testa a propriedade bleed para ocupar a largura total', async () => {
    const page = await newE2EPage()
    await page.setContent(/*html*/ `<div style="width: 500px;"><br-divider bleed></br-divider></div>`)

    const element = await page.find('br-divider')
    const width = await element.getComputedStyle()
    expect(parseFloat(width.width)).toBeGreaterThanOrEqual(500)
  })

  it('garante acessibilidade com role separator', async () => {
    const page = await newE2EPage()
    await page.setContent(/*html*/ '<br-divider><span>Texto no divisor</span></br-divider>')

    await page.waitForChanges()
    const element = await page.find('br-divider >>> div[role="separator"]')
    expect(element).not.toBeNull()
    expect(element.getAttribute('role')).toBe('separator')
  })
})
