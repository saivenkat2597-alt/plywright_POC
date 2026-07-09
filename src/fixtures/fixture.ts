import { test as base } from "playwright-bdd";
import { HomePage } from "../pages/HomePage";


type MyFixtures = {
  homepage: HomePage;

};

export const test = base.extend<MyFixtures>({
  homepage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
   
});