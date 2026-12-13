import {test} from '@playwright/test'

test('Child Frame', async({page})=>{

    await page.goto('https://prafpawar11.github.io/frame.html')

    await page.locator('#name').fill('Saikiran');

    const mainFrame = page.frameLocator('#mainframe')
    await mainFrame.locator("input[id='add']").fill('Bengaluru')


    const childFrame = mainFrame.frameLocator('#child1')
    await childFrame.locator('#POM').click();

    await page.waitForTimeout(5000)

})