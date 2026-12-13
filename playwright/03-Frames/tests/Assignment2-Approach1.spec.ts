import {test} from '@playwright/test'

test('TC003: Handling Frames Approach1', async({page}) =>{

    test.setTimeout(100*1000)

    await page.goto('https://www.hyrtutorials.com/p/frames-practice.html')

    const menuFrame = page.frameLocator('#frm1')
    await menuFrame.locator('#selectnav2').selectOption({label: 'Home'})

    await menuFrame.locator('#selectnav1').selectOption({label: '- Alerts'})

    page.once('dialog', async dialog =>{

        const dialogMsg = dialog.message()
        console.log(dialogMsg)

        await dialog.accept()
    })

    await menuFrame.locator('#alertBox').click()
    await page.waitForTimeout(5000);
})  