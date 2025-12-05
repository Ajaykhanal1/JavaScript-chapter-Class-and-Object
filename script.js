//                  Class is the blueprint to create objects

// first class create
class Person{
    constructor(name,age){
        this.name= name;
        this.age= age;
    }

    //      Constructor --is a special function inside a class
    //                      it run automatically after creating object
    //                      it is used to set initial value
    greet(){
        console.log(`Hello, I am ${this.name} and i am ${this.age} years old.`);
    }
}
const p1 = new Person("Ajay",22);
p1.greet();





//      This bellow program help to inherite property of parent to child using prototype


const employee ={
    calcTax(){
        console.log("Tax rate is 10% .");
    }
};

const Ajay ={
    Salary : 50000 ,
    calcTax(){  // if the function have its own method of same name method override
        console.log("Tax rate is 20% .");
    }
};
const Khanal ={
    Salary : 60000
};

Ajay.__proto__ = employee; // inherite property of employee to Ajay and Khanal
Khanal.__proto__ = employee;
Ajay.calcTax();     // calling the function and method
Khanal.calcTax();





//      Another Example 
class Car{
    start(){
        console.log("Car Start.");
    }
    stop(){
        console.log("Car Stop.");
    }
    setBrand(brand){
        this.brand = brand;
        console.log(`Brand name : ${this.brand}`);
    }
}

let fortuner = new Car();
let Tesla = new Car();
fortuner.start();
Tesla.stop();
fortuner.setBrand("Fortuner-2321");



// Inheritance 
class Animal{
    speak(){
        console.log("Animal Speaking.");
    }
}
class Dog extends Animal{
    bark(){
        console.log("Dog Barking.");
    }
}
const d = new Dog();
d.speak();      // Animal Speaking.
d.bark();       // Dog Barking.



//                              Super Keywords

//  method should have same name and inherite need 

class animal{
    speak(){
        console.log("Animal is making sound from super keyword");
    }
}
class cat extends animal{
    speak(){
        super.speak();      // super.speak() it call method speak() from parent .
        console.log("Cat is making sound .");
    }
}

const c = new cat();
c.speak();