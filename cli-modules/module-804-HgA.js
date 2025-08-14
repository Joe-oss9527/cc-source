var HgA = E((KgA) => {
    Object.defineProperty(KgA, "__esModule", {
        value: !0
    });
    KgA.using = void 0;
    var EiQ = I3(),
        UiQ = W4(),
        wiQ = bw();

    function $iQ(A, B) {
        return new EiQ.Observable(function(Q) {
            var Z = A(),
                D = B(Z),
                G = D ? UiQ.innerFrom(D) : wiQ.EMPTY;
            return G.subscribe(Q),
                function() {
                    if (Z) Z.unsubscribe()
                }
        })
    }
    KgA.using = $iQ
});