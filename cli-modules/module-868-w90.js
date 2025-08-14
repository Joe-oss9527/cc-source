var w90 = E((vmA) => {
    Object.defineProperty(vmA, "__esModule", {
        value: !0
    });
    vmA.pairwise = void 0;
    var crQ = FB(),
        lrQ = U9();

    function prQ() {
        return crQ.operate(function(A, B) {
            var Q, Z = !1;
            A.subscribe(lrQ.createOperatorSubscriber(B, function(D) {
                var G = Q;
                Q = D, Z && B.next([G, D]), Z = !0
            }))
        })
    }
    vmA.pairwise = prQ
});