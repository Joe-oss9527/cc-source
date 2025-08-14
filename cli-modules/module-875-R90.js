var R90 = E((smA) => {
    Object.defineProperty(smA, "__esModule", {
        value: !0
    });
    smA.repeat = void 0;
    var KoQ = bw(),
        CoQ = FB(),
        amA = U9(),
        HoQ = W4(),
        zoQ = Ok();

    function EoQ(A) {
        var B, Q = 1 / 0,
            Z;
        if (A != null)
            if (typeof A === "object") B = A.count, Q = B === void 0 ? 1 / 0 : B, Z = A.delay;
            else Q = A;
        return Q <= 0 ? function() {
            return KoQ.EMPTY
        } : CoQ.operate(function(D, G) {
            var F = 0,
                I, Y = function() {
                    if (I === null || I === void 0 || I.unsubscribe(), I = null, Z != null) {
                        var J = typeof Z === "number" ? zoQ.timer(Z) : HoQ.innerFrom(Z(F)),
                            X = amA.createOperatorSubscriber(G, function() {
                                X.unsubscribe(), W()
                            });
                        J.subscribe(X)
                    } else W()
                },
                W = function() {
                    var J = !1;
                    if (I = D.subscribe(amA.createOperatorSubscriber(G, void 0, function() {
                            if (++F < Q)
                                if (I) Y();
                                else J = !0;
                            else G.complete()
                        })), J) Y()
                };
            W()
        })
    }
    smA.repeat = EoQ
});