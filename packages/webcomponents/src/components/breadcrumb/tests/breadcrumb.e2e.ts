import { newE2EPage } from '@stencil/core/testing'

describe('br-breadcrumb', () => {
  it('deve renderizar', async () => {
    const page = await newE2EPage()
    await page.setContent(/*html*/ `<br-breadcrumb></br-breadcrumb>`)

    const element = await page.find('br-breadcrumb')

    expect(element).toHaveClass('hydrated')
  })

  it('deve ter shadow root', async () => {
    const page = await newE2EPage()
    await page.setContent(/*html*/ `<br-breadcrumb></br-breadcrumb>`)

    const element = await page.find('br-breadcrumb')

    expect(element.shadowRoot).not.toBeNull()
  })

  it('deve exibir o botão de home', async () => {
    const page = await newE2EPage()
    await page.setContent(/*html*/ `<br-breadcrumb></br-breadcrumb>`)

    const homeButton = await page.find('br-breadcrumb >>> #circle')

    expect(homeButton).not.toBeNull()
  })
})
