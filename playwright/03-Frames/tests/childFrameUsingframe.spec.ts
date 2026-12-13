import {test} from '@playwright/test'

test('Child Frames using Frame Method', async({page})=>{

    await page.goto('https://prafpawar11.github.io/frame.html')

    await page.locator('#name').fill('Saikiran')

    const mainFrame = page.frame({url: 'https://prafpawar11.github.io/p.html'})
    if (!mainFrame) {
        throw new Error('Could not find the p.html frame')
    }
    await mainFrame.locator('input[id=add]').fill('Bengaluru')

    const childFrame = page.frame({url: 'https://prafpawar11.github.io/q.html'})
    if (!childFrame) {
        throw new Error('Could not find the q.html frame')
    }
    await childFrame.locator('#POM').click()
})