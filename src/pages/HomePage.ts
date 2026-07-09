import { expect, Page ,Locator } from '@playwright/test';

export class HomePage {
    readonly homeButton : Locator;
    readonly mainPage : Locator;
    readonly product : Locator;
    readonly cart:Locator;
    readonly signin:Locator;
    readonly Testcases:Locator;
    readonly api:Locator;
    readonly login:Locator;

    constructor(private page: Page) {
        this.homeButton =page.getByRole('link',{name:'Home'})
        this.mainPage=page.getByText("Full-Fledged practice website for Automation Engineers")
        this.product=page.getByRole('link',{name:'Products'})
        this.cart=page.getByRole('link',{name :'cart'})
        this.signin=page.locator("//a[contains(text(),'Signup')]")
        this.Testcases=page.locator("//a[contains(text(),'Signup')]")
        this.api=page.locator("//a[contains(text(),'Signup')]")
        this.login=page.locator("a[href='/login']")
    }




   async launchApplication(){
    await this.page.goto('/');
   }

   async verifyTitle(){
    await expect(this.page).toHaveTitle('Automation Exercise');
   }
  
async clickButton(){
    await this.homeButton.click();
    await expect(this.page).toHaveURL("https://www.automationexercise.com/");

}
async clickProduct(){
    await this.product.click();
    await expect(this.page).toHaveURL("https://www.automationexercise.com/products");
}
 
async clickCart(){
    await this.cart.click();
    await expect(this.page).toHaveURL("https://www.automationexercise.com/view_cart");


}

async clickSign(){
    await this.signin.click();
    await expect(this.page).toHaveURL("https://www.automationexercise.com/login");
}

async clickTestCases(){
    await this.Testcases.click();
}
async clickAPi(){
    await this.api.click();
}

async clickLogin(){
    await this.login.click();
    await expect(this.page).toHaveTitle('Automation Exercise - Signup / Login');
}



}

