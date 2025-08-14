var PR0 = E((Hj3, DfB) => {
    var WR = j4();
    j8();
    var Eh1 = null;
    if (WR.util.isNodejs && !WR.options.usePureJavaScript && !process.versions["node-webkit"]) Eh1 = W1("crypto");
    var ME8 = DfB.exports = WR.prng = WR.prng || {};
    ME8.create = function(A) {
        var B = {
                plugin: A,
                key: null,
                seed: null,
                time: null,
                reseeds: 0,
                generated: 0,
                keyBytes: ""
            },
            Q = A.md,
            Z = new Array(32);
        for (var D = 0; D < 32; ++D) Z[D] = Q.create();
        B.pools = Z, B.pool = 0, B.generate = function(W, J) {
            if (!J) return B.generateSync(W);
            var X = B.plugin.cipher,
                V = B.plugin.increment,
                K = B.plugin.formatKey,
                C = B.plugin.formatSeed,
                H = WR.util.createBuffer();
            B.key = null, z();

            function z($) {
                if ($) return J($);
                if (H.length() >= W) return J(null, H.getBytes(W));
                if (B.generated > 1048575) B.key = null;
                if (B.key === null) return WR.util.nextTick(function() {
                    G(z)
                });
                var L = X(B.key, B.seed);
                B.generated += L.length, H.putBytes(L), B.key = K(X(B.key, V(B.seed))), B.seed = C(X(B.key, B.seed)), WR.util.setImmediate(z)
            }
        }, B.generateSync = function(W) {
            var J = B.plugin.cipher,
                X = B.plugin.increment,
                V = B.plugin.formatKey,
                K = B.plugin.formatSeed;
            B.key = null;
            var C = WR.util.createBuffer();
            while (C.length() < W) {
                if (B.generated > 1048575) B.key = null;
                if (B.key === null) F();
                var H = J(B.key, B.seed);
                B.generated += H.length, C.putBytes(H), B.key = V(J(B.key, X(B.seed))), B.seed = K(J(B.key, B.seed))
            }
            return C.getBytes(W)
        };

        function G(W) {
            if (B.pools[0].messageLength >= 32) return I(), W();
            var J = 32 - B.pools[0].messageLength << 5;
            B.seedFile(J, function(X, V) {
                if (X) return W(X);
                B.collect(V), I(), W()
            })
        }

        function F() {
            if (B.pools[0].messageLength >= 32) return I();
            var W = 32 - B.pools[0].messageLength << 5;
            B.collect(B.seedFileSync(W)), I()
        }

        function I() {
            B.reseeds = B.reseeds === 4294967295 ? 0 : B.reseeds + 1;
            var W = B.plugin.md.create();
            W.update(B.keyBytes);
            var J = 1;
            for (var X = 0; X < 32; ++X) {
                if (B.reseeds % J === 0) W.update(B.pools[X].digest().getBytes()), B.pools[X].start();
                J = J << 1
            }
            B.keyBytes = W.digest().getBytes(), W.start(), W.update(B.keyBytes);
            var V = W.digest().getBytes();
            B.key = B.plugin.formatKey(B.keyBytes), B.seed = B.plugin.formatSeed(V), B.generated = 0
        }

        function Y(W) {
            var J = null,
                X = WR.util.globalScope,
                V = X.crypto || X.msCrypto;
            if (V && V.getRandomValues) J = function(O) {
                return V.getRandomValues(O)
            };
            var K = WR.util.createBuffer();
            if (J)
                while (K.length() < W) {
                    var C = Math.max(1, Math.min(W - K.length(), 65536) / 4),
                        H = new Uint32Array(Math.floor(C));
                    try {
                        J(H);
                        for (var z = 0; z < H.length; ++z) K.putInt32(H[z])
                    } catch (O) {
                        if (!(typeof QuotaExceededError !== "undefined" && O instanceof QuotaExceededError)) throw O
                    }
                }
            if (K.length() < W) {
                var $, L, N, R = Math.floor(Math.random() * 65536);
                while (K.length() < W) {
                    L = 16807 * (R & 65535), $ = 16807 * (R >> 16), L += ($ & 32767) << 16, L += $ >> 15, L = (L & 2147483647) + (L >> 31), R = L & 4294967295;
                    for (var z = 0; z < 3; ++z) N = R >>> (z << 3), N ^= Math.floor(Math.random() * 256), K.putByte(N & 255)
                }
            }
            return K.getBytes(W)
        }
        if (Eh1) B.seedFile = function(W, J) {
            Eh1.randomBytes(W, function(X, V) {
                if (X) return J(X);
                J(null, V.toString())
            })
        }, B.seedFileSync = function(W) {
            return Eh1.randomBytes(W).toString()
        };
        else B.seedFile = function(W, J) {
            try {
                J(null, Y(W))
            } catch (X) {
                J(X)
            }
        }, B.seedFileSync = Y;
        return B.collect = function(W) {
            var J = W.length;
            for (var X = 0; X < J; ++X) B.pools[B.pool].update(W.substr(X, 1)), B.pool = B.pool === 31 ? 0 : B.pool + 1
        }, B.collectInt = function(W, J) {
            var X = "";
            for (var V = 0; V < J; V += 8) X += String.fromCharCode(W >> V & 255);
            B.collect(X)
        }, B.registerWorker = function(W) {
            if (W === self) B.seedFile = function(X, V) {
                function K(C) {
                    var H = C.data;
                    if (H.forge && H.forge.prng) self.removeEventListener("message", K), V(H.forge.prng.err, H.forge.prng.bytes)
                }
                self.addEventListener("message", K), self.postMessage({
                    forge: {
                        prng: {
                            needed: X
                        }
                    }
                })
            };
            else {
                var J = function(X) {
                    var V = X.data;
                    if (V.forge && V.forge.prng) B.seedFile(V.forge.prng.needed, function(K, C) {
                        W.postMessage({
                            forge: {
                                prng: {
                                    err: K,
                                    bytes: C
                                }
                            }
                        })
                    })
                };
                W.addEventListener("message", J)
            }
        }, B
    }
});