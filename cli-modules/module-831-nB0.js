var nB0 = E((VuA) => {
    Object.defineProperty(VuA, "__esModule", {
        value: !0
    });
    VuA.debounceTime = void 0;
    var HaQ = PV(),
        zaQ = FB(),
        EaQ = U9();

    function UaQ(A, B) {
        if (B === void 0) B = HaQ.asyncScheduler;
        return zaQ.operate(function(Q, Z) {
            var D = null,
                G = null,
                F = null,
                I = function() {
                    if (D) {
                        D.unsubscribe(), D = null;
                        var W = G;
                        G = null, Z.next(W)
                    }
                };

            function Y() {
                var W = F + A,
                    J = B.now();
                if (J < W) {
                    D = this.schedule(void 0, W - J), Z.add(D);
                    return
                }
                I()
            }
            Q.subscribe(EaQ.createOperatorSubscriber(Z, function(W) {
                if (G = W, F = B.now(), !D) D = B.schedule(Y, A), Z.add(D)
            }, function() {
                I(), Z.complete()
            }, void 0, function() {
                G = D = null
            }))
        })
    }
    VuA.debounceTime = UaQ
});