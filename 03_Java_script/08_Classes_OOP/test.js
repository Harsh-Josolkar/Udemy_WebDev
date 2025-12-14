// class bankAccount{
//     #balance = 0;

//     deposit(amount){
//         this.#balance += amount
//         return this.#balance;
//     }

//     getBalance(){
//         return `$ ${this.#balance}`
//     }
// }

// let account = new bankAccount();
// account.deposit(50)
// console.log(account.getBalance());
 

//Abstraction

// class CoffeMachine{
//     start(){
//         return `Starting the Machine`
//     }

//     brewCoffe(){
//         return `Brewing coffe`
//     }

//     pressStart(){
//         let msg1 = this.start()
//         let msg2 = this.brewCoffe()

//         return `${msg1} and ${msg2}`
//     }
// }

// let myMac = new CoffeMachine()

// // console.log(myMac.start());
// // console.log(myMac.brewCoffe());


// console.log(
//     myMac.pressStart()
// );

// function Person(name, age){
//     this.name = name;
//     this.age = age;
// }

// function Car(make, model){
//     this.make = make;
//     this.model = model;
// }

// let myCar = new Car("Mahindra", "BE6")
// // console.log(myCar);

// let newCar = new Car("TATA", "Curvv")
// // console.log(newCar);


// function Animal(species){
//     this.species = species
// }

// Animal.prototype.sound = function(){
//     return `${this.species} makes the sound`
// }

// let Dog = new Animal("Dog");
// // console.log(Dog.sound());

// let Cat = new Animal("Cat");
// // console.log(Cat.sound());




