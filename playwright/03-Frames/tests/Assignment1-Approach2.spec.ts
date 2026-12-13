import {test} from '@playwright/test'

test('TC002: Handling Frames Approach2', async({page})=>{

    await page.goto('https://praf002.github.io/')

    await page.locator('#name').fill('Saikiran')

    const mobFrame = page.frame({url: "https://praf002.github.io/Frame1.html"})

    if(mobFrame)
    {
        await mobFrame.locator('#mob').fill('9191919191')
    }


    const checkboxFrame = page.frame({url: "https://praf002.github.io/Frame3.html"})

    if(checkboxFrame)
    {
        await checkboxFrame.getByText('Jenkins').click()
    }

    const addFrame = page.frame({url: "https://praf002.github.io/frame2.html"})

    if(addFrame)
    {
        await addFrame.locator("input[id='add']").fill('Bengaluru')
    }

    const toolsFrame = page.frame({url: "https://praf002.github.io/Frame4.html"})

    if(toolsFrame)
    {
        await toolsFrame.locator("#course").selectOption({label: 'API Automation'})
    }


    const seleniumLink = page.frame({url: "https://praf002.github.io/frame5.html"})

    if(seleniumLink)
    {
        await seleniumLink.getByText('Selenium').click()
    }

    await page.waitForTimeout(5000)

    

})