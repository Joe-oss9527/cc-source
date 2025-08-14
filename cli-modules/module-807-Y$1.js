var Y$1 = E((wgA) => {
    Object.defineProperty(wgA, "__esModule", {
        value: !0
    });
    wgA.audit = void 0;
    var jiQ = FB(),
        yiQ = W4(),
        UgA = U9();

    function kiQ(A) {
        return jiQ.operate(function(B, Q) {
            var Z = !1,
                D = null,
                G = null,
                F = !1,
                I = function() {
                    if (G === null || G === void 0 || G.unsubscribe(), G = null, Z) {
                        Z = !1;
                        var W = D;
                        D = null, Q.next(W)
                    }
                    F && Q.complete()
                },
                Y = function() {
                    G = null, F && Q.complete()
                };
            B.subscribe(UgA.createOperatorSubscriber(Q, function(W) {
                if (Z = !0, D = W, !G) yiQ.innerFrom(A(W)).subscribe(G = UgA.createOperatorSubscriber(Q, I, Y))
            }, function() {
                F = !0, (!Z || !G || G.closed) && Q.complete()
            }))
        })
    }
    wgA.audit = kiQ
});