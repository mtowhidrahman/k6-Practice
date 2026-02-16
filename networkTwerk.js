//////////k6 doesn't support throttle network anymore!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

import { browser, networkProfiles } from "k6/browser";

export const options = {
  scenarios: {
    networkTwerk: {
      executor: "shared-iterations",
      options: {
        browser: {
          type: "chromium",
        },
      },
    },
  },
};

export default function networkTwerk() {
  const page = browser.newPage();
  page.throttleNetwork(networkProfiles["Slow 3G"]);
  page.goto("https://www.google.com");
  page.close();
}
