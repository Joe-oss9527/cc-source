var hB0 = E((mgA) => {
    Object.defineProperty(mgA, "__esModule", {
        value: !0
    });
    mgA.joinAllInternals = void 0;
    var $nQ = PY(),
        qnQ = Mk(),
        NnQ = e41(),
        LnQ = WL(),
        MnQ = W$1();

    function RnQ(A, B) {
        return NnQ.pipe(MnQ.toArray(), LnQ.mergeMap(function(Q) {
            return A(Q)
        }), B ? qnQ.mapOneOrManyArgs(B) : $nQ.identity)
    }
    mgA.joinAllInternals = RnQ
});