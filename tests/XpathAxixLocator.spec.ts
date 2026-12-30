// XpathAxixLocator

import {test,expect,Locator} from '@playwright/test'

test("Verify Xpath Axes locators", async({page}) => {
    await page.goto("https://letcode.in/test");

    // Self - axes
    const editFieldsMenu:Locator = page.locator("//h3[text()='Edit Fields']/self::h3")
    await expect(editFieldsMenu).toBeVisible();
    console.log(await editFieldsMenu.textContent());

    // Parent axes
    const parentElement:Locator = page.locator("//h3[text()='Edit Fields']//parent::div");
    await expect(parentElement).toBeVisible()
    // console.log(await parentElement.textContent());
    
    // Child
    await page.goto("https://letcode.in/table");
    const shoppingTableHeading:Locator = page.locator("//table[@id='shopping']//child::thead");
    await expect(shoppingTableHeading).toBeVisible();

    // Ancestor
    const shoppingTable:Locator = page.locator("//th[text()='Price']//ancestor::table");
    await expect(shoppingTable).toBeVisible();

    // Decending
    const tableData:Locator = page.locator("//table[@id='simpletable']/descendant::td");
    console.log(await tableData.allTextContents());
    
    // Folloing , preceding, following-sibling, preceding-sibling


    
})