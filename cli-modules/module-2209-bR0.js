var bR0 = E(($j3, qfB) => {
    var XR = j4();
    j8();
    KU();
    i01();
    var $fB = qfB.exports = XR.pkcs1 = XR.pkcs1 || {};
    $fB.encode_rsa_oaep = function(A, B, Q) {
        var Z, D, G, F;
        if (typeof Q === "string") Z = Q, D = arguments[3] || void 0, G = arguments[4] || void 0;
        else if (Q) {
            if (Z = Q.label || void 0, D = Q.seed || void 0, G = Q.md || void 0, Q.mgf1 && Q.mgf1.md) F = Q.mgf1.md
        }
        if (!G) G = XR.md.sha1.create();
        else G.start();
        if (!F) F = G;
        var I = Math.ceil(A.n.bitLength() / 8),
            Y = I - 2 * G.digestLength - 2;
        if (B.length > Y) {
            var W = new Error("RSAES-OAEP input message length is too long.");
            throw W.length = B.length, W.maxLength = Y, W
        }
        if (!Z) Z = "";
        G.update(Z, "raw");
        var J = G.digest(),
            X = "",
            V = Y - B.length;
        for (var K = 0; K < V; K++) X += "\x00";
        var C = J.getBytes() + X + "\x01" + B;
        if (!D) D = XR.random.getBytes(G.digestLength);
        else if (D.length !== G.digestLength) {
            var W = new Error("Invalid RSAES-OAEP seed. The seed length must match the digest length.");
            throw W.seedLength = D.length, W.digestLength = G.digestLength, W
        }
        var H = $h1(D, I - G.digestLength - 1, F),
            z = XR.util.xorBytes(C, H, C.length),
            $ = $h1(z, G.digestLength, F),
            L = XR.util.xorBytes(D, $, D.length);
        return "\x00" + L + z
    };
    $fB.decode_rsa_oaep = function(A, B, Q) {
        var Z, D, G;
        if (typeof Q === "string") Z = Q, D = arguments[3] || void 0;
        else if (Q) {
            if (Z = Q.label || void 0, D = Q.md || void 0, Q.mgf1 && Q.mgf1.md) G = Q.mgf1.md
        }
        var F = Math.ceil(A.n.bitLength() / 8);
        if (B.length !== F) {
            var z = new Error("RSAES-OAEP encoded message length is invalid.");
            throw z.length = B.length, z.expectedLength = F, z
        }
        if (D === void 0) D = XR.md.sha1.create();
        else D.start();
        if (!G) G = D;
        if (F < 2 * D.digestLength + 2) throw new Error("RSAES-OAEP key is too short for the hash function.");
        if (!Z) Z = "";
        D.update(Z, "raw");
        var I = D.digest().getBytes(),
            Y = B.charAt(0),
            W = B.substring(1, D.digestLength + 1),
            J = B.substring(1 + D.digestLength),
            X = $h1(J, D.digestLength, G),
            V = XR.util.xorBytes(W, X, W.length),
            K = $h1(V, F - D.digestLength - 1, G),
            C = XR.util.xorBytes(J, K, J.length),
            H = C.substring(0, D.digestLength),
            z = Y !== "\x00";
        for (var $ = 0; $ < D.digestLength; ++$) z |= I.charAt($) !== H.charAt($);
        var L = 1,
            N = D.digestLength;
        for (var R = D.digestLength; R < C.length; R++) {
            var O = C.charCodeAt(R),
                P = O & 1 ^ 1,
                j = L ? 65534 : 0;
            z |= O & j, L = L & P, N += L
        }
        if (z || C.charCodeAt(N) !== 1) throw new Error("Invalid RSAES-OAEP padding.");
        return C.substring(N + 1)
    };

    function $h1(A, B, Q) {
        if (!Q) Q = XR.md.sha1.create();
        var Z = "",
            D = Math.ceil(B / Q.digestLength);
        for (var G = 0; G < D; ++G) {
            var F = String.fromCharCode(G >> 24 & 255, G >> 16 & 255, G >> 8 & 255, G & 255);
            Q.start(), Q.update(A + F), Z += Q.digest().getBytes()
        }
        return Z.substring(0, B)
    }
});