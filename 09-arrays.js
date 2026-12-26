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


myArr2[5] = "Octopus";

console.log(myArr2);




myArr2.sort();

console.log(myArr2);


myArr2.push(77);


myArr2.sort();

console.log(myArr2);



myArr2.sort().reverse();

console.log(myArr2);

let myArr3 = myArr2.join("  ")


console.log(myArr3);




let myArr4 = myArr2.slice(0, 3);

console.log(myArr4);



let marvelHeroes = ["Iron Man", "Thor", "Captain Americe", "Ant Man"]
let dcHeroes = ["Batman" , "Aquaman" , "Wonder woman" , "Superman"]


let combinedHeroes = [...marvelHeroes, ...dcHeroes];

console.log(combinedHeroes);






//rest parameters
function happyBirthday(...element) {
    

    console.log(`Happy Birthday to ${element}`)






}

let elements = combinedHeroes;


happyBirthday(elements);





let bbtChars = ["Leonard", "Sheldon", "Raj", "Howard", "Penny"];
let friendsChars = ["Ross", "Joey", "Chandler", "Phoebe", "Monica", "Rachel"];

console.log(bbtChars.concat(friendsChars));


let sitcomChars = bbtChars.concat(friendsChars);

console.log(sitcomChars);


console.log([...friendsChars, ...bbtChars]);


let sitcomChars2 = [...bbtChars, ...friendsChars];


console.log(sitcomChars2);















