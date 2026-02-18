"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Person = void 0;
class Person {
    name;
    address;
    constructor(name, address) {
        this.name = name;
        this.address = address;
    }
    displayAddress() {
        console.log(`Address: ${this.address}`);
    }
}
exports.Person = Person;
//# sourceMappingURL=Person.js.map