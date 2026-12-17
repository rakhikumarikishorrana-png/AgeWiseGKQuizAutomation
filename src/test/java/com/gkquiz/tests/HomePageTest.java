
package com.gkquiz.tests;

import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

public class HomePageTest extends BaseTest {

    @Test
    public void verifyHomePageTitle() {
        String title = driver.getTitle();

        Assert.assertEquals(title, "AgeWise GK Quiz System");

        System.out.println("Home page title verified successfully.");
    }

    @Test
    public void verifyRegistrationFormDisplayed() {

        Assert.assertTrue(
            driver.findElement(By.id("registration")).isDisplayed()
        );

        System.out.println("Registration form is displayed.");
    }

    @Test
    public void verifyNameAndAgeFields() {

        Assert.assertTrue(
            driver.findElement(By.id("username")).isDisplayed()
        );

        Assert.assertTrue(
            driver.findElement(By.id("age")).isDisplayed()
        );

        System.out.println("Name and Age fields are displayed.");
    }
}
