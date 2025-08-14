var T90 = E((BdA) => {
    Object.defineProperty(BdA, "__esModule", {
        value: !0
    });
    BdA.retry = void 0;
    var NoQ = FB(),
        AdA = U9(),
        LoQ = PY(),
        MoQ = Ok(),
        RoQ = W4();

    function OoQ(A) {
        if (A === void 0) A = 1 / 0;
        var B;
        if (A && typeof A === "object") B = A;
        else B = {
            count: A
        };
        var Q = B.count,
            Z = Q === void 0 ? 1 / 0 : Q,
            D = B.delay,
            G = B.resetOnSuccess,
            F = G === void 0 ? !1 : G;
        return Z <= 0 ? LoQ.identity : NoQ.operate(function(I, Y) {
            var W = 0,
                J, X = function() {
                    var V = !1;
                    if (J = I.subscribe(AdA.createOperatorSubscriber(Y, function(K) {
                            if (F) W = 0;
                            Y.next(K)
                        }, void 0, function(K) {
                            if (W++ < Z) {
                                var C = function() {
                                    if (J) J.unsubscribe(), J = null, X();
                                    else V = !0
                                };
                                if (D != null) {
                                    var H = typeof D === "number" ? MoQ.timer(D) : RoQ.innerFrom(D(K, W)),
                                        z = AdA.createOperatorSubscriber(Y, function() {
                                            z.unsubscribe(), C()
                                        }, function() {
                                            Y.complete()
                                        });
                                    H.subscribe(z)
                                } else C()
                            } else Y.error(K)
                        })), V) J.unsubscribe(), J = null, X()
                };
            X()
        })
    }
    BdA.retry = OoQ
});