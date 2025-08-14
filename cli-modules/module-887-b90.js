var b90 = E((MdA) => {
    Object.defineProperty(MdA, "__esModule", {
        value: !0
    });
    MdA.skipLast = void 0;
    var YtQ = PY(),
        WtQ = FB(),
        JtQ = U9();

    function XtQ(A) {
        return A <= 0 ? YtQ.identity : WtQ.operate(function(B, Q) {
            var Z = new Array(A),
                D = 0;
            return B.subscribe(JtQ.createOperatorSubscriber(Q, function(G) {
                    var F = D++;
                    if (F < A) Z[F] = G;
                    else {
                        var I = F % A,
                            Y = Z[I];
                        Z[I] = G, Q.next(Y)
                    }
                })),
                function() {
                    Z = null
                }
        })
    }
    MdA.skipLast = XtQ
});