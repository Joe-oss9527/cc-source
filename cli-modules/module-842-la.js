var la = E((fuA) => {
    Object.defineProperty(fuA, "__esModule", {
        value: !0
    });
    fuA.throwIfEmpty = void 0;
    var QsQ = Nk(),
        ZsQ = FB(),
        DsQ = U9();

    function GsQ(A) {
        if (A === void 0) A = FsQ;
        return ZsQ.operate(function(B, Q) {
            var Z = !1;
            B.subscribe(DsQ.createOperatorSubscriber(Q, function(D) {
                Z = !0, Q.next(D)
            }, function() {
                return Z ? Q.complete() : Q.error(A())
            }))
        })
    }
    fuA.throwIfEmpty = GsQ;

    function FsQ() {
        return new QsQ.EmptyError
    }
});