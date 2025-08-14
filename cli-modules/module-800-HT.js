var HT = E((ehA) => {
    Object.defineProperty(ehA, "__esModule", {
        value: !0
    });
    ehA.filter = void 0;
    var DiQ = FB(),
        GiQ = U9();

    function FiQ(A, B) {
        return DiQ.operate(function(Q, Z) {
            var D = 0;
            Q.subscribe(GiQ.createOperatorSubscriber(Z, function(G) {
                return A.call(B, G, D++) && Z.next(G)
            }))
        })
    }
    ehA.filter = FiQ
});