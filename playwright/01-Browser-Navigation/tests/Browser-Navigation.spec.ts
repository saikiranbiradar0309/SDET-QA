import {test} from '@playwright/test'

test('TC001: Browser Navigation', async ({page})=>{

    await page.goto('https://www.facebook.com')
    let url1 =  page.url();
    console.log(url1)

    await page.reload();

    await page.goto('https://playwright.dev/')
    let url2 =  page.url();
    console.log(url2)

    await page.goBack();
    let url3 =  page.url();
    console.log(url3)

    await page.goForward();
    let url4 =  page.url();
    console.log(url4)

})  