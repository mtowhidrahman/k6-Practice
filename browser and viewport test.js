//////////Basic Browser and Viewport Testing
import { browser } from "k6/browser";
// import {__VU, __ITER} from "k6/execution";

export const options = {
  scenarios: {
    TestingBrowser: {
      // executor: "constant-vus",
      executor: "shared-iterations",
      vus: 2,
      iterations: 3,
      options: {
        browser: {
          type: "chromium",
        },
      },
    },
  },
};

export default async function browserTest() {
  let screenshotCount = 0;

  const page = await browser.newPage();
  await page.setViewportSize({
    //Setiing Viewport Size
    width: 768,
    height: 1024,
  });
  await page.goto("https://www.youtube.com");
  //Taking screenshot
  await page.screenshot({
    fullPage: true, //by Default FALSE
    // path: `screenshot/test-${screenshotCount++}.png`, 
    path: `screenshot/test-vu${__VU}-iter${__ITER}.png`, 
  });
  await page.close();
}

/////////////////                                                     Running Script for Browser
///PS E:\Personal\Automation\k6\Practice>                          $env:K6_BROWSER_HEADLESS="false"
///PS E:\Personal\Automation\k6\Practice>                          k6 run .\browser-test.js
