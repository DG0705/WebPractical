class Person {
    public name: string;
    private age: number;
    protected city: string;

    constructor(name: string, age: number, city: string) {
        this.name = name;
        this.age = age;
        this.city = city;
    }

    showDetails(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("City:", this.city);
    }
}

class Student extends Person {
    display(): void {
        console.log("Protected City:", this.city);
    }
}

let obj = new Student("Darshan", 21, "Mumbai");

console.log(obj.name);   // allowed
// console.log(obj.age); // error
// console.log(obj.city); // error

obj.showDetails();
obj.display();