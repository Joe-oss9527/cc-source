var z$1 = E((nuA) => {
    Object.defineProperty(nuA, "__esModule", {
        value: !0
    });
    nuA.exhaustMap = void 0;
    var $sQ = CT(),
        luA = W4(),
        qsQ = FB(),
        puA = U9();

    function iuA(A, B) {
        if (B) return function(Q) {
            return Q.pipe(iuA(function(Z, D) {
                return luA.innerFrom(A(Z, D)).pipe($sQ.map(function(G, F) {
                    return B(Z, G, D, F)
                }))
            }))
        };
        return qsQ.operate(function(Q, Z) {
            var D = 0,
                G = null,
                F = !1;
            Q.subscribe(puA.createOperatorSubscriber(Z, function(I) {
                if (!G) G = puA.createOperatorSubscriber(Z, void 0, function() {
                    G = null, F && Z.complete()
                }), luA.innerFrom(A(I, D++)).subscribe(G)
            }, function() {
                F = !0, !G && Z.complete()
            }))
        })
    }
    nuA.exhaustMap = iuA
});