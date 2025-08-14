var jK2 = E((b$5, SK2) => {
    var {
        defineProperty: qM1,
        getOwnPropertyDescriptor: Cb4,
        getOwnPropertyNames: Hb4
    } = Object, zb4 = Object.prototype.hasOwnProperty, Eb4 = (A, B) => qM1(A, "name", {
        value: B,
        configurable: !0
    }), Ub4 = (A, B) => {
        for (var Q in B) qM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, wb4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Hb4(B))
                if (!zb4.call(A, D) && D !== Q) qM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Cb4(B, D)) || Z.enumerable
                })
        }
        return A
    }, $b4 = (A) => wb4(qM1({}, "__esModule", {
        value: !0
    }), A), PK2 = {};
    Ub4(PK2, {
        isArrayBuffer: () => qb4
    });
    SK2.exports = $b4(PK2);
    var qb4 = Eb4((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});