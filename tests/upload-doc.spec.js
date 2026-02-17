const {test, expect} = require("@playwright/test")

test("Login", async({page})=>{
    await page.goto("https://login.dev.bizupusa.com/realms/bizupusa/protocol/openid-connect/auth?client_id=react_client&redirect_uri=https%3A%2F%2Fui.dev.bizupusa.com%2F&state=2216c5b1-c466-49a0-baeb-40982a62888c&response_mode=fragment&response_type=code&scope=openid&nonce=4cb5a050-9bca-482d-8553-0c08daa0c532&prompt=login&code_challenge=JdPF6hCt5H5jGRVoxNaZxpz3yNCHppaSv14hPuce6No&code_challenge_method=S256")
    await page.getByLabel("Email").fill("Tarun@bizupusa.com");
    await page.getByLabel("Password").fill("111111!Qq")
    await page.getByRole('checkbox',{name:"Remember this device"}).check();
    await page.getByRole('button',{name:"Log in"}).click();
    await page.getByText("Business Documents").isVisible();
    await page.getByRole('button',{name:"Documents"}).click()
    await page.getByRole('button',{name:"Upload document"}).click();
    
    await page.getByRole('button',{name:"Select files"}).click();
    
    const filePath = "c:/Users/tarun/Downloads/TarunKardam (1).pdf"
    await page.locator('input[type="file"]').setInputFiles(filePath)
    await page.getByRole('button',{name:"Submit"}).click();
    await expect(page.getByText("TarunKardam (1).pdf").first()).toBeVisible();




})