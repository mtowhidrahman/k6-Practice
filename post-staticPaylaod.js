/////////////static and dynamic http-post for k6 
import http from "k6/http";
import { check, sleep } from "k6";

let payload = JSON.parse(open("./payload.json"));
let url = "https://httpbin.org/post";

// export const options = {
//   vus: 2,
//   duration: "5s",
// };

console.log("Payload is ", payload);

export default function httpPost() {
  let res = http.post(url, JSON.stringify(payload));


  console.log("Response ", JSON.parse(res.body).json);
  console.log("Response Skills [1]:", JSON.parse(res.body).json.skills[1]);
  console.log("Response for true to false ", !(JSON.parse(res.body).json.isActive));

  check(res, {
    "Status Code Verificaiton: ": (res) => res.status === 200,
    "Name Check from Payload: ": (res) => JSON.parse(res.body).json.name==="Mama"
  });
}



/////////////////without JSON.parse - String Only 
// import http from "k6/http";
// import { check, sleep } from "k6";

// let payload = open("./payload.json");
// let url = "https://httpbin.org/post";

// export const options = {
//   vus: 7,
//   duration: "5s",
// };

// console.log("Payload is ", payload);

// export default function httpPost() {
//   let res = http.post(url, payload);
//   console.log("Paylaod ", payload);
//   console.log("Response ", res.body);

//   check(res, {
//     "Status Code Verificaiton: ": (res) => res.status === 200,
//     "Name Check from Payload: ": (res) => res.body.includes("name"),
//   });
// }
