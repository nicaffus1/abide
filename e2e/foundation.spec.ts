import{test,expect}from'@playwright/test';test('navigation, persisted theme, offline reload',async({page,context})=>{await page.goto('/');await expect(page.getByRole('heading',{name:'Rooted in Scripture'})).toBeVisible();await page.getByRole('navigation').getByRole('button',{name:'Scribe'}).click();await expect(page.getByRole('heading',{name:'Scribe',exact:true})).toBeVisible();await page.getByRole('button',{name:'Settings'}).click();await expect(page.getByRole('status')).toHaveText('Settings stored on this device');await page.getByLabel('Garden theme').selectOption('Evening Stillness');await expect(page.getByRole('status')).toHaveText('Settings stored on this device');await page.reload();await expect(page.getByLabel('Garden theme')).toHaveValue('Evening Stillness');await page.getByRole('navigation').getByRole('button',{name:'Garden'}).click();await expect(page.getByRole('heading',{name:'Garden',exact:true})).toBeVisible();await page.evaluate(async()=>{await navigator.serviceWorker.ready});await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);await context.setOffline(true);await page.reload();await expect(page.getByRole('heading',{name:'Garden',exact:true})).toBeVisible();await context.setOffline(false)});
test('complete a sample daily journey',async({page})=>{
 await page.goto('/');
 await page.getByRole('navigation').getByRole('button',{name:'Scribe'}).click();
 await page.getByLabel('Type the verse').fill('But his delight is in the law of the Lord; and in his law doth he meditate day and night.');
 await page.getByRole('button',{name:'Complete verse'}).click();
 await expect(page.getByRole('button',{name:'Copied to manuscript'})).toBeVisible();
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

test('manuscript gates all study, preserves verified copies and unfinished drafts',async({page})=>{
 await page.goto('/');
 await expect(page.getByRole('heading',{name:'My Manuscript'})).toBeVisible();
 await page.getByRole('navigation').getByRole('button',{name:'Memory'}).click();
 await expect(page.getByRole('heading',{name:'Begin with copying.'})).toBeVisible();
 await page.getByRole('navigation').getByRole('button',{name:'Meditate'}).click();
 await expect(page.getByRole('heading',{name:'Begin with copying.'})).toBeVisible();
 await page.getByRole('button',{name:'Copy Scripture'}).click();
 await page.getByLabel('Type the verse').fill('But his delight');
 await page.getByRole('button',{name:'Choose passage'}).click();
 await page.getByLabel('Scripture passage').selectOption('Psalm 1:1');
 await page.getByLabel('Scripture passage').selectOption('Psalm 1:2');
 await expect(page.getByLabel('Type the verse')).toHaveValue('But his delight');
 await page.getByRole('button',{name:'Assisted mode'}).click();
 await page.getByLabel('Type the verse').fill('Xut his delight is in the law of the Lord; and in his law doth he meditate day and night.');
 await expect(page.getByRole('button',{name:'Complete verse'})).toBeDisabled();
 await page.getByLabel('Type the verse').fill('But his delight is in the law of the Lord; and in his law doth he meditate day and night.');
 await page.getByRole('button',{name:'Complete verse'}).click();
 await page.getByRole('navigation').getByRole('button',{name:'Home'}).click();
 await expect(page.getByText('1 verse personally copied')).toBeVisible();
 await page.reload();
 await expect(page.getByText('1 verse personally copied')).toBeVisible();
 await page.getByRole('navigation').getByRole('button',{name:'Meditate'}).click();
 await page.getByRole('button',{name:'Browse books'}).click();await expect(page.getByLabel('Copied book').locator('option')).toHaveCount(1);await page.getByRole('button',{name:'Close browser'}).click();
 await expect(page.getByLabel('Copied passage',{exact:true})).toContainText('But his delight');
 await expect(page.getByRole('button',{name:'Reflect',exact:true})).toHaveCount(0);
 await page.getByRole('navigation').getByRole('button',{name:'Scribe'}).click();
 await page.getByRole('button',{name:'Choose passage'}).click();
 await page.getByLabel('Scripture passage').selectOption('Psalm 1:1');
 await page.getByRole('navigation').getByRole('button',{name:'Memory'}).click();
 await expect(page.getByLabel('Scripture passage')).toHaveValue('Psalm 1:2');
 await expect(page.getByLabel('Scripture passage').locator('option')).toHaveCount(1);
});

test('Sacred Serenity light and dark manuscript colors remain readable',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Settings'}).click();
 await expect(page.getByRole('status')).toHaveText('Settings stored on this device');
 await page.getByLabel('Appearance',{exact:true}).selectOption('light');
 await expect.poll(()=>page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--paper').trim().toLowerCase())).toBe('#eee7da');
 await page.getByRole('navigation').getByRole('button',{name:'Scribe'}).click();
 await page.getByLabel('Type the verse').fill('But his delight is in the law of the Lord; and in his law doth he meditate day and night.');
 await page.getByRole('button',{name:'Complete verse'}).click();
 await page.getByRole('navigation').getByRole('button',{name:'Home'}).click();
 await expect(page.locator('.manuscript-paper')).toHaveCSS('background-color','rgb(251, 245, 233)');
 await expect(page.locator('.manuscript-paper .handwritten').first()).toHaveCSS('color','rgb(64, 56, 45)');
 await page.getByRole('button',{name:'Settings'}).click();
 await page.getByLabel('Appearance',{exact:true}).selectOption('dark');
 await expect.poll(()=>page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--paper').trim().toLowerCase())).toBe('#25221d');
 await page.getByRole('navigation').getByRole('button',{name:'Home'}).click();
 await expect(page.locator('.manuscript-paper')).toHaveCSS('background-color','rgb(52, 46, 37)');
 await expect(page.locator('.manuscript-paper .handwritten').first()).toHaveCSS('color','rgb(238, 228, 212)');
});

test('complete Bible reference navigation and offline copying',async({page,context})=>{
 await page.goto('/');
 await page.getByRole('navigation').getByRole('button',{name:'Scribe'}).click();
 await page.getByRole('button',{name:'Choose passage'}).click();
 await expect(page.getByLabel('Bible book').locator('option')).toHaveCount(66);
 await page.getByLabel('Search Scripture references').fill('John 3:16');
 await page.getByRole('button',{name:'John 3:16',exact:true}).click();
 await expect(page.getByLabel('Scripture passage')).toHaveValue('John 3:16');
 await page.evaluate(async()=>{await navigator.serviceWorker.ready});
 await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
 await context.setOffline(true);
 await page.reload();
 await page.getByRole('button',{name:'Choose passage'}).click();
 await expect(page.getByLabel('Scripture passage')).toHaveValue('John 3:16');
 await page.getByLabel('Bible book').selectOption('Genesis');
 await expect(page.getByLabel('Scripture passage')).toHaveValue('Genesis 1:1');
 await page.getByLabel('Type the verse').fill('In the beginning God created the heaven and the earth.');
 await page.getByRole('button',{name:'Complete verse'}).click();
 await page.getByRole('button',{name:'Write next verse'}).click();
 await expect(page.getByLabel('Scripture passage')).toHaveValue('Genesis 1:2');
 if(await page.getByRole('button',{name:'Done',exact:true}).isVisible()) await page.getByRole('button',{name:'Done',exact:true}).click();
 await page.getByRole('navigation').getByRole('button',{name:'Meditate'}).click();
 await expect(page.getByRole('heading',{name:'Genesis 1 · KJV'})).toBeVisible();
 await expect(page.getByLabel('Copied passage',{exact:true})).toContainText('In the beginning God created');
});
test('legacy manuscript and selected passage survive library expansion',async({page})=>{
 await page.addInitScript(()=>{if(!localStorage.getItem('abide-preview-activity-v1'))localStorage.setItem('abide-preview-activity-v1',JSON.stringify({passage:1,typed:'But his delight',copies:{'Psalm 1:2':{text:'But his delight is in the law of the LORD; and in his law doth he meditate day and night.',date:'2026-12-05T00:00:00Z'}}}));});
 await page.goto('/');
 await expect(page.getByText('1 verse personally copied')).toBeVisible();
 await expect(page.locator('.manuscript-paper')).toContainText('LORD');
 await page.getByRole('navigation').getByRole('button',{name:'Scribe'}).click();
 await expect(page.getByLabel('Scripture passage')).toHaveValue('Psalm 1:2');
 await expect(page.getByLabel('Type the verse')).toHaveValue('But his delight');
});

test('passage range remains active as completed verses advance',async({page})=>{await page.goto('/');await page.getByRole('navigation').getByRole('button',{name:'Scribe'}).click();await page.getByRole('button',{name:'Choose passage'}).click();await page.getByRole('button',{name:'Whole chapter'}).click();await page.getByRole('button',{name:'Start writing'}).click();await expect(page.locator('.writing-source')).toContainText('Psalm 1:1');await expect(page.locator('.writing-source')).toContainText('1/6');await page.getByLabel('Type the verse').fill('Blessed is the man that walketh not in the counsel of the ungodly, nor standeth in the way of sinners, nor sitteth in the seat of the scornful.');await page.getByRole('button',{name:'Complete verse'}).click();await page.getByRole('button',{name:'Write next verse'}).click();await expect(page.locator('.writing-source')).toContainText('Psalm 1:2');await expect(page.locator('.writing-source')).toContainText('2/6');await expect(page.locator('.writing-source')).toContainText('1/6 copied');await expect(page.getByLabel('Type the verse')).toBeVisible();await expect(page.locator('.writing-source')).toBeVisible();});

test('home displays running build identifier',async({page})=>{await page.goto('/');await expect(page.getByLabel('Application build')).toHaveText(/^Build [0-9a-f]{7}$/);});

test('search accepts a range and corrects out-of-bounds verses',async({page})=>{await page.goto('/');await page.getByRole('navigation').getByRole('button',{name:'Scribe'}).click();await page.getByRole('button',{name:'Choose passage'}).click();await page.getByLabel('Search Scripture references').fill('psalm 1:1-7');await expect(page.getByText('Adjusted to Psalm 1:1–6 to match available verses.')).toBeVisible();await page.getByRole('button',{name:'Psalm 1:1–6',exact:true}).click();await expect(page.getByRole('button',{name:'Choose passage'})).toContainText('Psalm 1:1–6');await expect(page.locator('.writing-source')).toContainText('1/6');await page.getByRole('button',{name:'Choose passage'}).click();await page.getByLabel('Search Scripture references').fill('John 1:1-4');await page.getByLabel('Search Scripture references').press('Enter');await expect(page.getByRole('button',{name:'Choose passage'})).toContainText('John 1:1–4');await expect(page.locator('.writing-source')).toContainText('1/4');});

test('assisted Scribe preserves canonical words and displays earlier verses',async({page})=>{await page.goto('/');await page.getByRole('navigation').getByRole('button',{name:'Scribe'}).click();await page.getByRole('button',{name:'Choose passage'}).click();await page.getByLabel('Search Scripture references').fill('Psalm 1:1-2');await page.getByLabel('Search Scripture references').press('Enter');await page.getByLabel('Type the verse').fill('blessed is the man that walketh not in the counsel of the ungodly nor standeth in the way of sinners nor sitteth in the seat of the scornful');await page.getByRole('button',{name:'Complete verse'}).click();await page.getByRole('button',{name:'Write next verse'}).click();await expect(page.locator('.earlier-source')).toContainText('Blessed is the man');await page.getByLabel('Type the verse').fill('but his delight is in the law of the lord and in his law doth he meditate day and night');await page.getByRole('button',{name:'Complete verse'}).click();await page.getByRole('navigation').getByRole('button',{name:'Home'}).click();await expect(page.getByLabel('Psalm 1 copied verses')).toContainText('But his delight');await expect(page.locator('.chapter-page')).toContainText('2/6 copied');});

test('Scribe shows previously copied chapter verses outside the selected range and Meditate reads copied passages only',async({page})=>{await page.addInitScript(()=>{if(!localStorage.getItem('abide-preview-activity-v1'))localStorage.setItem('abide-preview-activity-v1',JSON.stringify({passageRef:'Psalm 1:5',rangeStart:'Psalm 1:5',rangeEnd:'Psalm 1:5',copies:{'Psalm 1:1':{text:'Blessed is the man that walketh not in the counsel of the ungodly, nor standeth in the way of sinners, nor sitteth in the seat of the scornful.',date:'2026-12-05T00:00:00Z'},'Psalm 1:2':{text:'But his delight is in the law of the Lord; and in his law doth he meditate day and night.',date:'2026-12-05T00:00:00Z'}}}));});await page.goto('/');await page.getByRole('navigation').getByRole('button',{name:'Scribe'}).click();await expect(page.locator('.earlier-source')).toHaveCount(1);await expect(page.locator('.earlier-source')).toContainText('But his delight');await expect(page.locator('.active-source')).toContainText('Therefore the ungodly');await page.getByLabel('Type the verse').fill('Therefore');await page.locator('.writing-source').evaluate(el=>{el.style.maxHeight='120px';el.style.flex='0 0 120px';el.scrollTop=0;});await expect.poll(()=>page.locator('.writing-source').evaluate(el=>el.scrollHeight>el.clientHeight)).toBe(true);await page.getByLabel('Type the verse').fill('Therefore the');await expect.poll(()=>page.locator('.writing-source').evaluate(el=>el.scrollTop)).toBeGreaterThan(0);await page.getByRole('button',{name:'Done',exact:true}).click();await page.getByRole('navigation').getByRole('button',{name:'Meditate'}).click();await expect(page.getByLabel('Copied passage',{exact:true})).toContainText('Blessed is the man');await expect(page.getByLabel('Copied passage',{exact:true})).toContainText('But his delight');await expect(page.getByLabel('Copied passage',{exact:true})).not.toContainText('Therefore the ungodly');await page.getByLabel('Search copied passages').fill('Psalm 1:1-6');await page.getByRole('button',{name:'Psalm 1:1–6 · 2 copied'}).click();await expect(page.getByLabel('Copied passage',{exact:true}).locator('p')).toHaveCount(2);await page.getByLabel('Search copied passages').fill('Psalm 1:5');await expect(page.getByText('No copied verses in this passage.')).toBeVisible();});

test('assisted typing automatically corrects completed words rather than using keyboard autocorrect',async({page})=>{await page.goto('/');await page.getByRole('navigation').getByRole('button',{name:'Scribe'}).click();const input=page.getByLabel('Type the verse');await expect(input).toHaveAttribute('autocorrect','off');await expect(input).toHaveAttribute('spellcheck','false');await input.fill('But his deligth');await expect(input).toHaveValue('But his deligth');await input.press('Space');await expect(input).toHaveValue('But his delight ');await expect(page.getByRole('button',{name:'Complete verse'})).toBeDisabled();});

test('garden motion is scoped to the garden and manuscript browser lists only copied books and chapters',async({page})=>{await page.addInitScript(()=>{if(!localStorage.getItem('abide-preview-activity-v1'))localStorage.setItem('abide-preview-activity-v1',JSON.stringify({passageRef:'Genesis 1:1',copies:{'Genesis 1:1':{text:'In the beginning God created the heaven and the earth.',date:'2026-12-05T00:00:00Z'},'Psalm 1:2':{text:'But his delight is in the law of the Lord; and in his law doth he meditate day and night.',date:'2026-12-05T00:00:00Z'}}}));});await page.goto('/');await expect(page.locator('.scene.animated')).toHaveCount(0);await page.getByRole('navigation').getByRole('button',{name:'Garden'}).click();await expect(page.locator('.garden-artwork .garden-light-motion')).toHaveCount(1);await expect(page.locator('.garden-artwork .tree-sway')).toHaveCount(0);await page.getByRole('navigation').getByRole('button',{name:'Meditate'}).click();await expect(page.locator('.garden-light-motion')).toHaveCount(0);await page.getByRole('button',{name:'Browse books'}).click();await expect(page.getByLabel('Copied book').locator('option')).toHaveCount(2);await page.getByLabel('Copied book').selectOption('Psalm');await expect(page.locator('.chapter-grid button')).toHaveCount(1);await page.getByRole('button',{name:'Psalm 1',exact:true}).click();await expect(page.getByLabel('Copied passage',{exact:true})).toContainText('But his delight');await expect(page.getByLabel('Copied passage',{exact:true})).not.toContainText('In the beginning');});

test('Scribe retains only the three immediately preceding verified verses before and during typing',async({page})=>{await page.addInitScript(()=>{if(!localStorage.getItem('abide-preview-activity-v1'))localStorage.setItem('abide-preview-activity-v1',JSON.stringify({passageRef:'Psalm 1:5',rangeStart:'Psalm 1:5',rangeEnd:'Psalm 1:5',copies:{'Psalm 1:1':{text:'Blessed is the man that walketh not in the counsel of the ungodly, nor standeth in the way of sinners, nor sitteth in the seat of the scornful.',date:'2026-12-05T00:00:00Z'},'Psalm 1:2':{text:'But his delight is in the law of the Lord; and in his law doth he meditate day and night.',date:'2026-12-05T00:00:00Z'},'Psalm 1:3':{text:'And he shall be like a tree planted by the rivers of water, that bringeth forth his fruit in his season; his leaf also shall not wither; and whatsoever he doeth shall prosper.',date:'2026-12-05T00:00:00Z'},'Psalm 1:4':{text:'The ungodly are not so: but are like the chaff which the wind driveth away.',date:'2026-12-05T00:00:00Z'}}}));});await page.goto('/');await page.getByRole('navigation').getByRole('button',{name:'Scribe'}).click();await expect(page.locator('.earlier-source')).toHaveCount(3);await expect(page.locator('.writing-source')).not.toContainText('Blessed is the man');await expect(page.locator('.earlier-source').first()).toContainText('But his delight');await page.getByLabel('Type the verse').fill('Therefore');await expect(page.locator('.earlier-source')).toHaveCount(3);await expect(page.locator('.active-source')).toContainText('Therefore the ungodly');});

test('Memory recall remains usable in a keyboard-sized viewport',async({page})=>{await page.goto('/');await page.getByRole('navigation').getByRole('button',{name:'Scribe'}).click();await page.getByLabel('Type the verse').fill('But his delight is in the law of the Lord; and in his law doth he meditate day and night.');await page.getByRole('button',{name:'Complete verse'}).click();await page.getByRole('navigation').getByRole('button',{name:'Memory'}).click();await page.getByRole('button',{name:'Continue practice'}).click();await page.getByLabel('Recall Scripture').focus();await expect(page.locator('html')).toHaveClass(/memory-focus/);await page.setViewportSize({width:390,height:330});await expect.poll(async()=>page.getByRole('button',{name:'Continue practice'}).evaluate(e=>e.getBoundingClientRect().bottom)).toBeLessThanOrEqual(330);await expect(page.getByLabel('Memory verse prompt')).toBeVisible();await expect(page.getByLabel('Recall Scripture')).toBeVisible();await expect.poll(()=>page.getByLabel('Recall Scripture').evaluate(e=>e.getBoundingClientRect().height)).toBeLessThanOrEqual(52);await expect.poll(()=>page.getByLabel('Memory verse prompt').evaluate(e=>e.getBoundingClientRect().top)).toBeGreaterThanOrEqual(0);await expect(page.getByRole('navigation')).toBeHidden();await page.getByRole('button',{name:'Reveal verse'}).click();await expect(page.getByLabel('Memory verse prompt')).toContainText('But his delight');await page.getByRole('button',{name:'Done',exact:true}).click();await expect(page.locator('html')).not.toHaveClass(/memory-focus/);});

test('garden growth reflects preserved manuscript activity',async({page})=>{await page.goto('/');await page.getByRole('navigation').getByRole('button',{name:'Garden'}).click();await expect(page.getByLabel('Garden growth')).toContainText('Planted');await page.getByRole('navigation').getByRole('button',{name:'Scribe'}).click();await page.getByLabel('Type the verse').fill('But his delight is in the law of the Lord; and in his law doth he meditate day and night.');await page.getByRole('button',{name:'Complete verse'}).click();await page.getByRole('navigation').getByRole('button',{name:'Garden'}).click();await expect(page.getByLabel('Garden growth')).toContainText('Sprouting');await page.reload();await expect(page.getByLabel('Garden growth')).toContainText('Sprouting');await expect(page.locator('.scene.animated')).toHaveCount(0);});

test('garden is a quiet Scripture view with theme controls only in settings',async({page})=>{
 await page.goto('/');
 await page.getByRole('navigation').getByRole('button',{name:'Garden'}).click();
 await expect(page.locator('.garden-caption')).toContainText('If ye abide in me, and my words abide in you');
 await expect(page.locator('.garden-caption')).toContainText('John 15:7');
 await expect(page.locator('.theme-pills')).toHaveCount(0);
 await expect(page.getByLabel('Garden theme')).toHaveCount(0);
 await page.getByRole('button',{name:'Settings'}).click();
 await expect(page.getByLabel('Garden theme')).toBeVisible();
});

test('temporary growth preview never changes actual growth',async({page})=>{
 await page.goto('/');await page.getByRole('navigation').getByRole('button',{name:'Garden'}).click();
 const slider=page.getByLabel('Temporary growth preview');await expect(slider).toHaveValue('0');
 await slider.fill('49');await expect(page.getByLabel('Garden growth')).toContainText('Fruitful');await expect(page.locator('.garden-artwork svg')).toHaveAttribute('aria-label',/Fruitful tree/);
 await page.getByRole('button',{name:'Reset to actual'}).click();await expect(slider).toHaveValue('0');
 await slider.fill('5');await page.reload();await expect(page.getByLabel('Garden growth')).toContainText('Planted');
});

test('mature garden shows six grafts and time preview is temporary',async({page})=>{
 await page.goto('/');await page.getByRole('navigation').getByRole('button',{name:'Garden'}).click();
 await page.getByLabel('Temporary growth preview').fill('49');
 await expect(page.locator('.garden-artwork [data-graft]')).toHaveCount(6);
 await expect(page.locator('.garden-artwork svg')).toHaveAttribute('preserveAspectRatio','xMidYMid meet');
 await page.getByLabel('Time of day preview').fill('0');
 await expect(page.getByLabel('Garden growth')).toContainText('Morning light');
 await page.getByRole('button',{name:'Reset to actual'}).click();
 await expect(page.getByLabel('Garden growth')).toContainText('Planted');
});

test('grafts progress gradually and remain part of a single garden scene',async({page})=>{await page.goto('/');await page.getByRole('navigation').getByRole('button',{name:'Garden'}).click();const slider=page.getByLabel('Temporary growth preview');await slider.fill('8');await expect(page.locator('.garden-artwork [data-graft="Kiwi"]')).toHaveAttribute('data-phase','0');await slider.fill('14');await expect(page.locator('.garden-artwork [data-graft="Kiwi"]')).toHaveAttribute('data-phase','6');await slider.fill('49');await expect(page.locator('.garden-artwork [data-graft]')).toHaveCount(6);await expect(page.locator('.backdrop .sacred-scene')).toHaveCount(0);});

test('mature garden stays static with only lightweight optional motion',async({page})=>{
 await page.goto('/');await page.getByRole('navigation').getByRole('button',{name:'Garden'}).click();
 await page.getByLabel('Temporary growth preview').fill('49');
 await expect(page.locator('.garden-artwork [data-graft]')).toHaveCount(6);
 await expect(page.locator('.garden-artwork svg filter')).toHaveCount(0);
 await expect(page.locator('.garden-artwork .tree-sway')).toHaveCount(0);
 await expect(page.locator('.garden-light-leaf')).toHaveCount(1);
 await expect(page.locator('.garden-light-fruit')).toHaveCount(1);
 await page.emulateMedia({reducedMotion:'reduce'});await expect(page.locator('.garden-light-motion')).toBeHidden();
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.getByRole('button',{name:'Settings'}).click();await expect(page.locator('.garden-light-motion')).toHaveCount(0);
 await page.getByLabel('Garden animations').uncheck();await page.getByRole('navigation').getByRole('button',{name:'Garden'}).click();
 await expect(page.locator('.garden-light-motion')).toHaveCount(0);
});

test('garden themes change the landscape without adding another tree or SVG filters',async({page})=>{await page.goto('/');await page.getByRole('button',{name:'Settings'}).click();await page.getByLabel('Garden theme').selectOption('Evening Stillness');await page.getByRole('navigation').getByRole('button',{name:'Garden'}).click();await expect(page.locator('.garden-artwork [data-scenery="Evening Stillness"]')).toHaveCount(1);await expect(page.locator('.backdrop .sacred-scene')).toHaveCount(0);await expect(page.locator('.backdrop svg filter')).toHaveCount(0);await page.getByLabel('Time of day preview').fill('3');await expect(page.locator('.garden-artwork [data-scenery="Evening Stillness"]')).toHaveCount(1);});

test('garden keeps tree and foreground aligned in a non scrolling phone viewport',async({page})=>{await page.setViewportSize({width:393,height:852});await page.goto('/');await page.getByRole('navigation').getByRole('button',{name:'Garden'}).click();await expect(page.locator('.brand-mark svg')).toHaveCount(1);await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href',/abide-app-180\.png$/);await expect(page.locator('.garden-artwork svg [data-ground-plane]')).toHaveCount(1);await page.getByLabel('Temporary growth preview').fill('49');await expect(page.locator('.garden-artwork [data-graft]')).toHaveCount(6);expect(await page.evaluate(()=>document.documentElement.scrollHeight<=window.innerHeight+1)).toBe(true);const rect=await page.getByLabel('Time of day preview').boundingBox();expect(rect!.y+rect!.height).toBeLessThan(852);});
