var Mk = E((Lk) => {
    var ecQ = Lk && Lk.__read || function(A, B) {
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
        AlQ = Lk && Lk.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(Lk, "__esModule", {
        value: !0
    });
    Lk.mapOneOrManyArgs = void 0;
    var BlQ = CT(),
        QlQ = Array.isArray;

    function ZlQ(A, B) {
        return QlQ(B) ? A.apply(void 0, AlQ([], ecQ(B))) : A(B)
    }

    function DlQ(A) {
        return BlQ.map(function(B) {
            return ZlQ(A, B)
        })
    }
    Lk.mapOneOrManyArgs = DlQ
});