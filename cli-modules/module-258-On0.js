var On0 = E((mp8, Rn0) => {
    var oT9 = "Function.prototype.bind called on incompatible ",
        tT9 = Object.prototype.toString,
        eT9 = Math.max,
        AP9 = "[object Function]",
        Mn0 = function A(B, Q) {
            var Z = [];
            for (var D = 0; D < B.length; D += 1) Z[D] = B[D];
            for (var G = 0; G < Q.length; G += 1) Z[G + B.length] = Q[G];
            return Z
        },
        BP9 = function A(B, Q) {
            var Z = [];
            for (var D = Q || 0, G = 0; D < B.length; D += 1, G += 1) Z[G] = B[D];
            return Z
        },
        QP9 = function(A, B) {
            var Q = "";
            for (var Z = 0; Z < A.length; Z += 1)
                if (Q += A[Z], Z + 1 < A.length) Q += B;
            return Q
        };
    Rn0.exports = function A(B) {
        var Q = this;
        if (typeof Q !== "function" || tT9.apply(Q) !== AP9) throw new TypeError(oT9 + Q);
        var Z = BP9(arguments, 1),
            D, G = function() {
                if (this instanceof D) {
                    var J = Q.apply(this, Mn0(Z, arguments));
                    if (Object(J) === J) return J;
                    return this
                }
                return Q.apply(B, Mn0(Z, arguments))
            },
            F = eT9(0, Q.length - Z.length),
            I = [];
        for (var Y = 0; Y < F; Y++) I[Y] = "$" + Y;
        if (D = Function("binder", "return function (" + QP9(I, ",") + "){ return binder.apply(this,arguments); }")(G), Q.prototype) {
            var W = function J() {};
            W.prototype = Q.prototype, D.prototype = new W, W.prototype = null
        }
        return D
    }
});