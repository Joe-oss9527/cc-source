var Da0 = E((ep8, Za0) => {
    var cP9 = en0(),
        Qa0 = cP9("%Object.defineProperty%", !0),
        lP9 = Ba0()(),
        pP9 = Op1(),
        iP9 = GV1(),
        XV1 = lP9 ? Symbol.toStringTag : null;
    Za0.exports = function A(B, Q) {
        var Z = arguments.length > 2 && !!arguments[2] && arguments[2].force,
            D = arguments.length > 2 && !!arguments[2] && arguments[2].nonConfigurable;
        if (typeof Z !== "undefined" && typeof Z !== "boolean" || typeof D !== "undefined" && typeof D !== "boolean") throw new iP9("if provided, the `overrideIfSet` and `nonConfigurable` options must be booleans");
        if (XV1 && (Z || !pP9(B, XV1)))
            if (Qa0) Qa0(B, XV1, {
                configurable: !D,
                enumerable: !1,
                value: Q,
                writable: !1
            });
            else B[XV1] = Q
    }
});