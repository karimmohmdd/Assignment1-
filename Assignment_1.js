// 1)

let stNum = "123";
let num = Number(stNum) + 7;
console.log(num);
// bonus 
let num1 = +'123' + 7;
console.log(num1);

console.log('--------------------------------')

//2) 

let input1 = 0
if(input1 == false){
    console.log('invalid');
}  else{
    console.log('Okay');
}

console.log('--------------------------------')

//3)

for(let i = 0 ; i <= 10 ; i++){
    if(i % 2 == 0){continue}
    console.log(i)
}

console.log('--------------------------------')


//4

let arr1 = [1,2,3,4,5]
let arr2 = arr1.filter((num) => {return num % 2 === 0 })
console.log(arr2);

console.log('--------------------------------');

// 5

let arr3 = [1, 2, 3];
let arr4 = [4, 5, 6];
let arr5 = [...arr3 , ...arr4 ];
console.log(arr5);

console.log('--------------------------------');

//6

let day = 7
switch(day){
    case 1:console.log("Sunday")
    break;
    case 2:console.log("Monday")
    break;
    case 3:console.log("tuesday")
    break;
    case 4:console.log("wednesday")
    break;
    case 5:console.log("Thrusday")
    break;
    case 6:console.log("Friday")
    break;
    case 7:console.log("Saturday")
    break;  
}

console.log('--------------------------------');

//7 

let arrLen = ["a", "ab", "abc" , "lsdndkjnfwn"];
let arrlen2 = arrLen.map((i) => {return i.length})
console.log(arrlen2);

console.log('--------------------------------');

//8

function div3_5(num){
    if (num % 3 == 0 && num % 5 == 0){
        console.log('Valid')
    }else{
        console.log('invalid')
    }
}
div3_5(15)

console.log('--------------------------------');

// 9 

const fun1 = (num) => {return num ** 2}
console.log(fun1(5))

console.log('--------------------------------');

//10


let { name , age } = {
    name : 'Karim',
    age : 21
}

console.log(`${name} is ${age} years old`);

console.log('--------------------------------');
//11

function sumAll(...nums){
    sum = 0
    for(let i = 0 ; i < nums.length; i++){
        sum += nums[i];
    }
    return sum
}

console.log(sumAll(1,2,3,4,5));

console.log('--------------------------------');

// 12

function delaySuccess() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Success');
        }, 3000);
    });
}

delaySuccess().then((message) => {
    console.log(message);
});




//13

function largest(nums1){
    var max = 0
    for(let i = 0 ; i < nums1.length ; i++ ){
        if (nums1[i] > max){
            max = nums1[i];
        }
    }
    return max
}

let arr7 = [25 , 19 , 33 , 5 , 40]
console.log(largest(arr7))

console.log('--------------------------------');

//14 

let obj =  {
    name: 'Ahmed',
    age: 20
    
}

function objKeys(obj1){
    return Object.keys(obj1);
}

console.log(objKeys(obj));
console.log('--------------------------------');

//15 

function strToWords(str){
    return str.split(' ')
}

let str1 = 'My name is Karim' 
console.log(strToWords(str1)
)



/*
Part 2:

1)
forEach is a built-in array method that cannot be stopped early using break, 
while for...of is a general loop that works on any iterable object and fully supports break or continue statements.

2)
Hoisting moves variable declarations to the top of their scope before execution,
while the Temporal Dead Zone (TDZ) is the period 
where accessing a let or const variable before its actual declaration line causes a ReferenceError.

3)
The loose equality operator == compares only values by automatically converting data types, 
whereas the strict equality operator === compares both the values and the data types without making any conversions.

4)
try-catch block executes code and catches any errors to prevent crashes,
which is crucial in async operations combined with async/await to safely handle unpredictable errors like network or API failures.

5)
Type conversion is when you manually and explicitly change a data type in your code, 
while type coercion is when JavaScript automatically and implicitly 
changes the data type behind the scenes to complete an operation.


*/