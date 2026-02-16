import { http } from "k6/http";

export const options = {
  executor: "shared-iterations",
  vus: 2,
  iterations: 3,
  threshold: {
    http_req_failed: ["rate<0.1"],
    http_get_duration: ["p"]
  },
};

const url = "https://www.google.com";
export default function threshold() {
  http.get(url);
}
