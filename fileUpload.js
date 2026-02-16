import { check } from "k6";
import { browser } from "k6/browser";

export const options= {
  scenarios: {
    fileUploadTest: {
      executor: "shared-iterations",
      vus: 1,
      iterations: 2,
      options: {
        browser: {
          type: "chromium",
        },
      },
    },
  },
};

const url = "https://the-internet.herokuapp.com/upload";

export default async function fileUplaod() {
  let page = await browser.newPage();
  await page.goto(url);

  await page.setInputFiles("input[type='file']", {
    name: "Test Files/M. Towhid Rahman Resume.pdf",
  });

  await page.click("#file-submit")

  await page.waitForSelector("#uploaded-files");

  const resultText = await page.textContent("#uploaded-files");

  await check(resultText, {
    "Upload Successfull validation": (r) =>
      r.includes("M. Towhid Rahman Resume"),
  });

  await page.close();
}
