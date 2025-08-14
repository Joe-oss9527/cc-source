var vB0 = E((jgA) => {
    Object.defineProperty(jgA, "__esModule", {
        value: !0
    });
    jgA.bufferWhen = void 0;
    var DnQ = FB(),
        GnQ = TY(),
        SgA = U9(),
        FnQ = W4();

    function InQ(A) {
        return DnQ.operate(function(B, Q) {
            var Z = null,
                D = null,
                G = function() {
                    D === null || D === void 0 || D.unsubscribe();
                    var F = Z;
                    Z = [], F && Q.next(F), FnQ.innerFrom(A()).subscribe(D = SgA.createOperatorSubscriber(Q, G, GnQ.noop))
                };
            G(), B.subscribe(SgA.createOperatorSubscriber(Q, function(F) {
                return Z === null || Z === void 0 ? void 0 : Z.push(F)
            }, function() {
                Z && Q.next(Z), Q.complete()
            }, void 0, function() {
                return Z = D = null
            }))
        })
    }
    jgA.bufferWhen = InQ
});