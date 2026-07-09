import { createBdd } from 'playwright-bdd';
import { HomePage } from '../pages/HomePage';
import {test} from '../fixtures/fixture';

const { Given, When, Then } = createBdd(test);

Given('user launches the application',async({homepage})=>{
    await homepage.launchApplication();
}
)

Then('verify the tittle',async({homepage})=>{
    await homepage.verifyTitle()
})

Then('click on home button',async({homepage})=>{
    await homepage.clickButton();
})

Then('click on product',async({homepage})=>{
    await homepage.clickProduct();
})

Then ('click on cart',async ({homepage})=>{
       await homepage.clickCart();
})


Given('user is on Home', async({homepage}) => {
    await homepage.launchApplication();
  await homepage.verifyTitle()
})

Then('validate the all header options', async({homepage}) => {
  await homepage.clickAPi();
  await homepage.clickTestCases();
})


Given('user clicks on login link', async({homepage}) => {
    await homepage.launchApplication();
  await homepage.clickLogin();
})

Then('the title should be displayed', async({homepage}) => {
  await homepage.clickLogin();
})




