var wU0 = E((Z93, LzB) => {
    var Yx1 = Object.prototype.hasOwnProperty,
        NzB = Object.prototype.toString,
        zzB = Object.defineProperty,
        EzB = Object.getOwnPropertyDescriptor,
        UzB = function A(B) {
            if (typeof Array.isArray === "function") return Array.isArray(B);
            return NzB.call(B) === "[object Array]"
        },
        wzB = function A(B) {
            if (!B || NzB.call(B) !== "[object Object]") return !1;
            var Q = Yx1.call(B, "constructor"),
                Z = B.constructor && B.constructor.prototype && Yx1.call(B.constructor.prototype, "isPrototypeOf");
            if (B.constructor && !Q && !Z) return !1;
            var D;
            for (D in B);
            return typeof D === "undefined" || Yx1.call(B, D)
        },
        $zB = function A(B, Q) {
            if (zzB && Q.name === "__proto__") zzB(B, Q.name, {
                enumerable: !0,
                configurable: !0,
                value: Q.newValue,
                writable: !0
            });
            else B[Q.name] = Q.newValue
        },
        qzB = function A(B, Q) {
            if (Q === "__proto__") {
                if (!Yx1.call(B, Q)) return;
                else if (EzB) return EzB(B, Q).value
            }
            return B[Q]
        };
    LzB.exports = function A() {
        var B, Q, Z, D, G, F, I = arguments[0],
            Y = 1,
            W = arguments.length,
            J = !1;
        if (typeof I === "boolean") J = I, I = arguments[1] || {}, Y = 2;
        if (I == null || typeof I !== "object" && typeof I !== "function") I = {};
        for (; Y < W; ++Y)
            if (B = arguments[Y], B != null) {
                for (Q in B)
                    if (Z = qzB(I, Q), D = qzB(B, Q), I !== D) {
                        if (J && D && (wzB(D) || (G = UzB(D)))) {
                            if (G) G = !1, F = Z && UzB(Z) ? Z : [];
                            else F = Z && wzB(Z) ? Z : {};
                            $zB(I, {
                                name: Q,
                                newValue: A(J, F, D)
                            })
                        } else if (typeof D !== "undefined") $zB(I, {
                            name: Q,
                            newValue: D
                        })
                    }
            } return I
    }
});