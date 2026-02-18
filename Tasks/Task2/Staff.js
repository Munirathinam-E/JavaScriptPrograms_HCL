"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Staff = void 0;
const Person_1 = require("./Person");
class Staff extends Person_1.Person {
    constructor(name, address) {
        super(name, address);
    }
    work() {
        console.log(`${this.name} is working`);
    }
    displayAddress() {
        console.log("Staff Address:");
        super.displayAddress();
    }
}
exports.Staff = Staff;
//# sourceMappingURL=Staff.js.map