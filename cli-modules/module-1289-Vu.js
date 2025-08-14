var Vu = E((n$5, yM1) => {
    var {
        defineProperty: PC2,
        getOwnPropertyDescriptor: Nf4,
        getOwnPropertyNames: Lf4
    } = Object, Mf4 = Object.prototype.hasOwnProperty, lZ0 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Lf4(B))
                if (!Mf4.call(A, D) && D !== Q) PC2(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Nf4(B, D)) || Z.enumerable
                })
        }
        return A
    }, SC2 = (A, B, Q) => (lZ0(A, B, "default"), Q && lZ0(Q, B, "default")), Rf4 = (A) => lZ0(PC2({}, "__esModule", {
        value: !0
    }), A), pZ0 = {};
    yM1.exports = Rf4(pZ0);
    SC2(pZ0, MC2(), yM1.exports);
    SC2(pZ0, TC2(), yM1.exports)
});