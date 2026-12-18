# AgeWise GK Quiz Automation

## Project Overview
AgeWise GK Quiz Automation is a Selenium WebDriver and TestNG-based automation testing project for an age-wise General Knowledge Quiz application. It verifies registration, age-group selection, quiz functionality, answer validation, and score calculation.

## Technologies Used
- Java
- Selenium WebDriver
- TestNG
- Maven
- Eclipse IDE
- Google Chrome

## Modules Tested
- Home Page
- Registration
- Age Group Selection
- Quiz Questions
- Quiz Answer Options
- Score Calculation
- Percentage Calculation
- Input Validation

## Testing Summary

| Test Result | Count |
|---|---:|
| Total Test Cases | 18 |
| Passed | 16 |
| Failed | 2 |
| Skipped | 0 |
| Errors | 0 |

## Intentional Negative Test Cases
Two deliberately failing assertions are included to demonstrate negative testing and TestNG failure reporting.

1. verifyIncorrectAgeGroup
2. verifyIncorrectAgeErrorMessage

These are demonstration failures caused by intentionally incorrect expected values, not confirmed application defects.

## Project Features
- Automated browser testing using Selenium WebDriver.
- Test execution using TestNG.
- Positive and negative test scenarios.
- Registration and age validation.
- Quiz functionality verification.
- Automated test execution reports.

## How to Run
1. Clone or download this repository.
2. Import the project into Eclipse as an Existing Maven Project.
3. Update Maven dependencies.
4. Open `testng.xml`.
5. Run as TestNG Suite.

## Test Reports
Maven Surefire reports are generated in:

`target/surefire-reports`

## Author
Rakhikumari Kishor Rana

GitHub: https://github.com/rakhikumarikishorrana-png
