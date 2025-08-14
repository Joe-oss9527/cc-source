var Cp1 = E((Jp8, Mi0) => {
    Mi0.exports = ST9;

    function ST9(A) {
        Object.keys(A.jobs).forEach(jT9.bind(A)), A.jobs = {}
    }

    function jT9(A) {
        if (typeof this.jobs[A] == "function") this.jobs[A]()
    }
});