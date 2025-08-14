var $$1 = E((vk) => {
    var IoQ = vk && vk.__read || function(A, B) {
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
        YoQ = vk && vk.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(vk, "__esModule", {
        value: !0
    });
    vk.raceWith = void 0;
    var WoQ = TB0(),
        JoQ = FB(),
        XoQ = PY();

    function VoQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        return !A.length ? XoQ.identity : JoQ.operate(function(Q, Z) {
            WoQ.raceInit(YoQ([Q], IoQ(A)))(Z)
        })
    }
    vk.raceWith = VoQ
});