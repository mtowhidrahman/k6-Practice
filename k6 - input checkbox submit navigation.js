import http from "k6/http";
import { check, sleep } from "k6";
import { browser } from "k6/browser";

export const options = {
  scenarios: {
    inputCheckoxNavigation: {
      executor: "shared-iterations",
      vus: 2,
      iterations: 2,
      options: {
        browser: {
          type: "chromium",
          ignoreHTTPSErrors: true,
        },
      },
    },
  },
};

// export default async function inputCheckoxNavigation() {
//   const page = await browser.newPage();
//   await page.goto("http://uitestingpage.com", {
//     waitUntill: "domcontentloaded",
//   });

//   await page.fill("#user_input", "text field");
//   await page.fill("#keyseditbox", "Action Keys");
//   await page.click('input[type="checkbox"]');

//   // await Promise.all([page.waitForNavigation(), page.click(".nav-Link")]);
//   // page.click('page.locator("navbar-nav") .nav-link');
//   await page.click('button:has-text("Frames")');

//   await page.waitForSelector("#framename");

//   const navPageText = await page.textContent("#framename");

//   check(navPageText, {
//     "Frames Button Click Validaiton": (nav) => nav === "Frame 1",
//   });
//   await page.close();
// }

export default async function inputCheckoxNavigation() {
  const page = await browser.newPage();

  await page.goto("http://uitestingpage.com", {
    waitUntil: "domcontentloaded",
  });

  await page.fill("#user_input", "text field");
  await page.fill("#keyseditbox", "Action Keys");
  await page.click('input[type="checkbox"]');

  // Frames button click (same page action)
  await page.click('button:has-text("Frames")');

  // wait until content really changes
  await page.waitForFunction(() => {
    const el = document.querySelector("#framename");
    return el && el.textContent === "Frame 1";
  });

  const navPageText = await page.textContent("#framename");

  check(navPageText, {
    "Frames Button Click Validation": (nav) => nav === "Frame 1",
  });

  await page.close();
}

