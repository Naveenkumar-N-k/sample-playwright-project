import { test, expect, chromium, Browser, BrowserContext, Page } from "@playwright/test";
import { APIPage } from "../pages/homepage";
import { ui_base_url } from "../basic_utils";

test('go to API page', async () => {
    const browser:Browser = await chromium.launch();
    const context:BrowserContext = await browser.newContext();
    const page:Page = await context.newPage();
    
    const apiPage = new APIPage(page);
    
    await page.goto(ui_base_url);
    await expect(page).toHaveURL(ui_base_url);
    await expect(apiPage.topNavPanel).toHaveCount(1);
    await expect(apiPage.topNavPanel).toHaveText(/API/i);
    await apiPage.apiOption.click();
    await page.waitForURL(`${ui_base_url}/docs/api/class-playwright`);
    await expect(apiPage.sideBar).toBeVisible();
    await page.screenshot({path:'screenshot.png'})
    await browser.close();
})