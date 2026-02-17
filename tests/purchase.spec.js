const {test, expect} = require("@playwright/test")

test("Login", async({page})=>{
    await page.goto("https://login.dev.bizupusa.com/realms/bizupusa/protocol/openid-connect/auth?client_id=react_client&redirect_uri=https%3A%2F%2Fui.dev.bizupusa.com%2F&state=2216c5b1-c466-49a0-baeb-40982a62888c&response_mode=fragment&response_type=code&scope=openid&nonce=4cb5a050-9bca-482d-8553-0c08daa0c532&prompt=login&code_challenge=JdPF6hCt5H5jGRVoxNaZxpz3yNCHppaSv14hPuce6No&code_challenge_method=S256")
    await page.getByLabel("Email").fill("Tarun@bizupusa.com");
    await page.getByLabel("Password").fill("111111!Qq")
    await page.getByRole('checkbox',{name:"Remember this device"}).check();
    await page.getByRole('button',{name:"Log in"}).click();
    await page.locator("._topBar_1etb1_20").click()
    await page.getByRole('button', { name: "Get Started" }).first().click();
    await page.getByText("Purchase").last().click();
    await page.getByText("Add a new card").click();
    await page.getByText("Name on card").fill("Test Card");
    await page.locator("._maskedInput_aegas_1").first().fill("4242 4242 4242 4242");
    await page.locator('input[name="expiryDate"]').fill("12/28");
    await page.locator("._maskedInput_aegas_1").last().fill("123");
    await page.getByRole('textbox').nth(0).fill('329');
    await page.getByRole('textbox').nth(1).fill('G1');

    await page.getByRole('textbox').nth(2).fill('Bangalore');

    const stateDropdown = page.getByRole('textbox', { name: 'State' });

    await stateDropdown.click();
    await expect(page.getByRole('listbox')).toBeVisible();

    const firstOption = page.getByRole('option').first();
    await firstOption.click();

    await page.getByLabel('Zip Code').fill('56010');
    await page.getByRole('button', { name: 'Save' }).click();

    await page.getByRole('button', { name: 'Checkout & Pay' }).click();
    await page.pause();
    await expect(
    page.getByText('Something went wrong while purchasing service', { exact: true })
    ).toBeVisible();





})