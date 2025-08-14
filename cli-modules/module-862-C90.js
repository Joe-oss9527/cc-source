var C90 = E((OmA) => {
    Object.defineProperty(OmA, "__esModule", {
        value: !0
    });
    OmA.mergeScan = void 0;
    var $rQ = FB(),
        qrQ = F$1();

    function NrQ(A, B, Q) {
        if (Q === void 0) Q = 1 / 0;
        return $rQ.operate(function(Z, D) {
            var G = B;
            return qrQ.mergeInternals(Z, D, function(F, I) {
                return A(G, F, I)
            }, Q, function(F) {
                G = F
            }, !1, void 0, function() {
                return G = null
            })
        })
    }
    OmA.mergeScan = NrQ
});