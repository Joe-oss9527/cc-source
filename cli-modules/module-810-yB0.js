var yB0 = E((ga) => {
    var jB0 = ga && ga.__values || function(A) {
        var B = typeof Symbol === "function" && Symbol.iterator,
            Q = B && A[B],
            Z = 0;
        if (Q) return Q.call(A);
        if (A && typeof A.length === "number") return {
            next: function() {
                if (A && Z >= A.length) A = void 0;
                return {
                    value: A && A[Z++],
                    done: !A
                }
            }
        };
        throw new TypeError(B ? "Object is not iterable." : "Symbol.iterator is not defined.")
    };
    Object.defineProperty(ga, "__esModule", {
        value: !0
    });
    ga.bufferCount = void 0;
    var miQ = FB(),
        diQ = U9(),
        ciQ = XT();

    function liQ(A, B) {
        if (B === void 0) B = null;
        return B = B !== null && B !== void 0 ? B : A, miQ.operate(function(Q, Z) {
            var D = [],
                G = 0;
            Q.subscribe(diQ.createOperatorSubscriber(Z, function(F) {
                var I, Y, W, J, X = null;
                if (G++ % B === 0) D.push([]);
                try {
                    for (var V = jB0(D), K = V.next(); !K.done; K = V.next()) {
                        var C = K.value;
                        if (C.push(F), A <= C.length) X = X !== null && X !== void 0 ? X : [], X.push(C)
                    }
                } catch ($) {
                    I = {
                        error: $
                    }
                } finally {
                    try {
                        if (K && !K.done && (Y = V.return)) Y.call(V)
                    } finally {
                        if (I) throw I.error
                    }
                }
                if (X) try {
                    for (var H = jB0(X), z = H.next(); !z.done; z = H.next()) {
                        var C = z.value;
                        ciQ.arrRemove(D, C), Z.next(C)
                    }
                } catch ($) {
                    W = {
                        error: $
                    }
                } finally {
                    try {
                        if (z && !z.done && (J = H.return)) J.call(H)
                    } finally {
                        if (W) throw W.error
                    }
                }
            }, function() {
                var F, I;
                try {
                    for (var Y = jB0(D), W = Y.next(); !W.done; W = Y.next()) {
                        var J = W.value;
                        Z.next(J)
                    }
                } catch (X) {
                    F = {
                        error: X
                    }
                } finally {
                    try {
                        if (W && !W.done && (I = Y.return)) I.call(Y)
                    } finally {
                        if (F) throw F.error
                    }
                }
                Z.complete()
            }, void 0, function() {
                D = null
            }))
        })
    }
    ga.bufferCount = liQ
});