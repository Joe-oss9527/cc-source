var eB0 = E((kk) => {
    var VsQ = kk && kk.__read || function(A, B) {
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
        KsQ = kk && kk.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(kk, "__esModule", {
        value: !0
    });
    kk.endWith = void 0;
    var CsQ = D61(),
        HsQ = Q$1();

    function zsQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        return function(Q) {
            return CsQ.concat(Q, HsQ.of.apply(void 0, KsQ([], VsQ(A))))
        }
    }
    kk.endWith = zsQ
});