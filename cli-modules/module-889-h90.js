var h90 = E((SdA) => {
    Object.defineProperty(SdA, "__esModule", {
        value: !0
    });
    SdA.skipWhile = void 0;
    var ztQ = FB(),
        EtQ = U9();

    function UtQ(A) {
        return ztQ.operate(function(B, Q) {
            var Z = !1,
                D = 0;
            B.subscribe(EtQ.createOperatorSubscriber(Q, function(G) {
                return (Z || (Z = !A(G, D++))) && Q.next(G)
            }))
        })
    }
    SdA.skipWhile = UtQ
});