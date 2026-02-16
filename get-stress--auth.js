////////////////////////// Basic http get Function

// import http from "k6/http";

// export const opitons = {
//   vus: 10,
//   iterations: 20,
// };

// export default function checkAuthParams () {
//   http.get("https://httpbin.org/headers");
// }

////////////////////////////Added Stages for Stress Testing Options
// import http from "k6/http";

// const url = "https://httpbin.org/headers";

// export const options = {
//   stages: [
//     { duration: "30s", target: 200 },
//     { duration: "1m", target: 200 },
//     { duration: "0s", target: 0 },
//   ]
// };

// export default function stressTest() {
//   http.get(url);
// }

//////////////////Added URL, Check and Params for auth header
import http from "k6/http";
import { check, sleep } from "k6";

const token = "testToken"

const parameters = {
  headers: {
    Authorization: `Bearer ${token}` ,
    Status: "teri ma ki chut",
  },
};

const url = "https://httpbin.org/headers";

export default function checkAuthParams() {
  let response = http.get(url, parameters);
  sleep(1);

  console.log('================ RESPONSE BODY ================');
  console.log(response.body);
  console.log('==============================================');

  check(response, {
    "Check Response Status": (res) => res.status === 200,
    "Check Auth Token": (res) =>
      JSON.parse(res.body).headers.Authorization === "Bearer testToken",
    "Chut Check": (res) =>
      JSON.parse(res.body).headers.Status === "teri ma ki chut",
  });
}
