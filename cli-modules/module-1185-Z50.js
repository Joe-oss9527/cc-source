var Z50 = E((VE5, cN1) => {
    var {
        defineProperty: X82,
        getOwnPropertyDescriptor: LE4,
        getOwnPropertyNames: ME4
    } = Object, RE4 = Object.prototype.hasOwnProperty, B50 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ME4(B))
                if (!RE4.call(A, D) && D !== Q) X82(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = LE4(B, D)) || Z.enumerable
                })
        }
        return A
    }, V82 = (A, B, Q) => (B50(A, B, "default"), Q && B50(Q, B, "default")), OE4 = (A) => B50(X82({}, "__esModule", {
        value: !0
    }), A), Q50 = {};
    cN1.exports = OE4(Q50);
    V82(Q50, J82(), cN1.exports);
    V82(Q50, A50(), cN1.exports)
});