var uB0 = E((Pk) => {
    var ngA = Pk && Pk.__read || function(A, B) {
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
        agA = Pk && Pk.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(Pk, "__esModule", {
        value: !0
    });
    Pk.combineLatest = void 0;
    var jnQ = G$1(),
        ynQ = FB(),
        knQ = Ug(),
        _nQ = Mk(),
        xnQ = e41(),
        vnQ = SV();

    function sgA() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        var Q = vnQ.popResultSelector(A);
        return Q ? xnQ.pipe(sgA.apply(void 0, agA([], ngA(A))), _nQ.mapOneOrManyArgs(Q)) : ynQ.operate(function(Z, D) {
            jnQ.combineLatestInit(agA([Z], ngA(knQ.argsOrArgArray(A))))(D)
        })
    }
    Pk.combineLatest = sgA
});