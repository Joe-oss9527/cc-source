var sB0 = E((PuA) => {
    Object.defineProperty(PuA, "__esModule", {
        value: !0
    });
    PuA.dematerialize = void 0;
    var maQ = Z$1(),
        daQ = FB(),
        caQ = U9();

    function laQ() {
        return daQ.operate(function(A, B) {
            A.subscribe(caQ.createOperatorSubscriber(B, function(Q) {
                return maQ.observeNotification(Q, B)
            }))
        })
    }
    PuA.dematerialize = laQ
});