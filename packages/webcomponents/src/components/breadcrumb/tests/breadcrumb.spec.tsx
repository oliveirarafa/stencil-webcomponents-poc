import { newSpecPage } from '@stencil/core/testing'
import { Breadcrumb } from '../breadcrumb'

describe('br-breadcrumb', () => {
  it('deve renderizar o componente corretamente', async () => {
    const page = await newSpecPage({
      components: [Breadcrumb],
      html: `<br-breadcrumb></br-breadcrumb>`,
    })

    expect(page.root).toBeTruthy()
    expect(page.root.shadowRoot.querySelector('nav')).toBeTruthy()
  })

  it('deve definir um ID customizado se fornecido', async () => {
    const page = await newSpecPage({
      components: [Breadcrumb],
      html: `<br-breadcrumb custom-id="meu-id"></br-breadcrumb>`,
    })

    expect(page.root.getAttribute('custom-id')).toBe('meu-id')
  })

  it('deve renderizar os itens do breadcrumb corretamente', async () => {
    const page = await newSpecPage({
      components: [Breadcrumb],
      html: `<br-breadcrumb crumbs='[{"label": "Home", "url": "/"}, {"label": "Sobre", "url": "/sobre"}]'></br-breadcrumb>`,
    })

    const links = page.root.shadowRoot.querySelectorAll('a')
    expect(links.length).toBe(2)
    expect(links[0].textContent).toBe('Home')
    expect(links[1].textContent).toBe('Sobre')
  })

  it('deve renderizar um breadcrumb com múltiplos itens', async () => {
    const page = await newSpecPage({
      components: [Breadcrumb],
      html: `<br-breadcrumb crumbs='[{"label": "Home", "url": "/"}, {"label": "Produtos", "url": "/produtos"}, {"label": "Eletrônicos", "url": "/produtos/eletronicos"}]'></br-breadcrumb>`,
    })

    const links = page.root.shadowRoot.querySelectorAll('a')
    expect(links.length).toBe(3) // Deve conter 3 links
    expect(links[0].textContent).toBe('Home')
    expect(links[1].textContent).toBe('Produtos')
    expect(links[2].textContent).toBe('Eletrônicos')
  })

  // Se crumbs for passado de forma incorreta, como uma string inválida ou null,
  // o componente deve renderizar o valor padrão
  it('deve renderizar o valor padrão se crumbs for inválido ou null', async () => {
    const page = await newSpecPage({
      components: [Breadcrumb],
      html: `<br-breadcrumb crumbs='null'></br-breadcrumb>`, // Valor inválido
    })

    const links = page.root.shadowRoot.querySelectorAll('a')

    // O valor padrão tem 3 itens, mas o último não é um link (é ativo)
    expect(links.length).toBe(2)

    expect(links[0].textContent.trim()).toBe('Página 01')
    expect(links[0].getAttribute('href')).toBe('/pagina-01')

    expect(links[1].textContent.trim()).toBe('Página 02')
    expect(links[1].getAttribute('href')).toBe('/pagina-02')

    // O último item deve ser um <span> e conter 'Página Atual'
    const lastItem =
      page.root.shadowRoot.querySelector('[aria-current="page"]') ||
      page.root.shadowRoot.querySelector('.breadcrumb-active') ||
      page.root.shadowRoot.querySelector('span')

    expect(lastItem).not.toBeNull()
    expect(lastItem.textContent.trim()).toBe('Página Atual')
  })

  // teste para exibir o tooltip com texto
  describe('br-breadcrumb', () => {
    it('deve exibir o tooltip ao passar o mouse sobre um item longo', async () => {
      const page = await newSpecPage({
        components: [Breadcrumb],
        html: `<br-breadcrumb crumbs='[{"label": "Um texto muito longo para testar o tooltip"}]'></br-breadcrumb>`,
      })

      const breadcrumb = page.rootInstance

      const mockTarget = document.createElement('div')
      jest.spyOn(mockTarget, 'getBoundingClientRect').mockReturnValue({
        left: 100,
        top: 50,
        width: 200,
        height: 20,
        right: 300,
        bottom: 70,
        x: 100,
        y: 50,
        toJSON: () => ({}),
      })

      const mockEvent = new MouseEvent('mouseover')
      Object.defineProperty(mockEvent, 'target', { value: mockTarget })

      breadcrumb.handleMouseOver(mockEvent, 'Um texto muito longo para testar o tooltip')

      expect(breadcrumb.showTooltip).toBe(true)
      expect(breadcrumb.tooltipText).toBe('Um texto muito longo para testar o tooltip')
    })
  })

  // teste para ocultar tooltip ao remover o mouse
  it('deve ocultar tooltip ao remover o mouse', async () => {
    const page = await newSpecPage({
      components: [Breadcrumb],
      html: `<br-breadcrumb></br-breadcrumb>`,
    })

    const breadcrumb = page.rootInstance
    breadcrumb.handleMouseOut()

    await page.waitForChanges()

    expect(breadcrumb.showTooltip).toBe(false)
  })

  // testar redirecionamento do botão home
  it('deve chamar a função de redirecionamento ao clicar no botão Home', async () => {
    const page = await newSpecPage({
      components: [Breadcrumb],
      html: `<br-breadcrumb home-url="/home"></br-breadcrumb>`,
    })

    const breadcrumb = page.rootInstance
    const mockLocation = jest.spyOn(window, 'location', 'get').mockReturnValue({ href: '' } as Location)

    breadcrumb.handleHomeClick()

    expect(window.location.href).toBe('/home')

    mockLocation.mockRestore()
  })
})
