var aYB = E((sA3, nYB) => {
    var {
        defineProperty: ck1,
        getOwnPropertyDescriptor: Ru6,
        getOwnPropertyNames: Ou6
    } = Object, Tu6 = Object.prototype.hasOwnProperty, Pu6 = (A, B) => ck1(A, "name", {
        value: B,
        configurable: !0
    }), Su6 = (A, B) => {
        for (var Q in B) ck1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ju6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Ou6(B))
                if (!Tu6.call(A, D) && D !== Q) ck1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Ru6(B, D)) || Z.enumerable
                })
        }
        return A
    }, yu6 = (A) => ju6(ck1({}, "__esModule", {
        value: !0
    }), A), iYB = {};
    Su6(iYB, {
        isArrayBuffer: () => ku6
    });
    nYB.exports = yu6(iYB);
    var ku6 = Pu6((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});