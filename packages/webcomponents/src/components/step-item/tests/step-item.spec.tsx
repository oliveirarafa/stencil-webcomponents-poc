import { newSpecPage } from '@stencil/core/testing'
import { StepItem } from '../step-item'

describe('br-step-item', () => {
  it('should render step item with default props', async () => {
    const page = await newSpecPage({
      components: [StepItem],
      //html
      html: `
                <br-step-item active></br-step-item>
            `,
    })

    const component = page.rootInstance

    await component.setContent('1')
    await component.setContentType('default')

    await page.waitForChanges()

    expect(page.root).toEqualHtml(
      //html
      ` <br-step-item active=""  br-icon-aria="" br-icon-name="" label="">
            <mock:shadow-root>
                <div class="disabled-div step-item-container-horizontal" id="item-container">
                    <div class="first label-bottom step-item-content" id="item-content">
                        <div class="step-item-indicator-area" data-active id="indicator-area">
                            <br-button class="step-button" emphasis="secondary" isactive="" shape="circle">
                                1
                            </br-button>
                        </div>
                        <div class="horizontal label-bottom no-label step-item-label-area" id="label-area">
                            <span></span>
                        </div>
                    </div>
                </div>
            </mock:shadow-root>
      </br-step-item>
            `
    )
  })

  it('should render step item highlight icon', async () => {
    const page = await newSpecPage({
      components: [StepItem],
      //html
      html: `
                <br-step-item active highlight="success" ></br-step-item>
            `,
    })

    const component = page.rootInstance

    await component.setContent('1')
    await component.setContentType('default')

    await page.waitForChanges()

    expect(page.root).toEqualHtml(
      //html
      `
        <br-step-item active=""  br-icon-aria=""  highlight="success" br-icon-name="" label="">
            <mock:shadow-root>
                <div class="disabled-div step-item-container-horizontal" id="item-container">
                    <div class="first label-bottom step-item-content" id="item-content">
                        <div class="step-item-indicator-area" data-active id="indicator-area">
                            <div class="icon success">
                                <br-icon class="false" icon-name="fa-check"></br-icon>
                            </div>
                            <br-button class="step-button" emphasis="secondary" isactive="" shape="circle">
                                1
                            </br-button>
                        </div>
                        <div class="horizontal label-bottom no-label step-item-label-area" id="label-area">
                            <span></span>
                        </div>
                    </div>
                </div>
            </mock:shadow-root>
      </br-step-item>
            `
    )
  })

  it('should render step item active state', async () => {
    const page = await newSpecPage({
      components: [StepItem],
      //html
      html: `
                <br-step-item active></br-step-item>
            `,
    })

    const component = page.rootInstance

    await component.setContent('1')
    await component.setContentType('default')

    await page.waitForChanges()

    expect(page.root).toEqualHtml(
      //html
      `
        <br-step-item active=""  br-icon-aria="" br-icon-name="" label="">
            <mock:shadow-root>
                <div class="disabled-div step-item-container-horizontal" id="item-container">
                    <div class="first label-bottom step-item-content" id="item-content">
                        <div class="step-item-indicator-area" data-active id="indicator-area">
                            <br-button class="step-button" emphasis="secondary" isactive="" shape="circle">
                                1
                            </br-button>
                        </div>
                        <div class="horizontal label-bottom no-label step-item-label-area" id="label-area">
                            <span></span>
                        </div>
                    </div>
                </div>
            </mock:shadow-root>
      </br-step-item>
            `
    )
  })
})
