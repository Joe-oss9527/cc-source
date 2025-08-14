var FCA = E((uB5, GCA) => {
    var {
        defineProperty: Lz1,
        getOwnPropertyDescriptor: XJQ,
        getOwnPropertyNames: VJQ
    } = Object, KJQ = Object.prototype.hasOwnProperty, CJQ = (A, B) => Lz1(A, "name", {
        value: B,
        configurable: !0
    }), HJQ = (A, B) => {
        for (var Q in B) Lz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, zJQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of VJQ(B))
                if (!KJQ.call(A, D) && D !== Q) Lz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = XJQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, EJQ = (A) => zJQ(Lz1({}, "__esModule", {
        value: !0
    }), A), DCA = {};
    HJQ(DCA, {
        isArrayBuffer: () => UJQ
    });
    GCA.exports = EJQ(DCA);
    var UJQ = CJQ((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});