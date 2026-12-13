import {test} from '@playwright/test'

test('TC006: Handling Frames Approach2', async({page}) =>{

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

    
    const frame2 = page.frame({url: 'https://www.hyrtutorials.com/p/basic-controls.html'})

    if(frame2)
    {
        await frame2.locator('#selectnav2').selectOption({label: 'Menu'})
        await frame2.locator('#selectnav1').selectOption({label: '- Calendars Practice'})

        await frame2.locator('#first_date_picker').click()


    while(true)
    {
        const currentMonth = await frame2.locator('.ui-datepicker-month').innerText()
        const currentYear = await frame2.locator('.ui-datepicker-year').innerText()

        if(currentMonth === 'September' && currentYear === '2027')
        {
            await frame2.locator('.ui-state-default').filter({hasText: /^13$/}).click();
            break;
        }

        else
        {
            await frame2.locator("span[class$='ui-icon-circle-triangle-e']").click();
        }
    }


    }
    await page.waitForTimeout(5000)
})