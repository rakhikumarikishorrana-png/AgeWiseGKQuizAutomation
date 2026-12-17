
package com.gkquiz.tests;

import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

public class QuizTest extends BaseTest {

    @Test
    public void verifyQuizQuestionDisplayed() {

        driver.findElement(By.id("username")).sendKeys("Rahul");
        driver.findElement(By.id("age")).sendKeys("15");

        driver.findElement(By.id("registration"))
              .findElement(By.tagName("button")).click();

        Assert.assertTrue(
            driver.findElement(By.id("question")).isDisplayed()
        );

        System.out.println("Quiz question is displayed.");
    }

    @Test
    public void verifyAnswerOptionsDisplayed() {

        driver.findElement(By.id("username")).sendKeys("Amit");
        driver.findElement(By.id("age")).sendKeys("12");

        driver.findElement(By.id("registration"))
              .findElement(By.tagName("button")).click();

        Assert.assertTrue(
            driver.findElement(By.id("options")).isDisplayed()
        );

        System.out.println("Quiz answer options are displayed.");
    }
}
