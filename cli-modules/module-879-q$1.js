var q$1 = E((IdA) => {
    Object.defineProperty(IdA, "__esModule", {
        value: !0
    });
    IdA.sample = void 0;
    var yoQ = W4(),
        koQ = FB(),
        _oQ = TY(),
        FdA = U9();

    function xoQ(A) {
        return koQ.operate(function(B, Q) {
            var Z = !1,
                D = null;
            B.subscribe(FdA.createOperatorSubscriber(Q, function(G) {
                Z = !0, D = G
            })), yoQ.innerFrom(A).subscribe(FdA.createOperatorSubscriber(Q, function() {
                if (Z) {
                    Z = !1;
                    var G = D;
                    D = null, Q.next(G)
                }
            }, _oQ.noop))
        })
    }
    IdA.sample = xoQ
});