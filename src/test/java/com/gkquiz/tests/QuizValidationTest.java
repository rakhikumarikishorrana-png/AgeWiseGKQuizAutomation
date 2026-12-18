
package com.gkquiz.tests;

import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

public class QuizValidationTest extends BaseTest {

    @Test
    public void verifyEmptyName() {

        driver.findElement(By.id("age")).sendKeys("15");

        driver.findElement(By.id("registration"))
              .findElement(By.tagName("button")).click();

        String error = driver.findElement(By.id("error")).getText();

        Assert.assertTrue(error.contains("enter your name"));

        System.out.println("Empty name validation verified.");
    }

    @Test
    public void verifyEmptyAge() {

        driver.findElement(By.id("username")).sendKeys("Rahul");

        driver.findElement(By.id("registration"))
              .findElement(By.tagName("button")).click();

        String error = driver.findElement(By.id("error")).getText();

        Assert.assertTrue(error.contains("valid age"));

        System.out.println("Empty age validation verified.");
    }

    @Test
    public void verifyAgeBelowFive() {

        driver.findElement(By.id("username")).sendKeys("Rahul");
        driver.findElement(By.id("age")).sendKeys("4");

        driver.findElement(By.id("registration"))
              .findElement(By.tagName("button")).click();

        String error = driver.findElement(By.id("error")).getText();

        Assert.assertTrue(error.contains("valid age"));

        System.out.println("Age below 5 validation verified.");
    }

    @Test
    public void verifyAgeAboveHundred() {

        driver.findElement(By.id("username")).sendKeys("Rahul");
        driver.findElement(By.id("age")).sendKeys("101");

        driver.findElement(By.id("registration"))
              .findElement(By.tagName("button")).click();

        String error = driver.findElement(By.id("error")).getText();

        Assert.assertTrue(error.contains("valid age"));

        System.out.println("Age above 100 validation verified.");
    }

    @Test
    public void verifyIncorrectAgeErrorMessage() {

        driver.findElement(By.id("username")).sendKeys("Rahul");
        driver.findElement(By.id("age")).sendKeys("4");

        driver.findElement(By.id("registration"))
              .findElement(By.tagName("button")).click();

        String error = driver.findElement(By.id("error")).getText();

        // Intentional failure for TestNG demonstration
        Assert.assertTrue(
            error.contains("age must be above 18"),
            "Intentional failure: Incorrect expected error message."
        );

        System.out.println("Age error message verified.");
    }

}
