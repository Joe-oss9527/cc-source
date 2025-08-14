var sM = E((BG3, $RB) => {
    class Nq0 {
        constructor(A) {
            let B = {},
                Q = this._getOverriddenMethods(this, B);
            for (let Z of Object.keys(Q))
                if (typeof Q[Z] === "function") B[Z] = A[Z], A[Z] = Q[Z]
        }
        _getOverriddenMethods() {
            throw new Error("Not implemented")
        }
    }
    Nq0.install = function(A, B, Q) {
        if (!A.__mixins) A.__mixins = [];
        for (let D = 0; D < A.__mixins.length; D++)
            if (A.__mixins[D].constructor === B) return A.__mixins[D];
        let Z = new B(A, Q);
        return A.__mixins.push(Z), Z
    };
    $RB.exports = Nq0
});