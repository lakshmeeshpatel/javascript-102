let date1 = new Date();
console.log(date1);
let date2 = new Date().getDate();
console.log(date2);

let date3 = new Date().toString();
console.log(date3);


let date4 = new Date().toLocaleString();
console.log(date4);


let date5 = new Date().toLocaleDateString();
console.log(date5);



let date6 = new Date().toDateString();
console.log(date6);



let date7 = new Date("2023 06 28");
console.log(date7.toLocaleString());
console.log(date7.toString());
console.log(date7.toLocaleDateString());
console.log(date7.toDateString());



let timeStamp = Date.now();
console.log(timeStamp);

