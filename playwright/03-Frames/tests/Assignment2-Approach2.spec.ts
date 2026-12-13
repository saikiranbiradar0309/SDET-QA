import {test} from '@playwright/test'

test('TC004: Handling Frames Approach2', async({page}) =>{

    test.setTimeout(100*1000)

    await page.goto('https://www.hyrtutorials.com/p/frames-practice.html')

    const menuFrame = page.frame({url: 'https://www.hyrtutorials.com/p/html-dropdown-elements-practice.html'})
    if(menuFrame)
    {
        await menuFrame.locator('#selectnav2').selectOption({label: 'Home'})
        await menuFrame.locator('#selectnav1').selectOption({label: '- Alerts'})

        page.once('dialog', async dialog =>{

        const dialogMsg = dialog.message()
        console.log(dialogMsg)

        await dialog.accept()
    })

    await menuFrame.locator('#alertBox').click()
    }

    

    await page.waitForTimeout(5000)
})