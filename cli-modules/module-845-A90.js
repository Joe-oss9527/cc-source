var A90 = E((duA) => {
    Object.defineProperty(duA, "__esModule", {
        value: !0
    });
    duA.every = void 0;
    var EsQ = FB(),
        UsQ = U9();

    function wsQ(A, B) {
        return EsQ.operate(function(Q, Z) {
            var D = 0;
            Q.subscribe(UsQ.createOperatorSubscriber(Z, function(G) {
                if (!A.call(B, G, D++, Q)) Z.next(!1), Z.complete()
            }, function() {
                Z.next(!0), Z.complete()
            }))
        })
    }
    duA.every = wsQ
});