var ia = E((vdA) => {
    Object.defineProperty(vdA, "__esModule", {
        value: !0
    });
    vdA.switchMap = void 0;
    var NtQ = W4(),
        LtQ = FB(),
        xdA = U9();

    function MtQ(A, B) {
        return LtQ.operate(function(Q, Z) {
            var D = null,
                G = 0,
                F = !1,
                I = function() {
                    return F && !D && Z.complete()
                };
            Q.subscribe(xdA.createOperatorSubscriber(Z, function(Y) {
                D === null || D === void 0 || D.unsubscribe();
                var W = 0,
                    J = G++;
                NtQ.innerFrom(A(Y, J)).subscribe(D = xdA.createOperatorSubscriber(Z, function(X) {
                    return Z.next(B ? B(Y, X, J, W++) : X)
                }, function() {
                    D = null, I()
                }))
            }, function() {
                F = !0, I()
            }))
        })
    }
    vdA.switchMap = MtQ
});