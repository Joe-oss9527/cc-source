var o90 = E((na) => {
    var HeQ = na && na.__values || function(A) {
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
    Object.defineProperty(na, "__esModule", {
        value: !0
    });
    na.windowCount = void 0;
    var VcA = SY(),
        zeQ = FB(),
        EeQ = U9();

    function UeQ(A, B) {
        if (B === void 0) B = 0;
        var Q = B > 0 ? B : A;
        return zeQ.operate(function(Z, D) {
            var G = [new VcA.Subject],
                F = [],
                I = 0;
            D.next(G[0].asObservable()), Z.subscribe(EeQ.createOperatorSubscriber(D, function(Y) {
                var W, J;
                try {
                    for (var X = HeQ(G), V = X.next(); !V.done; V = X.next()) {
                        var K = V.value;
                        K.next(Y)
                    }
                } catch (z) {
                    W = {
                        error: z
                    }
                } finally {
                    try {
                        if (V && !V.done && (J = X.return)) J.call(X)
                    } finally {
                        if (W) throw W.error
                    }
                }
                var C = I - A + 1;
                if (C >= 0 && C % Q === 0) G.shift().complete();
                if (++I % Q === 0) {
                    var H = new VcA.Subject;
                    G.push(H), D.next(H.asObservable())
                }
            }, function() {
                while (G.length > 0) G.shift().complete();
                D.complete()
            }, function(Y) {
                while (G.length > 0) G.shift().error(Y);
                D.error(Y)
            }, function() {
                F = null, G = null
            }))
        })
    }
    na.windowCount = UeQ
});