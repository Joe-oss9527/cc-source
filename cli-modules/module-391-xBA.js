var xBA = E((Me8, _BA) => {
    var {
        defineProperty: VC1,
        getOwnPropertyDescriptor: ic9,
        getOwnPropertyNames: nc9
    } = Object, ac9 = Object.prototype.hasOwnProperty, sc9 = (A, B) => VC1(A, "name", {
        value: B,
        configurable: !0
    }), rc9 = (A, B) => {
        for (var Q in B) VC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, oc9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of nc9(B))
                if (!ac9.call(A, D) && D !== Q) VC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ic9(B, D)) || Z.enumerable
                })
        }
        return A
    }, tc9 = (A) => oc9(VC1({}, "__esModule", {
        value: !0
    }), A), kBA = {};
    rc9(kBA, {
        isArrayBuffer: () => ec9
    });
    _BA.exports = tc9(kBA);
    var ec9 = sc9((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});