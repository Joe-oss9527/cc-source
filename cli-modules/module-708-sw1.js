var sw1 = E((oxA) => {
    Object.defineProperty(oxA, "__esModule", {
        value: !0
    });
    oxA.refCount = void 0;
    var wuQ = FB(),
        $uQ = U9();

    function quQ() {
        return wuQ.operate(function(A, B) {
            var Q = null;
            A._refCount++;
            var Z = $uQ.createOperatorSubscriber(B, void 0, void 0, void 0, function() {
                if (!A || A._refCount <= 0 || 0 < --A._refCount) {
                    Q = null;
                    return
                }
                var D = A._connection,
                    G = Q;
                if (Q = null, D && (!G || D === G)) D.unsubscribe();
                B.unsubscribe()
            });
            if (A.subscribe(Z), !Z.closed) Q = A.connect()
        })
    }
    oxA.refCount = quQ
});