var rB0 = E((yuA) => {
    Object.defineProperty(yuA, "__esModule", {
        value: !0
    });
    yuA.distinct = void 0;
    var paQ = FB(),
        juA = U9(),
        iaQ = TY(),
        naQ = W4();

    function aaQ(A, B) {
        return paQ.operate(function(Q, Z) {
            var D = new Set;
            Q.subscribe(juA.createOperatorSubscriber(Z, function(G) {
                var F = A ? A(G) : G;
                if (!D.has(F)) D.add(F), Z.next(G)
            })), B && naQ.innerFrom(B).subscribe(juA.createOperatorSubscriber(Z, function() {
                return D.clear()
            }, iaQ.noop))
        })
    }
    yuA.distinct = aaQ
});