// marks.js

class Marks {
    constructor(tamil, english, maths) {
        this.tamil = tamil;
        this.english = english;
        this.maths = maths;
    }

    getTotal() {
        return this.tamil + this.english + this.maths;
    }
}

export default Marks;