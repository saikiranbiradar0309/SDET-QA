import {test} from '@playwright/test'

test('Two Frame Example', async ({page})=>{

    await page.goto('https://prafpawar11.github.io/twoFrame.html')

    await page.locator('#name').fill('Saikiran')

    const checkboxFrame =  page.frameLocator('#chk')

    await checkboxFrame.getByText('Cucumber').click();

    await page.waitForTimeout(5000);

    const selectFrame = page.frameLocator('#topic')

    selectFrame.locator('#course').selectOption({value: '2'})

    await page.waitForTimeout(5000);

})