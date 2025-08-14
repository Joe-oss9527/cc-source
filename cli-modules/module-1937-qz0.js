var qz0 = E((OA3, bFB) => {
    var {
        defineProperty: Rk1,
        getOwnPropertyDescriptor: nf6,
        getOwnPropertyNames: af6
    } = Object, sf6 = Object.prototype.hasOwnProperty, rf6 = (A, B) => Rk1(A, "name", {
        value: B,
        configurable: !0
    }), of6 = (A, B) => {
        for (var Q in B) Rk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, tf6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of af6(B))
                if (!sf6.call(A, D) && D !== Q) Rk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = nf6(B, D)) || Z.enumerable
                })
        }
        return A
    }, ef6 = (A) => tf6(Rk1({}, "__esModule", {
        value: !0
    }), A), vFB = {};
    of6(vFB, {
        isArrayBuffer: () => Ah6
    });
    bFB.exports = ef6(vFB);
    var Ah6 = rf6((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});