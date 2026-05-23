let nickname = "ごっしー";
let age = 28;

console.log("私のニックネームは" + nickname + "です。年齢は" + age + "歳です。"); // Q1

let languages = ['JavaScript', 'PHP', 'Ruby', 'Python', 'Go'];

console.log(languages);

let templateText = `私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`

console.log(templateText); // Q2

let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};

console.log(user.age); // Q3

let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
    
  },
];

console.log(playerList[1].favorites[1]); // Q4

let sum = playerList[0].age + playerList[1].age + playerList[2].age;

console.log(sum / playerList.length); //Q5


function sayHello() {
  let Q6Hello = "Hello";
  return Q6Hello;
}
console.log(sayHello()); 

const sayWorld = function() {
  let Q6World = "World";
  return Q6World;
}
console.log(sayWorld()); //Q6


user.birthday = "2000-09-27"

user.sayHello = function() {
 console.log ("Hello!")
}

console.log(user.birthday)
sayHello() //Q7


let calc = {};

function add (x, y) {
  console.log(x + y)
}
add(x = 1 , y = 6);

function substract (x, y) {
  console.log(x - y)
}
substract(x = 12 , y = 2);

function multiply (x, y) {
  console.log(x * y)
}

multiply(x = 7 , y = 7);

function divide (x, y) {
  console.log(x / y)
}

divide(x = 10 , y = 2); //Q8


function remainder(x, y){
  console.log(x + 'を' + y + 'で割った余りは' + (x % y) + 'です');
}

remainder(5, 3); //Q9


function foo() {
  let x = 1;
}
console.log(x); //スコープの範囲が関数foo内であり、その外からは参照できないため。//Q10



//＝＝＝＝＝＝＝＝＝応用編


let random = Math.floor(Math.random() * 10);
console.log(random); //Q1


setTimeout(function() {
  console.log("Hello World!");
}, 3000); //Q2-1


function printName(firstName, formatter) {
  console.log(formatter(firstName));
}

const addIntro = (name) => '私の名前は' + name + 'です。';
printName("森", addIntro); //Q2-2


let num = 0;

if (num > 0) {
  console.log("num is greater than 0");
} else if (num < 0) {
  console.log("num is less than 0");
} else {
  console.log("num is 0");
} //Q3

let numbers = [];
for (let i = 0; i < 100; i++ ){
  numbers.push(i)
}
console.log(numbers); //Q4

let mixed = [4, '2', 5, '8', '9', 0, 1];

for (let i = 0; i < mixed.length; i++) {
  let value = mixed[i];

  if (typeof value === "number") {
    if (value % 2 === 0) {
      console.log("even");
    } else {
      console.log("odd");
    }
  } else {
    console.log("not number");
  }
} //Q5