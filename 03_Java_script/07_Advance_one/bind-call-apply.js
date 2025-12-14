//bind
const person = {
  name: "Hitesh",
  greet() {
    console.log(`Hi, I am ${this.name}`);
  },
};

// person.greet();

const greetFunction = person.greet;
// greetFunction();

const boundGreet = person.greet.bind({ name: "John" });
// boundGreet();

// call 
function Product(name, price){
    this.name = name
    this.price = price
}

function Food(name, price){
    Product.call( name, price);
    this.category = "food"
}

// console.log(new Food('Paneer', 250).name);

/******************************************************************************************/
// apply

const array = ["a", "b"];
const elements = [0, 1, 2];
array.push.apply(array, elements);
console.info(array); // ["a", "b", 0, 1, 2]

