var $A2 = E((jH5, wA2) => {
    var {
        defineProperty: FN1,
        getOwnPropertyDescriptor: ZY4,
        getOwnPropertyNames: DY4
    } = Object, GY4 = Object.prototype.hasOwnProperty, FY4 = (A, B) => FN1(A, "name", {
        value: B,
        configurable: !0
    }), IY4 = (A, B) => {
        for (var Q in B) FN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, YY4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of DY4(B))
                if (!GY4.call(A, D) && D !== Q) FN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ZY4(B, D)) || Z.enumerable
                })
        }
        return A
    }, WY4 = (A) => YY4(FN1({}, "__esModule", {
        value: !0
    }), A), UA2 = {};
    IY4(UA2, {
        isArrayBuffer: () => JY4
    });
    wA2.exports = WY4(UA2);
    var JY4 = FY4((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});