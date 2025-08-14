var f90 = E((TdA) => {
    Object.defineProperty(TdA, "__esModule", {
        value: !0
    });
    TdA.skipUntil = void 0;
    var VtQ = FB(),
        OdA = U9(),
        KtQ = W4(),
        CtQ = TY();

    function HtQ(A) {
        return VtQ.operate(function(B, Q) {
            var Z = !1,
                D = OdA.createOperatorSubscriber(Q, function() {
                    D === null || D === void 0 || D.unsubscribe(), Z = !0
                }, CtQ.noop);
            KtQ.innerFrom(A).subscribe(D), B.subscribe(OdA.createOperatorSubscriber(Q, function(G) {
                return Z && Q.next(G)
            }))
        })
    }
    TdA.skipUntil = HtQ
});