var x90 = E(($dA) => {
    Object.defineProperty($dA, "__esModule", {
        value: !0
    });
    $dA.single = void 0;
    var AtQ = Nk(),
        BtQ = EB0(),
        QtQ = zB0(),
        ZtQ = FB(),
        DtQ = U9();

    function GtQ(A) {
        return ZtQ.operate(function(B, Q) {
            var Z = !1,
                D, G = !1,
                F = 0;
            B.subscribe(DtQ.createOperatorSubscriber(Q, function(I) {
                if (G = !0, !A || A(I, F++, B)) Z && Q.error(new BtQ.SequenceError("Too many matching values")), Z = !0, D = I
            }, function() {
                if (Z) Q.next(D), Q.complete();
                else Q.error(G ? new QtQ.NotFoundError("No matching values") : new AtQ.EmptyError)
            }))
        })
    }
    $dA.single = GtQ
});