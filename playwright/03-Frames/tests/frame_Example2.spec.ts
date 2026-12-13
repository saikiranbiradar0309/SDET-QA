import {test} from '@playwright/test'

test('frame: Praful Pawar', async({page})=>{

    await page.goto('https://prafpawar11.github.io/mainFrame.html')

    await page.locator('#name').fill('Saikiran')

    //let frame2 = await page.frame({url: "https://prafpawar11.github.io/subFrame.html"})
    let frame2 = await page.frame({url: /subFrame/})

    
    // if(!frame2)
    // {
    //     throw new Error('Frame is not available')
    // }

    // await frame2.locator('#Jenkins').click()


    if(frame2)
    {
        await frame2.locator('#Jenkins').click()
    }

    


})