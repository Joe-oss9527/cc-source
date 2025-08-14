var qy = E((be8, LC1) => {
    var {
        defineProperty: v9A,
        getOwnPropertyDescriptor: Yp9,
        getOwnPropertyNames: Wp9
    } = Object, Jp9 = Object.prototype.hasOwnProperty, Ua1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Wp9(B))
                if (!Jp9.call(A, D) && D !== Q) v9A(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Yp9(B, D)) || Z.enumerable
                })
        }
        return A
    }, b9A = (A, B, Q) => (Ua1(A, B, "default"), Q && Ua1(Q, B, "default")), Xp9 = (A) => Ua1(v9A({}, "__esModule", {
        value: !0
    }), A), wa1 = {};
    LC1.exports = Xp9(wa1);
    b9A(wa1, y9A(), LC1.exports);
    b9A(wa1, x9A(), LC1.exports)
});