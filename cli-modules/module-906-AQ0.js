var AQ0 = E((aa) => {
    var TeQ = aa && aa.__values || function(A) {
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
    Object.defineProperty(aa, "__esModule", {
        value: !0
    });
    aa.windowToggle = void 0;
    var PeQ = SY(),
        SeQ = YC(),
        jeQ = FB(),
        zcA = W4(),
        e90 = U9(),
        EcA = TY(),
        yeQ = XT();

    function keQ(A, B) {
        return jeQ.operate(function(Q, Z) {
            var D = [],
                G = function(F) {
                    while (0 < D.length) D.shift().error(F);
                    Z.error(F)
                };
            zcA.innerFrom(A).subscribe(e90.createOperatorSubscriber(Z, function(F) {
                var I = new PeQ.Subject;
                D.push(I);
                var Y = new SeQ.Subscription,
                    W = function() {
                        yeQ.arrRemove(D, I), I.complete(), Y.unsubscribe()
                    },
                    J;
                try {
                    J = zcA.innerFrom(B(F))
                } catch (X) {
                    G(X);
                    return
                }
                Z.next(I.asObservable()), Y.add(J.subscribe(e90.createOperatorSubscriber(Z, W, EcA.noop, G)))
            }, EcA.noop)), Q.subscribe(e90.createOperatorSubscriber(Z, function(F) {
                var I, Y, W = D.slice();
                try {
                    for (var J = TeQ(W), X = J.next(); !X.done; X = J.next()) {
                        var V = X.value;
                        V.next(F)
                    }
                } catch (K) {
                    I = {
                        error: K
                    }
                } finally {
                    try {
                        if (X && !X.done && (Y = J.return)) Y.call(J)
                    } finally {
                        if (I) throw I.error
                    }
                }
            }, function() {
                while (0 < D.length) D.shift().complete();
                Z.complete()
            }, G, function() {
                while (0 < D.length) D.shift().unsubscribe()
            }))
        })
    }
    aa.windowToggle = keQ
});