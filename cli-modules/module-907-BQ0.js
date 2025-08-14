var BQ0 = E((wcA) => {
    Object.defineProperty(wcA, "__esModule", {
        value: !0
    });
    wcA.windowWhen = void 0;
    var _eQ = SY(),
        xeQ = FB(),
        UcA = U9(),
        veQ = W4();

    function beQ(A) {
        return xeQ.operate(function(B, Q) {
            var Z, D, G = function(I) {
                    Z.error(I), Q.error(I)
                },
                F = function() {
                    D === null || D === void 0 || D.unsubscribe(), Z === null || Z === void 0 || Z.complete(), Z = new _eQ.Subject, Q.next(Z.asObservable());
                    var I;
                    try {
                        I = veQ.innerFrom(A())
                    } catch (Y) {
                        G(Y);
                        return
                    }
                    I.subscribe(D = UcA.createOperatorSubscriber(Q, F, F, G))
                };
            F(), B.subscribe(UcA.createOperatorSubscriber(Q, function(I) {
                return Z.next(I)
            }, function() {
                Z.complete(), Q.complete()
            }, G, function() {
                D === null || D === void 0 || D.unsubscribe(), Z = null
            }))
        })
    }
    wcA.windowWhen = beQ
});