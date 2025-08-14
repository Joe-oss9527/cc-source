var RvA = E((YL) => {
    var QmQ = YL && YL.__read || function(A, B) {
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
        ZmQ = YL && YL.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(YL, "__esModule", {
        value: !0
    });
    YL.immediateProvider = void 0;
    var MvA = LvA(),
        DmQ = MvA.Immediate.setImmediate,
        GmQ = MvA.Immediate.clearImmediate;
    YL.immediateProvider = {
        setImmediate: function() {
            var A = [];
            for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
            var Q = YL.immediateProvider.delegate;
            return ((Q === null || Q === void 0 ? void 0 : Q.setImmediate) || DmQ).apply(void 0, ZmQ([], QmQ(A)))
        },
        clearImmediate: function(A) {
            var B = YL.immediateProvider.delegate;
            return ((B === null || B === void 0 ? void 0 : B.clearImmediate) || GmQ)(A)
        },
        delegate: void 0
    }
});