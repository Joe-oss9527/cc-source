var nKB = E((FB3, x_1) => {
    var {
        defineProperty: pKB,
        getOwnPropertyDescriptor: nn6,
        getOwnPropertyNames: an6
    } = Object, sn6 = Object.prototype.hasOwnProperty, dE0 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of an6(B))
                if (!sn6.call(A, D) && D !== Q) pKB(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = nn6(B, D)) || Z.enumerable
                })
        }
        return A
    }, iKB = (A, B, Q) => (dE0(A, B, "default"), Q && dE0(Q, B, "default")), rn6 = (A) => dE0(pKB({}, "__esModule", {
        value: !0
    }), A), cE0 = {};
    x_1.exports = rn6(cE0);
    iKB(cE0, mKB(), x_1.exports);
    iKB(cE0, lKB(), x_1.exports)
});