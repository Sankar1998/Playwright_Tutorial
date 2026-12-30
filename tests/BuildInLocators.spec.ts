// Playwright Build in locators
/*
These are the recommended built-in locators.

1. page.getByRole() to locate by explicit and implicit accessibility attributes.
2. page.getByText() to locate by text content.
3. page.getByLabel() to locate a form control by associated label's text.
4. page.getByPlaceholder() to locate an input by placeholder.
5. page.getByAltText() to locate an element, usually image, by its text alternative.
6. page.getByTitle() to locate an element by its title attribute.
7. page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
*/

import {test,expect, Locator} from '@playwright/test'

test("Verify playwright build in locators", async({page}) => {

    
    await page.goto("https://letcode.in/")

    // 1. page.getByAltText() --> identifies iamges(and similar elements) based on the alt attributes
    let logo:Locator = page.getByAltText("LetCode");
    await expect(logo).toBeVisible();

    // 2. page.getByText) --> Find the elementby the text it contains, you match the substring, exact string, locate by visible text
    let textElement:Locator = page.getByText("Master Test Automation");       // Full stirng (exact)
    await expect(textElement).toBeVisible();

    // await expect( page.getByText("Features")).toBeVisible();            // provide substring(contain word)


    // 3. page.getByRole()  ---> Location by Role (Role is not an attribute)
    //  Role locators include buttons,checkboxes,headings,links,lists,tables and many more and follow w3c specifications for ARIA Role
    
    await page.getByRole("link" ,{name:'Start Practicing'}).click();

    let loginHeading:Locator = page.getByRole("heading",{name:'Form Inputs'});
    await expect(loginHeading).toBeVisible();

    // await page.getByRole("button",{name:/login/i}).click();         // -> /login/i -- it ignore the case sensitive


    // 4. page.getByLabel()   -->Locate from control by label's text - Ideal for form fields with visible labels

    await page.goto("https://letcode.in/forms")
    
    await page.getByLabel('First Name').fill("Sankar");
    await page.getByLabel('Last Name').fill("Selvaraj");
    await page.getByLabel('Phone Number').fill("897454540");

    // 5. page.getByPlaceholder() --> Finds a element with a given placeholder attribute
    await page.getByPlaceholder('Address Line-1').fill("Coimbatore");
    await page.getByPlaceholder('State').fill("Tamil Nadu");

    await page.waitForTimeout(2000);
   

    /*
    // 6. page.getByTitle()  --  To locate an element by its title attribute
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    // Ex 1
    let titleAttribute:Locator = page.getByTitle("Home page link");
    await expect(titleAttribute).toHaveText("Home");

    // Ex 2
    await expect(page.getByTitle("HyperText Markup Language")).toHaveText("HTML")
   

    // 7. page.getByTestId   -> Locate an element based on its data-testid atttribute (Other attributes can be configured)
    // When to Use: Whent text or role based locators are unstable or not suitable

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    let dataTestId:Locator = page.getByTestId("profile-email");
    await expect(dataTestId).toHaveText("john.doe@example.com");

    // Note: We can customize attribute name (If some application data-testId display data-pw or data-testvalue, etc..) - go to playwright.config.ts - add "testIdAttribute:'data=pw'". Its configured for data-testId 

    await page.waitForTimeout(3000);

     */










} )