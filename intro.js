// //Very Very Basic
// import http from 'k6/http';

// export default function(){
//     http.get('https://test.k6.io')
// }




////Basic 2 - Pasing Options VUs, Duration
// import http from 'k6/http'

// export const options = {
//     vus:5,
//     duration: "10s"
// }
// export default function (){
//     http.get('https://test.k6.io')
// }




////Basic 2 - Pasing Options VUs, Iterations
// import http from "k6/http";

// const options = {
//     vus:10,
//     iterations:20
// }

// export default function(){
//     http.get("https://test.k6.io")
// }




////Basic 3 - Pasing Options VUs, Iterations, Duration
// import http from "k6/http";

// const options = {
//   vus: 10,
//   iterations: 20,
//   duration: "10s",
// };

// export default function () {
//   http.get("https://test.k6.io");
// }



////Basic 3 - Pasing Options for vus, iterations during run
import http from "k6/http";

export default function () {
  http.get("https://test.k6.io");
}
