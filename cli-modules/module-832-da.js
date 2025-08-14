var da = E((CuA) => {
    Object.defineProperty(CuA, "__esModule", {
        value: !0
    });
    CuA.defaultIfEmpty = void 0;
    var waQ = FB(),
        $aQ = U9();

    function qaQ(A) {
        return waQ.operate(function(B, Q) {
            var Z = !1;
            B.subscribe($aQ.createOperatorSubscriber(Q, function(D) {
                Z = !0, Q.next(D)
            }, function() {
                if (!Z) Q.next(A);
                Q.complete()
            }))
        })
    }
    CuA.defaultIfEmpty = qaQ
});