let string = "abc";
let convertedString = Number(string);  // output => Nan -  Not a number
let convertedString2 = Boolean(string); // output => Returns as true because Non empty string a  truthy value in javascript




let number = 1234;
let convertedNumber = String(number);  // output  =>  "1234"
let convertedNumber2 = Boolean(number); // output => True since any number other than 0 is a truthy value in javascript

let number2 = -1;
console.log(Boolean(number2)); // satisfies that any number other than zero is a truthy value







let boolean = true;
let convertedBoolean = Number(boolean);  // output = 1 because true in javascript is a truthy value ;
let convertedBoolean2 = String(boolean); // output => "true"  because it just converts into  a string ;



//All the above type conversions are explicit type conversions




// Now type of primitive data types

// String  is a string type
// Number is number types
// Boolean is boolean type
// null is object type
// undefined is undefined type
//Big int is bigint type


let number4 = 1234567891n; // it's a bigint type

console.log(typeof number4);  // proved here



// Non primitive data types

// Arrays are  object type
//Object is object type
//Functions are function type



let birthdayWishes = function happyBirthday() {
    console.log("Happy birthday");
}



console.log(typeof birthdayWishes); // Proved that function is a function type




let str1 = "abc";
let str2 = "def";


let str3 = str1 + str2;


console.log(str3);




let str4 = 5;
let str5 = "5";



console.log(str4 == str5);



console.log(str4 + str5); // implicit type conversion




console.log(null >= 0);
console.log(null > 0);
console.log(null < 0);




console.log(undefined == 0);
console.log(undefined >= 0);
console.log(undefined > 0);
console.log(undefined <= 0);
console.log(undefined < 0);



console.log(null == 0);

console.log(2 === "2");






















 




