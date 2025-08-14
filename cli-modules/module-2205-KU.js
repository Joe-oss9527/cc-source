var KU = E((zj3, SR0) => {
    var gI = j4();
    Fb();
    TR0();
    PR0();
    j8();
    (function() {
        if (gI.random && gI.random.getBytes) {
            SR0.exports = gI.random;
            return
        }(function(A) {
            var B = {},
                Q = new Array(4),
                Z = gI.util.createBuffer();
            B.formatKey = function(X) {
                var V = gI.util.createBuffer(X);
                return X = new Array(4), X[0] = V.getInt32(), X[1] = V.getInt32(), X[2] = V.getInt32(), X[3] = V.getInt32(), gI.aes._expandKey(X, !1)
            }, B.formatSeed = function(X) {
                var V = gI.util.createBuffer(X);
                return X = new Array(4), X[0] = V.getInt32(), X[1] = V.getInt32(), X[2] = V.getInt32(), X[3] = V.getInt32(), X
            }, B.cipher = function(X, V) {
                return gI.aes._updateBlock(X, V, Q, !1), Z.putInt32(Q[0]), Z.putInt32(Q[1]), Z.putInt32(Q[2]), Z.putInt32(Q[3]), Z.getBytes()
            }, B.increment = function(X) {
                return ++X[3], X
            }, B.md = gI.md.sha256;

            function D() {
                var X = gI.prng.create(B);
                return X.getBytes = function(V, K) {
                    return X.generate(V, K)
                }, X.getBytesSync = function(V) {
                    return X.generate(V)
                }, X
            }
            var G = D(),
                F = null,
                I = gI.util.globalScope,
                Y = I.crypto || I.msCrypto;
            if (Y && Y.getRandomValues) F = function(X) {
                return Y.getRandomValues(X)
            };
            if (gI.options.usePureJavaScript || !gI.util.isNodejs && !F) {
                if (typeof window === "undefined" || window.document === void 0);
                if (G.collectInt(+new Date, 32), typeof navigator !== "undefined") {
                    var W = "";
                    for (var J in navigator) try {
                        if (typeof navigator[J] == "string") W += navigator[J]
                    } catch (X) {}
                    G.collect(W), W = null
                }
                if (A) A().mousemove(function(X) {
                    G.collectInt(X.clientX, 16), G.collectInt(X.clientY, 16)
                }), A().keypress(function(X) {
                    G.collectInt(X.charCode, 8)
                })
            }
            if (!gI.random) gI.random = G;
            else
                for (var J in G) gI.random[J] = G[J];
            gI.random.createInstance = D, SR0.exports = gI.random
        })(typeof jQuery !== "undefined" ? jQuery : null)
    })()
});