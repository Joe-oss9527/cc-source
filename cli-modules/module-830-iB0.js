var iB0 = E((JuA) => {
    Object.defineProperty(JuA, "__esModule", {
        value: !0
    });
    JuA.debounce = void 0;
    var XaQ = FB(),
        VaQ = TY(),
        WuA = U9(),
        KaQ = W4();

    function CaQ(A) {
        return XaQ.operate(function(B, Q) {
            var Z = !1,
                D = null,
                G = null,
                F = function() {
                    if (G === null || G === void 0 || G.unsubscribe(), G = null, Z) {
                        Z = !1;
                        var I = D;
                        D = null, Q.next(I)
                    }
                };
            B.subscribe(WuA.createOperatorSubscriber(Q, function(I) {
                G === null || G === void 0 || G.unsubscribe(), Z = !0, D = I, G = WuA.createOperatorSubscriber(Q, F, VaQ.noop), KaQ.innerFrom(A(I)).subscribe(G)
            }, function() {
                F(), Q.complete()
            }, void 0, function() {
                D = G = null
            }))
        })
    }
    JuA.debounce = CaQ
});