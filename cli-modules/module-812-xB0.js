var xB0 = E((ma) => {
    var eiQ = ma && ma.__values || function(A) {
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
    Object.defineProperty(ma, "__esModule", {
        value: !0
    });
    ma.bufferToggle = void 0;
    var AnQ = YC(),
        BnQ = FB(),
        TgA = W4(),
        _B0 = U9(),
        PgA = TY(),
        QnQ = XT();

    function ZnQ(A, B) {
        return BnQ.operate(function(Q, Z) {
            var D = [];
            TgA.innerFrom(A).subscribe(_B0.createOperatorSubscriber(Z, function(G) {
                var F = [];
                D.push(F);
                var I = new AnQ.Subscription,
                    Y = function() {
                        QnQ.arrRemove(D, F), Z.next(F), I.unsubscribe()
                    };
                I.add(TgA.innerFrom(B(G)).subscribe(_B0.createOperatorSubscriber(Z, Y, PgA.noop)))
            }, PgA.noop)), Q.subscribe(_B0.createOperatorSubscriber(Z, function(G) {
                var F, I;
                try {
                    for (var Y = eiQ(D), W = Y.next(); !W.done; W = Y.next()) {
                        var J = W.value;
                        J.push(G)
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
            }, function() {
                while (D.length > 0) Z.next(D.shift());
                Z.complete()
            }))
        })
    }
    ma.bufferToggle = ZnQ
});