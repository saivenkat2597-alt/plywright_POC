Feature: Home page

Scenario: validate home page title
Given user launches the application 
Then verify the tittle
And click on home button
And click on product 
And click on cart

Scenario:validate main global header navigation accessibility
Given user is on Home
Then validate the all header options 

Scenario: validte the login gae
Given user clicks on login link
Then the title should be displayed

