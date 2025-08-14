var Rg2 = E((Lg2) => {
    Object.defineProperty(Lg2, "__esModule", {
        value: !0
    });
    Lg2.isPlainObject = void 0;
    var JZ6 = "[object Object]",
        XZ6 = "[object Null]",
        VZ6 = "[object Undefined]",
        KZ6 = Function.prototype,
        wg2 = KZ6.toString,
        CZ6 = wg2.call(Object),
        HZ6 = Object.getPrototypeOf,
        $g2 = Object.prototype,
        qg2 = $g2.hasOwnProperty,
        lu = Symbol ? Symbol.toStringTag : void 0,
        Ng2 = $g2.toString;

    function zZ6(A) {
        if (!EZ6(A) || UZ6(A) !== JZ6) return !1;
        let B = HZ6(A);
        if (B === null) return !0;
        let Q = qg2.call(B, "constructor") && B.constructor;
        return typeof Q == "function" && Q instanceof Q && wg2.call(Q) === CZ6
    }
    Lg2.isPlainObject = zZ6;

    function EZ6(A) {
        return A != null && typeof A == "object"
    }

    function UZ6(A) {
        if (A == null) return A === void 0 ? VZ6 : XZ6;
        return lu && lu in Object(A) ? wZ6(A) : $Z6(A)
    }

    function wZ6(A) {
        let B = qg2.call(A, lu),
            Q = A[lu],
            Z = !1;
        try {
            A[lu] = void 0, Z = !0
        } catch (G) {}
        let D = Ng2.call(A);
        if (Z)
            if (B) A[lu] = Q;
            else delete A[lu];
        return D
    }

    function $Z6(A) {
        return Ng2.call(A)
    }
});