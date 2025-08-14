var P90 = E((DdA) => {
    Object.defineProperty(DdA, "__esModule", {
        value: !0
    });
    DdA.retryWhen = void 0;
    var ToQ = W4(),
        PoQ = SY(),
        SoQ = FB(),
        ZdA = U9();

    function joQ(A) {
        return SoQ.operate(function(B, Q) {
            var Z, D = !1,
                G, F = function() {
                    if (Z = B.subscribe(ZdA.createOperatorSubscriber(Q, void 0, void 0, function(I) {
                            if (!G) G = new PoQ.Subject, ToQ.innerFrom(A(G)).subscribe(ZdA.createOperatorSubscriber(Q, function() {
                                return Z ? F() : D = !0
                            }));
                            if (G) G.next(I)
                        })), D) Z.unsubscribe(), Z = null, D = !1, F()
                };
            F()
        })
    }
    DdA.retryWhen = joQ
});