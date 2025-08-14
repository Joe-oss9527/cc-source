var i20 = E((vw) => {
    var QvA = vw && vw.__read || function(A, B) {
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
        ZvA = vw && vw.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(vw, "__esModule", {
        value: !0
    });
    vw.animationFrameProvider = void 0;
    var PuQ = YC();
    vw.animationFrameProvider = {
        schedule: function(A) {
            var B = requestAnimationFrame,
                Q = cancelAnimationFrame,
                Z = vw.animationFrameProvider.delegate;
            if (Z) B = Z.requestAnimationFrame, Q = Z.cancelAnimationFrame;
            var D = B(function(G) {
                Q = void 0, A(G)
            });
            return new PuQ.Subscription(function() {
                return Q === null || Q === void 0 ? void 0 : Q(D)
            })
        },
        requestAnimationFrame: function() {
            var A = [];
            for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
            var Q = vw.animationFrameProvider.delegate;
            return ((Q === null || Q === void 0 ? void 0 : Q.requestAnimationFrame) || requestAnimationFrame).apply(void 0, ZvA([], QvA(A)))
        },
        cancelAnimationFrame: function() {
            var A = [];
            for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
            var Q = vw.animationFrameProvider.delegate;
            return ((Q === null || Q === void 0 ? void 0 : Q.cancelAnimationFrame) || cancelAnimationFrame).apply(void 0, ZvA([], QvA(A)))
        },
        delegate: void 0
    }
});