"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
const Person_1 = require("./Person");
class Student extends Person_1.Person {
    constructor(name, address) {
        super(name, address); // calling parent constructor
    }
    study() {
        console.log(`${this.name} is studying`);
    }
    displayAddress() {
        console.log("Student Address:");
        super.displayAddress(); // reuse parent method
    }
}
exports.Student = Student;
//# sourceMappingURL=Student.js.map