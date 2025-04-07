import { newE2EPage } from "@stencil/core/testing";


describe('br-step', () =>{
    
    it('should render with default props', async() =>{
        const page = await newE2EPage()

        await page.setContent(//html  
        `<br-step layout="horizontal" mode="step" timeline >
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
        </br-step>`)

        const elements = await page.findAll('br-step-item')
        expect(elements.length).toEqual(4);

    })

    it('should change active element on Click', async() =>{
        const page = await newE2EPage()

        await page.setContent(//html  
        `<br-step layout="horizontal" mode="step" timeline >
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
        </br-step>`)

        const elements = await page.findAll('br-step-item')
        let activeElement = elements.findIndex(el => el.getAttribute('active') === '')
        expect(elements[activeElement]).toHaveAttribute('active')
        await elements[activeElement + 1].click()
        expect(elements[activeElement + 1]).toHaveAttribute('active')
        expect(elements[activeElement]).not.toHaveAttribute('active')
    })

    it('should display highlight icon on step items', async() =>{
        const page = await newE2EPage()

        await page.setContent(//html  
        `<br-step layout="horizontal" mode="step" timeline >
            <br-step-item  highlight="success"></br-step-item>
            <br-step-item  highlight="danger"></br-step-item>
            <br-step-item  highlight="info"></br-step-item>
            <br-step-item  highlight="warning"></br-step-item>
        </br-step>`)

        const elements = await page.findAll('br-step-item >>> .icon')
        
        expect(elements.length).toBe(4)
        const highlightClasses = ['success','info','warning','danger']
        elements.forEach(el => {
            const elClasses = el.className
            const hasHihighlightClasses = highlightClasses.some(className => elClasses.includes(className))
            expect(hasHihighlightClasses).toBe(true)
        })
    })

    it('should make non-lienar progression', async() =>{
        const page = await newE2EPage()

        await page.setContent(//html  
        `<br-step layout="horizontal" mode="step" timeline >
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
        </br-step>`)

        const elements = await page.findAll('br-step-item')
        let activeElement = elements.findIndex(el => el.getAttribute('active') === '')
        expect(elements[activeElement]).toHaveAttribute('active')
        await elements[activeElement + 2].click()
        expect(elements[activeElement + 2]).toHaveAttribute('active')
        expect(elements[activeElement]).not.toHaveAttribute('active')
        expect(elements[activeElement + 1]).not.toHaveAttribute('active')
    })

    it('should make lienar progression', async() =>{
        const page = await newE2EPage()

        await page.setContent(//html  
        `<br-step layout="horizontal" mode="step" timeline progression-type="linear" >
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
        </br-step>`)

        const step = await page.find('br-step')
        const elements = await page.findAll('br-step-item')
        let avaliableElements = elements.filter(el => el.getAttribute('disabled') === null)
        expect(avaliableElements.length).toBe(1)
        await step.callMethod('ProceedToNextStep')
        await page.waitForChanges()
        avaliableElements = elements.filter(el =>  el.getAttribute('disabled') === null)
        expect(avaliableElements.length).toBe(2)
    })


    it('should walk back to previous step', async() =>{
        const page = await newE2EPage()

        await page.setContent(//html  
        `<br-step layout="horizontal" mode="step" timeline >
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
            <br-step-item></br-step-item>
        </br-step>`)

        const step = await page.find('br-step')
        const elements = await page.findAll('br-step-item')
        await page.waitForChanges()
        let activeStepIndex = elements.findIndex(el => el.getAttribute('active') !== null)
        console.log(activeStepIndex)
        expect(activeStepIndex).toBe(0)
        await step.callMethod('ProceedToNextStep')
        await page.waitForChanges()
        activeStepIndex = elements.findIndex(el => el.getAttribute('active') !== null)
        expect(activeStepIndex).toBe(1)
        await step.callMethod('BackToPreviousStep')
        await page.waitForChanges()
        activeStepIndex = elements.findIndex(el => el.getAttribute('active') !== null)
        expect(activeStepIndex).toBe(0)

    })

    it('should not render ', async() =>{
        const page = await newE2EPage()
        const consoleErrorMock = jest.spyOn(console, "error").mockImplementation(() => {});
        page.on("pageerror",(error:any) =>{
            expect(error.message).toMatch("br-step component must have as child elements only br-step-items components")
        })


        await page.setContent(//html  
        `<br-step layout="horizontal" mode="step" timeline >
            <div> content </div>
            <div> content </div>
            <span> outro conteudo </span>
        </br-step>`)

        consoleErrorMock.mockRestore();
    
    })

    it('should set highlight icon', async() => {
        const page = await newE2EPage()
        await page.setContent(//html  
            `<br-step layout="horizontal" mode="step" timeline >
                <br-step-item></br-step-item>
                <br-step-item></br-step-item>
                <br-step-item></br-step-item>
                <br-step-item></br-step-item>
            </br-step>`)
        const step = await page.find('br-step')
        const elements = await page.findAll('br-step-item')

        for(const el of elements) {
            step.callMethod('StepValidation','success')
            await page.waitForChanges()
            const highlight = await el.find('>>> .icon')
            const hasHihighlightClasses = highlight.className.includes('success')
            expect(hasHihighlightClasses).toBe(true);
        }

    })

    

})