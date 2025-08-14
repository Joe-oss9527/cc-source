var d90 = E((ddA) => {
    Object.defineProperty(ddA, "__esModule", {
        value: !0
    });
    ddA.switchScan = void 0;
    var jtQ = ia(),
        ytQ = FB();

    function ktQ(A, B) {
        return ytQ.operate(function(Q, Z) {
            var D = B;
            return jtQ.switchMap(function(G, F) {
                    return A(D, G, F)
                }, function(G, F) {
                    return D = F, F
                })(Q).subscribe(Z),
                function() {
                    D = null
                }
        })
    }
    ddA.switchScan = ktQ
});