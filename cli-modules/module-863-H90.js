var H90 = E((_k) => {
    var LrQ = _k && _k.__read || function(A, B) {
            var Q = typeof Symbol === "function" && A[Symbol.iterator];
            if (!Q) return A;
            var Z = Q.call(A),
                D, G = [],
                F;
            try {
                while ((B === void 0 || B-- > 0) && !(D = Z.next()).done) G.push(D.value)
            } catch (I) {
                F = {
                    error: I
                }
            } finally {
                try {
                    if (D && !D.done && (Q = Z.return)) Q.call(Z)
                } finally {
                    if (F) throw F.error
                }
            }
            return G
        },
        MrQ = _k && _k.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(_k, "__esModule", {
        value: !0
    });
    _k.merge = void 0;
    var RrQ = FB(),
        OrQ = ba(),
        PmA = SV(),
        TrQ = KT();

    function PrQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        var Q = PmA.popScheduler(A),
            Z = PmA.popNumber(A, 1 / 0);
        return RrQ.operate(function(D, G) {
            OrQ.mergeAll(Z)(TrQ.from(MrQ([D], LrQ(A)), Q)).subscribe(G)
        })
    }
    _k.merge = PrQ
});