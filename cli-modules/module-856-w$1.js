var w$1 = E((pa) => {
    var esQ = pa && pa.__values || function(A) {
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
    Object.defineProperty(pa, "__esModule", {
        value: !0
    });
    pa.takeLast = void 0;
    var ArQ = bw(),
        BrQ = FB(),
        QrQ = U9();

    function ZrQ(A) {
        return A <= 0 ? function() {
            return ArQ.EMPTY
        } : BrQ.operate(function(B, Q) {
            var Z = [];
            B.subscribe(QrQ.createOperatorSubscriber(Q, function(D) {
                Z.push(D), A < Z.length && Z.shift()
            }, function() {
                var D, G;
                try {
                    for (var F = esQ(Z), I = F.next(); !I.done; I = F.next()) {
                        var Y = I.value;
                        Q.next(Y)
                    }
                } catch (W) {
                    D = {
                        error: W
                    }
                } finally {
                    try {
                        if (I && !I.done && (G = F.return)) G.call(F)
                    } finally {
                        if (D) throw D.error
                    }
                }
                Q.complete()
            }, void 0, function() {
                Z = null
            }))
        })
    }
    pa.takeLast = ZrQ
});