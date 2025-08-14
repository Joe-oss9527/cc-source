var c90 = E((ldA) => {
    Object.defineProperty(ldA, "__esModule", {
        value: !0
    });
    ldA.takeUntil = void 0;
    var _tQ = FB(),
        xtQ = U9(),
        vtQ = W4(),
        btQ = TY();

    function ftQ(A) {
        return _tQ.operate(function(B, Q) {
            vtQ.innerFrom(A).subscribe(xtQ.createOperatorSubscriber(Q, function() {
                return Q.complete()
            }, btQ.noop)), !Q.closed && B.subscribe(Q)
        })
    }
    ldA.takeUntil = ftQ
});