var xa = E((kbA) => {
    Object.defineProperty(kbA, "__esModule", {
        value: !0
    });
    kbA.observeOn = void 0;
    var JB0 = VT(),
        SdQ = FB(),
        jdQ = U9();

    function ydQ(A, B) {
        if (B === void 0) B = 0;
        return SdQ.operate(function(Q, Z) {
            Q.subscribe(jdQ.createOperatorSubscriber(Z, function(D) {
                return JB0.executeSchedule(Z, A, function() {
                    return Z.next(D)
                }, B)
            }, function() {
                return JB0.executeSchedule(Z, A, function() {
                    return Z.complete()
                }, B)
            }, function(D) {
                return JB0.executeSchedule(Z, A, function() {
                    return Z.error(D)
                }, B)
            }))
        })
    }
    kbA.observeOn = ydQ
});