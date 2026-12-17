
package com.gkquiz.tests;

import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

public class RegistrationTest extends BaseTest {

    @Test
    public void verifyNameField() {

        Assert.assertTrue(
            driver.findElement(By.id("username")).isDisplayed()
        );

        System.out.println("Name field is available.");
    }

    @Test
    public void verifyAgeField() {

        Assert.assertTrue(
            driver.findElement(By.id("age")).isDisplayed()
        );

        System.out.println("Age field is available.");
    }

    @Test
    public void verifyUserCanEnterNameAndAge() {

        driver.findElement(By.id("username")).sendKeys("Rahul");

        driver.findElement(By.id("age")).sendKeys("15");

        Assert.assertEquals(
            driver.findElement(By.id("username")).getAttribute("value"),
            "Rahul"
        );

        Assert.assertEquals(
            driver.findElement(By.id("age")).getAttribute("value"),
            "15"
        );

        System.out.println("User can enter name and age successfully.");
    }
}
