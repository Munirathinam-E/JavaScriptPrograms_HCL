"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Student_1 = require("./Student");
const Faculty_1 = require("./Faculty");
const Staff_1 = require("./Staff");
const student = new Student_1.Student("Kavya", "Chennai");
student.study();
student.displayAddress();
console.log("-------------");
const faculty = new Faculty_1.Faculty("Dr. Ravi", "Coimbatore");
faculty.teach();
faculty.displayAddress();
console.log("-------------");
const staff = new Staff_1.Staff("Anand", "Madurai");
staff.work();
staff.displayAddress();
//# sourceMappingURL=main.js.map