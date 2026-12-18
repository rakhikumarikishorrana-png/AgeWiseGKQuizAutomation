
package com.gkquiz.tests;

import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

public class AgeGroupTest extends BaseTest {

    @Test
    public void verifyEasyAgeGroup() {

        driver.findElement(By.id("username")).sendKeys("Rahul");
        driver.findElement(By.id("age")).sendKeys("7");

        driver.findElement(By.id("registration"))
              .findElement(By.tagName("button")).click();

        Assert.assertTrue(
            driver.findElement(By.id("ageGroup"))
                  .getText().contains("Easy")
        );

        System.out.println("Easy age group verified.");
    }

    @Test
    public void verifyBeginnerAgeGroup() {

        driver.findElement(By.id("username")).sendKeys("Amit");
        driver.findElement(By.id("age")).sendKeys("10");

        driver.findElement(By.id("registration"))
              .findElement(By.tagName("button")).click();

        Assert.assertTrue(
            driver.findElement(By.id("ageGroup"))
                  .getText().contains("Beginner")
        );

        System.out.println("Beginner age group verified.");
    }

    @Test
    public void verifyIncorrectAgeGroup() {

        driver.findElement(By.id("username")).sendKeys("Rahul");
        driver.findElement(By.id("age")).sendKeys("7");

        driver.findElement(By.id("registration"))
              .findElement(By.tagName("button")).click();

        // Intentional failure for TestNG demonstration
        Assert.assertTrue(
            driver.findElement(By.id("ageGroup"))
                  .getText().contains("Beginner"),
            "Intentional failure: Age 7 should belong to Easy group."
        );

        System.out.println("Age group validation completed.");
    }

}
