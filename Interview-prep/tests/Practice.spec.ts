import { test, expect, Page } from '@playwright/test';

test('one' , async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    
})