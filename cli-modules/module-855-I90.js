var I90 = E((KmA) => {
    Object.defineProperty(KmA, "__esModule", {
        value: !0
    });
    KmA.isEmpty = void 0;
    var rsQ = FB(),
        osQ = U9();

    function tsQ() {
        return rsQ.operate(function(A, B) {
            A.subscribe(osQ.createOperatorSubscriber(B, function() {
                B.next(!1), B.complete()
            }, function() {
                B.next(!0), B.complete()
            }))
        })
    }
    KmA.isEmpty = tsQ
});