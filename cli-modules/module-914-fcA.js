var fcA = E((uk) => {
    var D24 = uk && uk.__read || function(A, B) {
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
        G24 = uk && uk.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(uk, "__esModule", {
        value: !0
    });
    uk.race = void 0;
    var F24 = Ug(),
        I24 = $$1();

    function Y24() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        return I24.raceWith.apply(void 0, G24([], D24(F24.argsOrArgArray(A))))
    }
    uk.race = Y24
});