const puppeteer = require("puppeteer");


let page;


beforeEach(async () => {

  const browser = await puppeteer.launch();

  page = await browser.newPage();
  //await page.goto("https://github.com/team"); 
});

afterEach(() => {
  page.close();
});



describe("Github page tests", () => {



  beforeEach(async () => {
    //page = await browser.newPage();
    await page.goto("https://github.com/team"); 
  });



  test("The h1 header content" , async () => {
    //const expected = 'GitHub: Where the world builds software · GitHub';

    const expected = 'GitHub · Build and ship software on a single, collaborative platform · GitHub';

    const firstLink = await page.$("header div div a");

    await firstLink.click();
    await page.waitForSelector('h1');
    const title2 = await page.title();
    expect(title2).toEqual(expected);
  }, 60000);
  



  test("The first link attribute", async () => {
    const expected = "#start-of-content";
    const actual = await page.$eval("a", link => link.getAttribute('href'),);
    expect(actual).toEqual(expected);
  }, 30000);





  test("The page contains Sign in button", async () => {
    //const expected = "Sign up for free";

    const expected = "Get started with Team";

   const btnSelector = ".btn-large-mktg.btn-mktg";
    await page.waitForSelector(btnSelector, 
      {visible: true});
    
    const actual = await page.$eval(btnSelector, link => link.textContent );
    expect(actual).toContain(expected);
  }, 30000);



});









describe("Github other page tests", () => {



  beforeEach(async () => {
    //page = await browser.newPage();
    await page.goto("https://github.com/features/copilot"); 
  }, 30000);



  test("The h1 header content after clic on the cat'", async () => {
    //const expected = 'GitHub: Where the world builds software · GitHub';

   //const expected = 'AI that builds with you';

    //const firstLink = await page.$("#h1hero-section-brand-heading");

    const expected = 'GitHub · Build and ship software on a single, collaborative platform · GitHub';

    const firstLink = await page.$("header div div a");

    await firstLink.click();
    await page.waitForSelector('h1');
    const title2 = await page.title();
    expect(title2).toEqual(expected)
  }, 30000);



  test("The first link attribute", async () => {
    const expected = "#start-of-content";
    const actual = await page.$eval("a", link => link.getAttribute('href'), );
    expect(actual).toEqual(expected)
  }, 30000);





  test("The page contains Sign in button", async () => {

    //const expected = "Sign up for free";

    const expected = "Get started for free";

   //const btnSelector = ".btn-large-mktg.btn-mktg";

   const btnSelector = ".Primer_Brand__Button-module__Button___lDruK.Primer_Brand__Button-module__Button--primary___xIC7G";


    await page.waitForSelector(btnSelector, {
      visible: true
    });

    const actual = await page.$eval(btnSelector, link => link.textContent);
    expect(actual).toContain(expected)



  }, 300000);



});










//await page.goto(url, {waitUntil: 'load', timeout: 60000});
