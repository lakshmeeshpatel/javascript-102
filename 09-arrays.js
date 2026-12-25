let myArr = [0, 1, 2, 3, 4, 5, true, "Hitesh"];
//Elements of an arrays can be changed added , removed


console.log(myArr[0]);
console.log(myArr[1]);


let myArr2 = new Array("Hippo", "Rhino", "Lion", 55, false);
myArr2.push("Cheetah");
myArr2.unshift("leopard");

console.log(myArr2);


myArr2.pop();
myArr2.shift();



myArr2.splice(2, 0, "pig", "camel");

console.log(myArr2);




console.log(myArr2.includes("Lion"));

















