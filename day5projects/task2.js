//create a class called Person that has two properties: name and age. Then add a method in the Person class which returns how another person's age compares. Given the instances p1, p2 and p3, which will be initialized with the attributes name and age, return a sentence in the following format :
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    compareAge(otherPerson) {
        if (otherPerson.age > this.age) {
         return `${otherPerson.name} is older than me.`;
        } else if (otherPerson.age < this.age) {
            return `${otherPerson.name} is younger than me.`;
        } else {
           return `${otherPerson.name} is the same age as me.`;
        }
    }
}
const p1 = new Person("Nada", 22);
const p2 = new Person("Yasmine", 25);
const p3 = new Person("Sami", 30);

console.log(p1.compareAge(p2));