import {test} from '@playwright/test'

test('frameLocator: PrafulPawar', async({page})=>{

    await page.goto('https://prafpawar11.github.io/mainFrame.html');

    await page.locator('#name').fill('Saikiran')

    let frame1 = page.frameLocator('#mainframe')

    await frame1.locator('#POM').click();

})  


test.only('frameLocator: The Internet', async({page}) =>{
   
    await page.goto('https://prafpawar11.github.io/frame.html')

    await page.locator('#name').fill('Saikiran')

    let frame2 = page.frameLocator("#mainframe")

    //frame2.locator("body[aria-label='Rich Text Area. Press ALT-0 for help.']").fill('')

    frame2.locator("input[id='add']").fill('Practicing Framelocator')


})