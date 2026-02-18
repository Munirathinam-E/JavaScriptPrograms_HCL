"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Faculty = void 0;
const Person_1 = require("./Person");
class Faculty extends Person_1.Person {
    constructor(name, address) {
        super(name, address);
    }
    teach() {
        console.log(`${this.name} is teaching`);
    }
    displayAddress() {
        console.log("Faculty Address:");
        super.displayAddress();
    }
}
exports.Faculty = Faculty;
