
package com.gkquiz.tests;

import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;
import org.testng.Assert;
import org.testng.annotations.Test;

public class ScoreTest extends BaseTest {

    public void completeQuiz(String name, String age) {

        driver.findElement(By.id("username")).sendKeys(name);
        driver.findElement(By.id("age")).sendKeys(age);

        driver.findElement(By.id("registration"))
              .findElement(By.tagName("button")).click();

        // Answer all 10 questions
        for (int i = 0; i < 10; i++) {

            // Select the first radio button
            WebElement option = driver.findElement(
                By.cssSelector("#options input[type='radio']")
            );

            option.click();

            // Check the selected answer
            driver.findElement(By.id("checkButton")).click();

            // Move to the next question or final result
            driver.findElement(By.id("nextButton")).click();
        }
    }

    @Test
    public void verifyFinalScoreDisplayed() {

        completeQuiz("Rahul", "15");

        Assert.assertTrue(
            driver.findElement(By.id("finalScore")).isDisplayed()
        );

        System.out.println("Final score is displayed successfully.");
    }

    @Test
    public void verifyPercentageDisplayed() {

        completeQuiz("Amit", "12");

        Assert.assertTrue(
            driver.findElement(By.id("percentage")).isDisplayed()
        );

        System.out.println("Percentage is displayed successfully.");
    }
}
