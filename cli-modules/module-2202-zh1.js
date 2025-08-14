var zh1 = E((Kj3, tbB) => {
    var TX = j4();
    d01();
    GR();
    j8();
    var NE8 = TX.pkcs5 = TX.pkcs5 || {},
        fS;
    if (TX.util.isNodejs && !TX.options.usePureJavaScript) fS = W1("crypto");
    tbB.exports = TX.pbkdf2 = NE8.pbkdf2 = function(A, B, Q, Z, D, G) {
        if (typeof D === "function") G = D, D = null;
        if (TX.util.isNodejs && !TX.options.usePureJavaScript && fS.pbkdf2 && (D === null || typeof D !== "object") && (fS.pbkdf2Sync.length > 4 || (!D || D === "sha1"))) {
            if (typeof D !== "string") D = "sha1";
            if (A = Buffer.from(A, "binary"), B = Buffer.from(B, "binary"), !G) {
                if (fS.pbkdf2Sync.length === 4) return fS.pbkdf2Sync(A, B, Q, Z).toString("binary");
                return fS.pbkdf2Sync(A, B, Q, Z, D).toString("binary")
            }
            if (fS.pbkdf2Sync.length === 4) return fS.pbkdf2(A, B, Q, Z, function(N, R) {
                if (N) return G(N);
                G(null, R.toString("binary"))
            });
            return fS.pbkdf2(A, B, Q, Z, D, function(N, R) {
                if (N) return G(N);
                G(null, R.toString("binary"))
            })
        }
        if (typeof D === "undefined" || D === null) D = "sha1";
        if (typeof D === "string") {
            if (!(D in TX.md.algorithms)) throw new Error("Unknown hash algorithm: " + D);
            D = TX.md[D].create()
        }
        var F = D.digestLength;
        if (Z > 4294967295 * F) {
            var I = new Error("Derived key is too long.");
            if (G) return G(I);
            throw I
        }
        var Y = Math.ceil(Z / F),
            W = Z - (Y - 1) * F,
            J = TX.hmac.create();
        J.start(D, A);
        var X = "",
            V, K, C;
        if (!G) {
            for (var H = 1; H <= Y; ++H) {
                J.start(null, null), J.update(B), J.update(TX.util.int32ToBytes(H)), V = C = J.digest().getBytes();
                for (var z = 2; z <= Q; ++z) J.start(null, null), J.update(C), K = J.digest().getBytes(), V = TX.util.xorBytes(V, K, F), C = K;
                X += H < Y ? V : V.substr(0, W)
            }
            return X
        }
        var H = 1,
            z;

        function $() {
            if (H > Y) return G(null, X);
            J.start(null, null), J.update(B), J.update(TX.util.int32ToBytes(H)), V = C = J.digest().getBytes(), z = 2, L()
        }

        function L() {
            if (z <= Q) return J.start(null, null), J.update(C), K = J.digest().getBytes(), V = TX.util.xorBytes(V, K, F), C = K, ++z, TX.util.setImmediate(L);
            X += H < Y ? V : V.substr(0, W), ++H, $()
        }
        $()
    }
});