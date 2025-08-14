var l90 = E((idA) => {
    Object.defineProperty(idA, "__esModule", {
        value: !0
    });
    idA.takeWhile = void 0;
    var htQ = FB(),
        gtQ = U9();

    function utQ(A, B) {
        if (B === void 0) B = !1;
        return htQ.operate(function(Q, Z) {
            var D = 0;
            Q.subscribe(gtQ.createOperatorSubscriber(Z, function(G) {
                var F = A(G, D++);
                (F || B) && Z.next(G), !F && Z.complete()
            }))
        })
    }
    idA.takeWhile = utQ
});