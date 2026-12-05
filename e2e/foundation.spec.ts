import{test,expect}from'@playwright/test';test('navigation, persisted theme, offline reload',async({page,context})=>{await page.goto('/');await expect(page.getByRole('heading',{name:'Rooted in Scripture'})).toBeVisible();await page.getByRole('navigation').getByRole('button',{name:'Type'}).click();await expect(page.getByRole('heading',{name:'Transcribe',exact:true})).toBeVisible();await page.getByRole('button',{name:'Settings'}).click();await expect(page.getByRole('status')).toHaveText('Settings stored on this device');await page.getByLabel('Garden theme').selectOption('Evening Stillness');await expect(page.getByRole('status')).toHaveText('Settings stored on this device');await page.reload();await expect(page.getByLabel('Garden theme')).toHaveValue('Evening Stillness');await page.getByRole('navigation').getByRole('button',{name:'Garden'}).click();await expect(page.getByRole('heading',{name:'Evening Stillness'})).toBeVisible();await page.evaluate(async()=>{await navigator.serviceWorker.ready});await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);await context.setOffline(true);await page.reload();await expect(page.getByRole('heading',{name:'Evening Stillness'})).toBeVisible();await context.setOffline(false)});
test('complete a sample daily journey',async({page})=>{
 await page.goto('/');
 await page.getByRole('navigation').getByRole('button',{name:'Type'}).click();
 await page.getByLabel('Type the verse').fill('But his delight is in the law of the LORD; and in his law doth he meditate day and night.');
 await page.getByRole('button',{name:'Complete verse'}).click();
 await expect(page.getByRole('button',{name:'Completed today'})).toBeVisible();
 await page.getByRole('navigation').getByRole('button',{name:'Memory'}).click();
 for(let i=0;i<4;i++) await page.getByRole('button',{name:'Continue practice'}).click();
 await expect(page.getByRole('button',{name:'Practice complete'})).toBeVisible();
 await page.getByRole('navigation').getByRole('button',{name:'Meditate'}).click();
 await page.getByRole('button',{name:'Journal',exact:true}).click();
 await page.getByLabel('Private journal').fill('A private reflection.');
 await page.getByRole('button',{name:'Finish reflection'}).click();
 await page.getByRole('navigation').getByRole('button',{name:'Home'}).click();
 await expect(page.getByText('3/3',{exact:true})).toBeVisible();
 await page.reload();
 await expect(page.getByText('3/3',{exact:true})).toBeVisible();
});
