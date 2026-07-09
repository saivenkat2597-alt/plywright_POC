// Generated from: src\features\HomePage.feature
import { test } from "../../../src/fixtures/fixture.ts";

test.describe('Home page', () => {

  test('validate home page title', async ({ Given, Then, And, homepage }) => { 
    await Given('user launches the application', null, { homepage }); 
    await Then('verify the tittle', null, { homepage }); 
    await And('click on home button', null, { homepage }); 
    await And('click on product', null, { homepage }); 
    await And('click on cart', null, { homepage }); 
  });

  test('validate main global header navigation accessibility', async ({ Given, Then, homepage }) => { 
    await Given('user is on Home', null, { homepage }); 
    await Then('validate the all header options', null, { homepage }); 
  });

  test('validte the login gae', async ({ Given, Then, homepage }) => { 
    await Given('user clicks on login link', null, { homepage }); 
    await Then('the title should be displayed', null, { homepage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('src\\features\\HomePage.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user launches the application","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Outcome","textWithKeyword":"Then verify the tittle","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"And click on home button","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"And click on product","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"And click on cart","stepMatchArguments":[]}]},
  {"pwTestLine":14,"pickleLine":10,"tags":[],"steps":[{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given user is on Home","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then validate the all header options","stepMatchArguments":[]}]},
  {"pwTestLine":19,"pickleLine":14,"tags":[],"steps":[{"pwStepLine":20,"gherkinStepLine":15,"keywordType":"Context","textWithKeyword":"Given user clicks on login link","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Then the title should be displayed","stepMatchArguments":[]}]},
]; // bdd-data-end