var U90 = E((JL) => {
    var grQ = JL && JL.__read || function(A, B) {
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
        urQ = JL && JL.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(JL, "__esModule", {
        value: !0
    });
    JL.onErrorResumeNext = JL.onErrorResumeNextWith = void 0;
    var mrQ = Ug(),
        drQ = RB0();

    function xmA() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        var Q = mrQ.argsOrArgArray(A);
        return function(Z) {
            return drQ.onErrorResumeNext.apply(void 0, urQ([Z], grQ(Q)))
        }
    }
    JL.onErrorResumeNextWith = xmA;
    JL.onErrorResumeNext = xmA
});