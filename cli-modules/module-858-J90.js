var J90 = E((EmA) => {
    Object.defineProperty(EmA, "__esModule", {
        value: !0
    });
    EmA.materialize = void 0;
    var W90 = Z$1(),
        XrQ = FB(),
        VrQ = U9();

    function KrQ() {
        return XrQ.operate(function(A, B) {
            A.subscribe(VrQ.createOperatorSubscriber(B, function(Q) {
                B.next(W90.Notification.createNext(Q))
            }, function() {
                B.next(W90.Notification.createComplete()), B.complete()
            }, function(Q) {
                B.next(W90.Notification.createError(Q)), B.complete()
            }))
        })
    }
    EmA.materialize = KrQ
});