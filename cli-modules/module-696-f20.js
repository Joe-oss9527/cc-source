var f20 = E((GL) => {
    var $xA = GL && GL.__read || function(A, B) {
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
        qxA = GL && GL.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(GL, "__esModule", {
        value: !0
    });
    GL.timeoutProvider = void 0;
    GL.timeoutProvider = {
        setTimeout: function(A, B) {
            var Q = [];
            for (var Z = 2; Z < arguments.length; Z++) Q[Z - 2] = arguments[Z];
            var D = GL.timeoutProvider.delegate;
            if (D === null || D === void 0 ? void 0 : D.setTimeout) return D.setTimeout.apply(D, qxA([A, B], $xA(Q)));
            return setTimeout.apply(void 0, qxA([A, B], $xA(Q)))
        },
        clearTimeout: function(A) {
            var B = GL.timeoutProvider.delegate;
            return ((B === null || B === void 0 ? void 0 : B.clearTimeout) || clearTimeout)(A)
        },
        delegate: void 0
    }
});