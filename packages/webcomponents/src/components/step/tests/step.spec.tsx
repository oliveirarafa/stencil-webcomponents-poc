import { newSpecPage } from '@stencil/core/testing'
import { StepItem } from '../../step-item/step-item'
import { Step } from '../step'
import { Button } from '../../button/button'

describe('br-step', () => {
  it('should render the step with default props', async () => {
    const page = await newSpecPage({
      components: [Step, StepItem, Button],
      html: `<br-step layout="horizontal" mode="step">
        <br-step-item>
        </br-step-item>
      </br-step>`,
    })

    await page.waitForChanges()
    expect(page.root).toEqualHtml(
      //html
      `<br-step content-type="default" initial-step="0" label-position="bottom" layout="horizontal" mode="step" progression-type="nonlinear">
    <mock:shadow-root>
      <div role="listbox" aria-label=" Lista de Opções Modo etapas passos com conteúdo numérico progressão não linear com layout horizontal "  tabindex="0" aria-orientation="horizontal" class="br-step horizontal step-container">
          <slot></slot>
      </div>
    </mock:shadow-root>
    <br-step-item aria-posinset="1" aria-setsize="1" active=""  br-icon-aria="" br-icon-name="" label="">
      <mock:shadow-root>
         <div class="disabled-div step-item-container-horizontal" id="item-container">
           <div class="first label-bottom step-item-content timeline" id="item-content">
             <div class="step-item-indicator-area" data-active id="indicator-area">
               <br-button class="step-button" custom-id="br-button-0" density="medium" emphasis="secondary" is-active="" shape="circle">
                 <mock:shadow-root>
                    <button aria-label="passo 1  selecionado" aria-selected="true" class="active br-button circle secondary" id="br-button-0" role="option">
                      <slot></slot>
                    </button>
                  </mock:shadow-root>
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
  </br-step>`
    )
  })

  it('should render step with layout horizontal', async () => {
    const page = await newSpecPage({
      components: [Step, StepItem],
      //html
      html: `<br-step layout="horizontal" mode="step">
        <br-step-item></br-step-item>
      </br-step>`,
    })
    const stepShadowRoot = page.root.shadowRoot
    const stepLayoutAttribute = page.root.getAttribute('layout')
    const stepLayout = stepShadowRoot.querySelector('.horizontal')
    expect(stepLayout).not.toBeNull()
    expect(stepLayoutAttribute).toBe('horizontal')
    expect(stepLayout.classList.contains('horizontal')).toBe(true)
  })

  it('should render step with layout vertical', async () => {
    const page = await newSpecPage({
      components: [Step, StepItem],
      //html
      html: `<br-step layout="vertical" mode="step">
        <br-step-item></br-step-item>
      </br-step>`,
    })
    const stepShadowRoot = page.root.shadowRoot
    const stepLayoutAttribute = page.root.getAttribute('layout')
    const stepLayout = stepShadowRoot.querySelector('.vertical')
    expect(stepLayout).not.toBeNull()
    expect(stepLayoutAttribute).toBe('vertical')
    expect(stepLayout.classList.contains('vertical')).toBe(true)
  })

  it('should render step with no-content type', async () => {
    const page = await newSpecPage({
      components: [Step, StepItem],
      //html
      html: `<br-step layout="horizontal" content-type="no-content" mode="step">
        <br-step-item></br-step-item>
      </br-step>`,
    })

    expect(page.root).toEqualHtml(
      //html
      `<br-step  content-type="no-content" initial-step="0" label-position="bottom" layout="horizontal" mode="step" progression-type="nonlinear">
        <mock:shadow-root>
          <div  aria-label=" Lista de Opções Modo etapas passos que apresentam conteúdo por meio de tooltip progressão não linear com layout horizontal " tabindex="0" aria-orientation="horizontal"  role="listbox" class="br-step horizontal step-container">
              <slot></slot>
          </div>
        </mock:shadow-root>
        <br-step-item  aria-posinset="1" aria-setsize="1" active="" br-icon-name=""  br-icon-aria="" label="">
          <mock:shadow-root>
             <div class="disabled-div step-item-container-horizontal" id="item-container">
               <div class="first label-bottom step-item-content timeline" id="item-content">
                 <div class="step-item-indicator-area" data-active id="indicator-area">
                   <br-button class="step-button" emphasis="secondary" isactive="" shape="circle">
                   </br-button>
                 </div>
                 <div class="horizontal label-bottom no-label step-item-label-area" id="label-area">
                   <span></span>
                 </div>
               </div>
             </div>
          </mock:shadow-root>
        </br-step-item>
        </br-step>`
    )
  })

  it('should render step with br-icon type', async () => {
    const page = await newSpecPage({
      components: [Step, StepItem],
      //html
      html: `<br-step layout="horizontal" content-type="br-icon" mode="step">
        <br-step-item br-icon-name="fa-truck"></br-step-item>
      </br-step>`,
    })

    expect(page.root).toEqualHtml(
      //html
      `<br-step  content-type="br-icon" initial-step="0" label-position="bottom" layout="horizontal" mode="step"  progression-type="nonlinear">
        <mock:shadow-root>
          <div  aria-label=" Lista de Opções Modo etapas passos com conteúdo que possuem icones progressão não linear com layout horizontal "  tabindex="0"  aria-orientation="horizontal" role="listbox" class="br-step horizontal step-container">
              <slot></slot>
          </div>
        </mock:shadow-root>
        <br-step-item  active="" br-icon-name="fa-truck" label=""  aria-posinset="1" aria-setsize="1"  br-icon-aria="" >
          <mock:shadow-root>
             <div class="disabled-div step-item-container-horizontal" id="item-container">
               <div class="first label-bottom step-item-content timeline" id="item-content">
                 <div class="step-item-indicator-area" data-active id="indicator-area">
                   <br-button class="step-button" emphasis="secondary" isactive="" shape="circle">
                      <div>
                        <br-icon class="content-type-br-icon" icon-name="fa-truck"></br-icon>
                      </div>
                   </br-button>
                 </div>
                 <div class="horizontal label-bottom no-label step-item-label-area" id="label-area">
                   <span></span>
                 </div>
               </div>
             </div>
          </mock:shadow-root>
        </br-step-item>
        </br-step>`
    )
  })

  it('should render step with sloted type', async () => {
    const page = await newSpecPage({
      components: [Step, StepItem],
      //html
      html: `<br-step layout="horizontal" content-type="slotted" mode="step">
        <br-step-item>
          <span slot="content-area"> I </span>
        </br-step-item>
      </br-step>`,
    })

    expect(page.root).toEqualHtml(
      //html
      `<br-step  content-type="slotted" initial-step="0" label-position="bottom" layout="horizontal" mode="step"  progression-type="nonlinear">
        <mock:shadow-root>
          <div class="br-step horizontal step-container"  aria-label=" Lista de Opções Modo etapas passos com conteúdo customizados progressão não linear com layout horizontal "  tabindex="0" aria-orientation="horizontal"  role="listbox">
              <slot></slot>
          </div>
        </mock:shadow-root>
        <br-step-item  active="" br-icon-name="" label=""  aria-posinset="1" aria-setsize="1" br-icon-aria="">
          <mock:shadow-root>
             <div class="disabled-div step-item-container-horizontal" id="item-container">
               <div class="first label-bottom step-item-content timeline" id="item-content">
                 <div class="step-item-indicator-area" data-active id="indicator-area">
                   <br-button class="step-button" emphasis="secondary" isactive="" shape="circle">
                        <slot name="content-area" ></slot>
                   </br-button>
                 </div>
                 <div class="horizontal label-bottom no-label step-item-label-area" id="label-area">
                   <span></span>
                 </div>
               </div>
             </div>
          </mock:shadow-root>
          <span slot="content-area"> I </span>
        </br-step-item>
        </br-step>`
    )
  })

  it('should render step with no-content type', async () => {
    const page = await newSpecPage({
      components: [Step, StepItem],
      //html
      html: `<br-step layout="horizontal" timeline content-type="no-content" mode="step">
        <br-step-item></br-step-item>
      </br-step>`,
    })

    expect(page.root.hasAttribute('timeline')).toBe(true)

    expect(page.root).toEqualHtml(
      //html
      `<br-step  content-type="no-content" initial-step="0" timeline="" label-position="bottom" layout="horizontal" mode="step"  progression-type="nonlinear">
        <mock:shadow-root>
          <div class="br-step horizontal step-container"   aria-label=" Lista de Opções Modo etapas passos que apresentam conteúdo por meio de tooltip progressão não linear com layout horizontal "  tabindex="0" aria-orientation="horizontal"  role="listbox">
              <slot></slot>
          </div>
        </mock:shadow-root>
        <br-step-item  active="" br-icon-name="" label=""  aria-posinset="1" aria-setsize="1" br-icon-aria="">
          <mock:shadow-root>
             <div class="disabled-div step-item-container-horizontal" id="item-container">
               <div class="first label-bottom step-item-content timeline" id="item-content">
                 <div class="step-item-indicator-area" data-active id="indicator-area">
                   <br-button class="step-button" emphasis="secondary" isactive="" shape="circle">
                   </br-button>
                 </div>
                 <div class="horizontal label-bottom no-label step-item-label-area" id="label-area">
                   <span></span>
                 </div>
               </div>
             </div>
          </mock:shadow-root>
        </br-step-item>
        </br-step>`
    )
  })
})
