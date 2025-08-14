var $M = E((bBB, Ox) => {
    (function() {
        var A, B, Q, Z, D, G, F, I = {}.hasOwnProperty;
        A = function(Y, ...W) {
            var J, X, V, K;
            if (D(Object.assign)) Object.assign.apply(null, arguments);
            else
                for (J = 0, V = W.length; J < V; J++)
                    if (K = W[J], K != null)
                        for (X in K) {
                            if (!I.call(K, X)) continue;
                            Y[X] = K[X]
                        }
            return Y
        }, D = function(Y) {
            return !!Y && Object.prototype.toString.call(Y) === "[object Function]"
        }, G = function(Y) {
            var W;
            return !!Y && ((W = typeof Y) === "function" || W === "object")
        }, Q = function(Y) {
            if (D(Array.isArray)) return Array.isArray(Y);
            else return Object.prototype.toString.call(Y) === "[object Array]"
        }, Z = function(Y) {
            var W;
            if (Q(Y)) return !Y.length;
            else {
                for (W in Y) {
                    if (!I.call(Y, W)) continue;
                    return !1
                }
                return !0
            }
        }, F = function(Y) {
            var W, J;
            return G(Y) && (J = Object.getPrototypeOf(Y)) && (W = J.constructor) && typeof W === "function" && W instanceof W && Function.prototype.toString.call(W) === Function.prototype.toString.call(Object)
        }, B = function(Y) {
            if (D(Y.valueOf)) return Y.valueOf();
            else return Y
        }, bBB.assign = A, bBB.isFunction = D, bBB.isObject = G, bBB.isArray = Q, bBB.isEmpty = Z, bBB.isPlainObject = F, bBB.getValue = B
    }).call(bBB)
});