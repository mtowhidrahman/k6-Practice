import http from "k6/http";
import { check, sleep } from "k6";

// 👇 external libs
import { randomString } from "https://jslib.k6.io/k6-utils/1.4.0/index.js";
import faker from "https://cdnjs.cloudflare.com/ajax/libs/Faker/3.1.0/faker.min.js";

const url = "https://httpbin.org/post";

export const options = {
  vus: 2,
  iterations: 2,
  //Using Built in Threshold
  thresholds: {
    http_req_failed: ["rate<0.1"],
    http_req_duration: ["p(90)<200"], //neagtive case, threshold crossed
    iteration_duration: ["p(90)<5000"],
    http_reqs: ["rate<3"],
  },
};

export default function () {
  // 🔥 Dynamic payload
  const payload = {
    name: faker.name.findName(),
    email: faker.internet.email(),
    job: "QA Engineer",
    userId: randomString(10),
    experience: Math.floor(Math.random() * 5) + 1,
    skills: ["Manual Testing", "Automation", "API Testing"],
    isActive: true,
  };

  const params = {
    headers: {
      "Content-Type": "application/json",
    },
  };

  const res = http.post(url, JSON.stringify(payload), params);

  const body = JSON.parse(res.body);

  console.log("Sent Payload:", payload);
  console.log("Received JSON:", body.json);

  check(res, {
    "status is 200": (r) => r.status === 200,
    "name exists": (r) => body.json.name !== undefined,
    "email exists": () => body.json.email.includes("@"),
    "job is QA Engineer": () => body.json.job === "QA Engineer",
    "userId length ok": () => body.json.userId.length === 10,
  });

  sleep(1);
}
