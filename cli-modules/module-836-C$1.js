var C$1 = E((MuA) => {
    Object.defineProperty(MuA, "__esModule", {
        value: !0
    });
    MuA.delayWhen = void 0;
    var kaQ = D61(),
        NuA = ca(),
        _aQ = V$1(),
        xaQ = K$1(),
        vaQ = WL(),
        baQ = W4();

    function LuA(A, B) {
        if (B) return function(Q) {
            return kaQ.concat(B.pipe(NuA.take(1), _aQ.ignoreElements()), Q.pipe(LuA(A)))
        };
        return vaQ.mergeMap(function(Q, Z) {
            return baQ.innerFrom(A(Q, Z)).pipe(NuA.take(1), xaQ.mapTo(Q))
        })
    }
    MuA.delayWhen = LuA
});