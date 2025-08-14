var r90 = E((JcA) => {
    Object.defineProperty(JcA, "__esModule", {
        value: !0
    });
    JcA.window = void 0;
    var YcA = SY(),
        XeQ = FB(),
        WcA = U9(),
        VeQ = TY(),
        KeQ = W4();

    function CeQ(A) {
        return XeQ.operate(function(B, Q) {
            var Z = new YcA.Subject;
            Q.next(Z.asObservable());
            var D = function(G) {
                Z.error(G), Q.error(G)
            };
            return B.subscribe(WcA.createOperatorSubscriber(Q, function(G) {
                    return Z === null || Z === void 0 ? void 0 : Z.next(G)
                }, function() {
                    Z.complete(), Q.complete()
                }, D)), KeQ.innerFrom(A).subscribe(WcA.createOperatorSubscriber(Q, function() {
                    Z.complete(), Q.next(Z = new YcA.Subject)
                }, VeQ.noop, D)),
                function() {
                    Z === null || Z === void 0 || Z.unsubscribe(), Z = null
                }
        })
    }
    JcA.window = CeQ
});