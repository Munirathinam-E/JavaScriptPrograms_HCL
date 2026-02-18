import { Student } from "./Student";
import { Faculty } from "./Faculty";
import { Staff } from "./Staff";

const student = new Student("Kavya", "Chennai");
student.study();
student.displayAddress();

console.log("-------------");

const faculty = new Faculty("Dr. Ravi", "Coimbatore");
faculty.teach();
faculty.displayAddress();

console.log("-------------");

const staff = new Staff("Anand", "Madurai");
staff.work();
staff.displayAddress();
