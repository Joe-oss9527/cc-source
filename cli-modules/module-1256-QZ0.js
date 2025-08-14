var QZ0 = E((Pw5, sL1) => {
    var {
        defineProperty: aW2,
        getOwnPropertyDescriptor: rj4,
        getOwnPropertyNames: oj4
    } = Object, tj4 = Object.prototype.hasOwnProperty, AZ0 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of oj4(B))
                if (!tj4.call(A, D) && D !== Q) aW2(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = rj4(B, D)) || Z.enumerable
                })
        }
        return A
    }, sW2 = (A, B, Q) => (AZ0(A, B, "default"), Q && AZ0(Q, B, "default")), ej4 = (A) => AZ0(aW2({}, "__esModule", {
        value: !0
    }), A), BZ0 = {};
    sL1.exports = ej4(BZ0);
    sW2(BZ0, nW2(), sL1.exports);
    sW2(BZ0, e70(), sL1.exports)
});