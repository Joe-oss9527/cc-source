var bB0 = E((_gA) => {
    Object.defineProperty(_gA, "__esModule", {
        value: !0
    });
    _gA.catchError = void 0;
    var YnQ = W4(),
        WnQ = U9(),
        JnQ = FB();

    function kgA(A) {
        return JnQ.operate(function(B, Q) {
            var Z = null,
                D = !1,
                G;
            if (Z = B.subscribe(WnQ.createOperatorSubscriber(Q, void 0, void 0, function(F) {
                    if (G = YnQ.innerFrom(A(F, kgA(A)(B))), Z) Z.unsubscribe(), Z = null, G.subscribe(Q);
                    else D = !0
                })), D) Z.unsubscribe(), Z = null, G.subscribe(Q)
        })
    }
    _gA.catchError = kgA
});