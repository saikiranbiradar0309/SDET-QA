import {test} from '@playwright/test'

test('TC001: Handling Frames Approach1', async({page})=>{

    await page.goto('https://praf002.github.io/')

    await page.locator('#name').fill('Saikiran')

    const mobFrame = page.frameLocator('#mobileFrame')
    await mobFrame.locator('#mob').fill('9191919191')

    const checkBoxFrame = mobFrame.frameLocator('#showcheckbox')
    await checkBoxFrame.getByText('Jenkins').click()


    const addFrame = page.frameLocator('#addressframe')
    await addFrame.locator("input[id='add']").fill('bengaluru')

    const toolFrame = addFrame.frameLocator('#toolframe')
    await toolFrame.locator('#course').selectOption({value: '10'})

    const selFrame = toolFrame.frameLocator('#seleniumFrame')
    await selFrame.getByText('Selenium').click()

    
    await page.waitForTimeout(5000);


})