var UvA = E((IL) => {
    var zvA = IL && IL.__read || function(A, B) {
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
        EvA = IL && IL.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(IL, "__esModule", {
        value: !0
    });
    IL.intervalProvider = void 0;
    IL.intervalProvider = {
        setInterval: function(A, B) {
            var Q = [];
            for (var Z = 2; Z < arguments.length; Z++) Q[Z - 2] = arguments[Z];
            var D = IL.intervalProvider.delegate;
            if (D === null || D === void 0 ? void 0 : D.setInterval) return D.setInterval.apply(D, EvA([A, B], zvA(Q)));
            return setInterval.apply(void 0, EvA([A, B], zvA(Q)))
        },
        clearInterval: function(A) {
            var B = IL.intervalProvider.delegate;
            return ((B === null || B === void 0 ? void 0 : B.clearInterval) || clearInterval)(A)
        },
        delegate: void 0
    }
});