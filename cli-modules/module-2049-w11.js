var w11 = E((Ww0, RwB) => {
    /*! safe-buffer. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> */
    var _x1 = W1("buffer"),
        dM = _x1.Buffer;

    function MwB(A, B) {
        for (var Q in A) B[Q] = A[Q]
    }
    if (dM.from && dM.alloc && dM.allocUnsafe && dM.allocUnsafeSlow) RwB.exports = _x1;
    else MwB(_x1, Ww0), Ww0.Buffer = lm;

    function lm(A, B, Q) {
        return dM(A, B, Q)
    }
    lm.prototype = Object.create(dM.prototype);
    MwB(dM, lm);
    lm.from = function(A, B, Q) {
        if (typeof A === "number") throw new TypeError("Argument must not be a number");
        return dM(A, B, Q)
    };
    lm.alloc = function(A, B, Q) {
        if (typeof A !== "number") throw new TypeError("Argument must be a number");
        var Z = dM(A);
        if (B !== void 0)
            if (typeof Q === "string") Z.fill(B, Q);
            else Z.fill(B);
        else Z.fill(0);
        return Z
    };
    lm.allocUnsafe = function(A) {
        if (typeof A !== "number") throw new TypeError("Argument must be a number");
        return dM(A)
    };
    lm.allocUnsafeSlow = function(A) {
        if (typeof A !== "number") throw new TypeError("Argument must be a number");
        return _x1.SlowBuffer(A)
    }
});