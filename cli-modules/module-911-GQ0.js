var GQ0 = E((gk) => {
    var oeQ = gk && gk.__read || function(A, B) {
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
        teQ = gk && gk.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(gk, "__esModule", {
        value: !0
    });
    gk.zipWith = void 0;
    var eeQ = DQ0();

    function A14() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        return eeQ.zip.apply(void 0, teQ([], oeQ(A)))
    }
    gk.zipWith = A14
});