var qp1 = E((fp8, Un0) => {
    Un0.exports = function A() {
        if (typeof Symbol !== "function" || typeof Object.getOwnPropertySymbols !== "function") return !1;
        if (typeof Symbol.iterator === "symbol") return !0;
        var B = {},
            Q = Symbol("test"),
            Z = Object(Q);
        if (typeof Q === "string") return !1;
        if (Object.prototype.toString.call(Q) !== "[object Symbol]") return !1;
        if (Object.prototype.toString.call(Z) !== "[object Symbol]") return !1;
        var D = 42;
        B[Q] = D;
        for (var G in B) return !1;
        if (typeof Object.keys === "function" && Object.keys(B).length !== 0) return !1;
        if (typeof Object.getOwnPropertyNames === "function" && Object.getOwnPropertyNames(B).length !== 0) return !1;
        var F = Object.getOwnPropertySymbols(B);
        if (F.length !== 1 || F[0] !== Q) return !1;
        if (!Object.prototype.propertyIsEnumerable.call(B, Q)) return !1;
        if (typeof Object.getOwnPropertyDescriptor === "function") {
            var I = Object.getOwnPropertyDescriptor(B, Q);
            if (I.value !== D || I.enumerable !== !0) return !1
        }
        return !0
    }
});