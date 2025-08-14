var cB0 = E((jk) => {
    var lnQ = jk && jk.__read || function(A, B) {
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
        pnQ = jk && jk.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(jk, "__esModule", {
        value: !0
    });
    jk.concat = void 0;
    var inQ = FB(),
        nnQ = Z61(),
        anQ = SV(),
        snQ = KT();

    function rnQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        var Q = anQ.popScheduler(A);
        return inQ.operate(function(Z, D) {
            nnQ.concatAll()(snQ.from(pnQ([Z], lnQ(A)), Q)).subscribe(D)
        })
    }
    jk.concat = rnQ
});