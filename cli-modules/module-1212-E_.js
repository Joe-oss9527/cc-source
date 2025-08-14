var E_ = E((DU5, qL1) => {
    var {
        defineProperty: GD2,
        getOwnPropertyDescriptor: dN4,
        getOwnPropertyNames: cN4
    } = Object, lN4 = Object.prototype.hasOwnProperty, E30 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of cN4(B))
                if (!lN4.call(A, D) && D !== Q) GD2(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = dN4(B, D)) || Z.enumerable
                })
        }
        return A
    }, FD2 = (A, B, Q) => (E30(A, B, "default"), Q && E30(Q, B, "default")), pN4 = (A) => E30(GD2({}, "__esModule", {
        value: !0
    }), A), U30 = {};
    qL1.exports = pN4(U30);
    FD2(U30, BD2(), qL1.exports);
    FD2(U30, DD2(), qL1.exports)
});