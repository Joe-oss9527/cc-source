var CT = E((vfA) => {
    Object.defineProperty(vfA, "__esModule", {
        value: !0
    });
    vfA.map = void 0;
    var rcQ = FB(),
        ocQ = U9();

    function tcQ(A, B) {
        return rcQ.operate(function(Q, Z) {
            var D = 0;
            Q.subscribe(ocQ.createOperatorSubscriber(Z, function(G) {
                Z.next(A.call(B, G, D++))
            }))
        })
    }
    vfA.map = tcQ
});