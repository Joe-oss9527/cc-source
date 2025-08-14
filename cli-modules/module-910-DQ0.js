var DQ0 = E((hk) => {
    var ieQ = hk && hk.__read || function(A, B) {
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
        neQ = hk && hk.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(hk, "__esModule", {
        value: !0
    });
    hk.zip = void 0;
    var aeQ = I$1(),
        seQ = FB();

    function reQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        return seQ.operate(function(Q, Z) {
            aeQ.zip.apply(void 0, neQ([Q], ieQ(A))).subscribe(Z)
        })
    }
    hk.zip = reQ
});