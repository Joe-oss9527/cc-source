var UWB = E((Q23, EWB) => {
    var {
        defineProperty: sk1,
        getOwnPropertyDescriptor: Vm6,
        getOwnPropertyNames: Km6
    } = Object, Cm6 = Object.prototype.hasOwnProperty, Hm6 = (A, B) => sk1(A, "name", {
        value: B,
        configurable: !0
    }), zm6 = (A, B) => {
        for (var Q in B) sk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Em6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Km6(B))
                if (!Cm6.call(A, D) && D !== Q) sk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Vm6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Um6 = (A) => Em6(sk1({}, "__esModule", {
        value: !0
    }), A), zWB = {};
    zm6(zWB, {
        isArrayBuffer: () => wm6
    });
    EWB.exports = Um6(zWB);
    var wm6 = Hm6((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});