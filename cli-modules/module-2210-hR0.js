var hR0 = E((qj3, fR0) => {
    var Wb = j4();
    j8();
    BI1();
    KU();
    (function() {
        if (Wb.prime) {
            fR0.exports = Wb.prime;
            return
        }
        var A = fR0.exports = Wb.prime = Wb.prime || {},
            B = Wb.jsbn.BigInteger,
            Q = [6, 4, 2, 4, 2, 4, 6, 2],
            Z = new B(null);
        Z.fromInt(30);
        var D = function(X, V) {
            return X | V
        };
        A.generateProbablePrime = function(X, V, K) {
            if (typeof V === "function") K = V, V = {};
            V = V || {};
            var C = V.algorithm || "PRIMEINC";
            if (typeof C === "string") C = {
                name: C
            };
            C.options = C.options || {};
            var H = V.prng || Wb.random,
                z = {
                    nextBytes: function($) {
                        var L = H.getBytesSync($.length);
                        for (var N = 0; N < $.length; ++N) $[N] = L.charCodeAt(N)
                    }
                };
            if (C.name === "PRIMEINC") return G(X, z, C.options, K);
            throw new Error("Invalid prime generation algorithm: " + C.name)
        };

        function G(X, V, K, C) {
            if ("workers" in K) return Y(X, V, K, C);
            return F(X, V, K, C)
        }

        function F(X, V, K, C) {
            var H = W(X, V),
                z = 0,
                $ = J(H.bitLength());
            if ("millerRabinTests" in K) $ = K.millerRabinTests;
            var L = 10;
            if ("maxBlockTime" in K) L = K.maxBlockTime;
            I(H, X, V, z, $, L, C)
        }

        function I(X, V, K, C, H, z, $) {
            var L = +new Date;
            do {
                if (X.bitLength() > V) X = W(V, K);
                if (X.isProbablePrime(H)) return $(null, X);
                X.dAddOffset(Q[C++ % 8], 0)
            } while (z < 0 || +new Date - L < z);
            Wb.util.setImmediate(function() {
                I(X, V, K, C, H, z, $)
            })
        }

        function Y(X, V, K, C) {
            if (typeof Worker === "undefined") return F(X, V, K, C);
            var H = W(X, V),
                z = K.workers,
                $ = K.workLoad || 100,
                L = $ * 30 / 8,
                N = K.workerScript || "forge/prime.worker.js";
            if (z === -1) return Wb.util.estimateCores(function(O, P) {
                if (O) P = 2;
                z = P - 1, R()
            });
            R();

            function R() {
                z = Math.max(1, z);
                var O = [];
                for (var P = 0; P < z; ++P) O[P] = new Worker(N);
                var j = z;
                for (var P = 0; P < z; ++P) O[P].addEventListener("message", y);
                var b = !1;

                function y(c) {
                    if (b) return;
                    --j;
                    var h = c.data;
                    if (h.found) {
                        for (var a = 0; a < O.length; ++a) O[a].terminate();
                        return b = !0, C(null, new B(h.prime, 16))
                    }
                    if (H.bitLength() > X) H = W(X, V);
                    var n = H.toString(16);
                    c.target.postMessage({
                        hex: n,
                        workLoad: $
                    }), H.dAddOffset(L, 0)
                }
            }
        }

        function W(X, V) {
            var K = new B(X, V),
                C = X - 1;
            if (!K.testBit(C)) K.bitwiseTo(B.ONE.shiftLeft(C), D, K);
            return K.dAddOffset(31 - K.mod(Z).byteValue(), 0), K
        }

        function J(X) {
            if (X <= 100) return 27;
            if (X <= 150) return 18;
            if (X <= 200) return 15;
            if (X <= 250) return 12;
            if (X <= 300) return 9;
            if (X <= 350) return 8;
            if (X <= 400) return 7;
            if (X <= 500) return 6;
            if (X <= 600) return 5;
            if (X <= 800) return 4;
            if (X <= 1250) return 3;
            return 2
        }
    })()
});