// Xpath locators
import {test,expect,Locator} from '@playwright/test'

test("Verify", async({page}) => {
    await page.goto("https://letcode.in/");

    // Absolute Xpath
    const site:Locator = page.locator("xpath=/html/body/div[1]/div/main/div/section[1]/div/div[2]/a[1]");  // for absolute xpath --> xpath=absoultexpath or //absolutexpath
    site.click();

    // Relative xpath
    const pomPage:Locator = page.locator("//h3[text()='Page Object Model']//parent::div//following-sibling::a")
    pomPage.click();

    await page.waitForTimeout(2000);
    // multiple elements
    const products:Locator = page.locator("//div[@class='p-4 space-y-4']//h3");
    let productsCount:number = await products.count();
    console.log("Product Count:",productsCount);

    // verify product count greater than 0
    expect(productsCount).toBeGreaterThan(0);
    
    // Get the element text content 
    console.log("First Element Text Contect:", await products.first().textContent());
    console.log("Last Element Text Contect:", await products.last().textContent());
    console.log("Random(Nth) Element Text Contect:", await products.nth(3).textContent());      // start with 0
    await page.waitForTimeout(2000);

    // Get the All elements / group of elements text content
    let productTitles:string[] = await products.allTextContents();
    for(let pt of productTitles){
        console.log("Produt Titles:"+pt);
    }

    

})