var ozA = E((E95, oz1) => {
    var {
        defineProperty: szA,
        getOwnPropertyDescriptor: aCQ,
        getOwnPropertyNames: sCQ
    } = Object, rCQ = Object.prototype.hasOwnProperty, Ze1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of sCQ(B))
                if (!rCQ.call(A, D) && D !== Q) szA(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = aCQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, rzA = (A, B, Q) => (Ze1(A, B, "default"), Q && Ze1(Q, B, "default")), oCQ = (A) => Ze1(szA({}, "__esModule", {
        value: !0
    }), A), De1 = {};
    oz1.exports = oCQ(De1);
    rzA(De1, pzA(), oz1.exports);
    rzA(De1, azA(), oz1.exports)
});