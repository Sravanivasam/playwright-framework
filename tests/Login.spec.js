 import {test, expect} from  '@playwright/test';
test('customerlogin',async ({page}) =>{
    await page.goto("https://parabank.parasoft.com");
    await expect(page.getByText('Customer Login')).toBeVisible();
    await page.locator("//input[@name='username']").fill(userdetails.username);
    await  page.locator("//input[@name= 'password']").fill(userdetails.password);
    await page.getByRole('button',{name:'LOG IN'}).click();
    await  expect(page.locator("//b[text()='Welcome'+userdetails.firstName +userdetails.lastName]")).toBeVisisble();
    await expect(page.getByRole('heading',{name : 'Account Services'})).toBeVisisble();
});

test('forgotinforinvalidlogin',async ({page}) =>{
    await page.goto("https://parabank.parasoft.com");
    await expect(page.getByText('Customer Login')).toBeVisible();
    await page.locator("//input[@name='username']").fill('wvdgh');
    await  page.locator("//input[@name= 'password']").fill('saxq');
    await page.getByRole('button',{name:'LOG IN'}).click();
    await expect(page.getByRole('heading',{name:'Error!'})).toBeVisible();
    await expect(page.getByText('The username and password could not be verified.')).toBeVisible();
    await page.getByRole('link',{name: 'Forgot login info?'}).click();
    await expect(page).toHaveURL("https://parabank.parasoft.com/parabank/lookup.htm");
    await expect(page.getByRole('heading',{name:'Customer Lookup'})).toBeVisible();
    await expect(page.locator("//p[contains(text(),'Please fill out the following information in order to validate your account.')]")).toBeVisible();
    await page.locator("//input[@name='firstName']").fill('d');
    await page.locator("//input[@id='lastName']").fill('e');
    await page.locator("//input[@name='address.street']").fill('f');
    await page.locator("//input[@class='input' and @id='address.city']").fill('k');
    await page.locator("//input[@name='address.state']").fill('k');
    await page.locator('[name="address.state"]').fill('jj');
    await page.locator('[id ="address.zipCode"]').fill('ll');
    await page.locator('[name="ssn"]').fill('78jk');
    await page.getByRole('button',{name :'Find My Login Info'}).click();
    await expect(page.getByText('The customer information provided could not be found.')).toBeVisible();
});