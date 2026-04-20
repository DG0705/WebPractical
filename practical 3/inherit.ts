class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    sound(): void {
        console.log("Animal makes sound");
    }
}

class Dog extends Animal {
    sound(): void {
        console.log(this.name + " barks");
    }
}

let dog = new Dog("Tommy");
dog.sound();