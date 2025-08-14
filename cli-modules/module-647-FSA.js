var FSA = E((j45, GSA) => {
    var qyQ = {
            pronoun: "it",
            is: "is",
            was: "was",
            this: "this"
        },
        NyQ = {
            pronoun: "they",
            is: "are",
            was: "were",
            this: "these"
        };
    GSA.exports = class A {
        constructor(B, Q) {
            this.singular = B, this.plural = Q
        }
        pluralize(B) {
            let Q = B === 1,
                Z = Q ? qyQ : NyQ,
                D = Q ? this.singular : this.plural;
            return {
                ...Z,
                count: B,
                noun: D
            }
        }
    }
});