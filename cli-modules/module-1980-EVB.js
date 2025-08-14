var EVB = E((M23, zVB) => {
    var {
        defineProperty: U_1,
        getOwnPropertyDescriptor: kl6,
        getOwnPropertyNames: _l6
    } = Object, xl6 = Object.prototype.hasOwnProperty, vl6 = (A, B) => U_1(A, "name", {
        value: B,
        configurable: !0
    }), bl6 = (A, B) => {
        for (var Q in B) U_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, fl6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of _l6(B))
                if (!xl6.call(A, D) && D !== Q) U_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = kl6(B, D)) || Z.enumerable
                })
        }
        return A
    }, hl6 = (A) => fl6(U_1({}, "__esModule", {
        value: !0
    }), A), HVB = {};
    bl6(HVB, {
        isArrayBuffer: () => gl6
    });
    zVB.exports = hl6(HVB);
    var gl6 = vl6((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});