var O90 = E((tmA) => {
    Object.defineProperty(tmA, "__esModule", {
        value: !0
    });
    tmA.repeatWhen = void 0;
    var UoQ = W4(),
        woQ = SY(),
        $oQ = FB(),
        omA = U9();

    function qoQ(A) {
        return $oQ.operate(function(B, Q) {
            var Z, D = !1,
                G, F = !1,
                I = !1,
                Y = function() {
                    return I && F && (Q.complete(), !0)
                },
                W = function() {
                    if (!G) G = new woQ.Subject, UoQ.innerFrom(A(G)).subscribe(omA.createOperatorSubscriber(Q, function() {
                        if (Z) J();
                        else D = !0
                    }, function() {
                        F = !0, Y()
                    }));
                    return G
                },
                J = function() {
                    if (I = !1, Z = B.subscribe(omA.createOperatorSubscriber(Q, void 0, function() {
                            I = !0, !Y() && W().next()
                        })), D) Z.unsubscribe(), Z = null, D = !1, J()
                };
            J()
        })
    }
    tmA.repeatWhen = qoQ
});