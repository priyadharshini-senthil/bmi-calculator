// student.js

class Student {
    constructor(name, rollNo) {
        this.name = name;
        this.rollNo = rollNo;
    }

    getDetails() {
        return "Name: " + this.name + ", Roll No: " + this.rollNo;
    }
}

export default Student;