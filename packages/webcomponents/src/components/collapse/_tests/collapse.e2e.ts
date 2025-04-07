import { newE2EPage } from '@stencil/core/testing'

describe('br-avatar', () => {
  it('deve renderizar', async () => {
    const page = await newE2EPage()
    await page.setContent(/*html*/ `<br-collapse></br-collapse>`)

    const element = await page.find('br-collapse')

    expect(element).toHaveClass('hydrated')
  })
})
