var xhB = E((uj3, _hB) => {
    var YF = j4();
    Fb();
    d01();
    Vh1();
    i01();
    j8();
    var bh1 = _hB.exports = YF.ssh = YF.ssh || {};
    bh1.privateKeyToPutty = function(A, B, Q) {
        Q = Q || "", B = B || "";
        var Z = "ssh-rsa",
            D = B === "" ? "none" : "aes256-cbc",
            G = "PuTTY-User-Key-File-2: " + Z + `\r
`;
        G += "Encryption: " + D + `\r
`, G += "Comment: " + Q + `\r
`;
        var F = YF.util.createBuffer();
        BA1(F, Z), KR(F, A.e), KR(F, A.n);
        var I = YF.util.encode64(F.bytes(), 64),
            Y = Math.floor(I.length / 66) + 1;
        G += "Public-Lines: " + Y + `\r
`, G += I;
        var W = YF.util.createBuffer();
        KR(W, A.d), KR(W, A.p), KR(W, A.q), KR(W, A.qInv);
        var J;
        if (!B) J = YF.util.encode64(W.bytes(), 64);
        else {
            var X = W.length() + 16 - 1;
            X -= X % 16;
            var V = vh1(W.bytes());
            V.truncate(V.length() - X + W.length()), W.putBuffer(V);
            var K = YF.util.createBuffer();
            K.putBuffer(vh1("\x00\x00\x00\x00", B)), K.putBuffer(vh1("\x00\x00\x00\x01", B));
            var C = YF.aes.createEncryptionCipher(K.truncate(8), "CBC");
            C.start(YF.util.createBuffer().fillWithByte(0, 16)), C.update(W.copy()), C.finish();
            var H = C.output;
            H.truncate(16), J = YF.util.encode64(H.bytes(), 64)
        }
        Y = Math.floor(J.length / 66) + 1, G += `\r
Private-Lines: ` + Y + `\r
`, G += J;
        var z = vh1("putty-private-key-file-mac-key", B),
            $ = YF.util.createBuffer();
        BA1($, Z), BA1($, D), BA1($, Q), $.putInt32(F.length()), $.putBuffer(F), $.putInt32(W.length()), $.putBuffer(W);
        var L = YF.hmac.create();
        return L.start("sha1", z), L.update($.bytes()), G += `\r
Private-MAC: ` + L.digest().toHex() + `\r
`, G
    };
    bh1.publicKeyToOpenSSH = function(A, B) {
        var Q = "ssh-rsa";
        B = B || "";
        var Z = YF.util.createBuffer();
        return BA1(Z, Q), KR(Z, A.e), KR(Z, A.n), Q + " " + YF.util.encode64(Z.bytes()) + " " + B
    };
    bh1.privateKeyToOpenSSH = function(A, B) {
        if (!B) return YF.pki.privateKeyToPem(A);
        return YF.pki.encryptRsaPrivateKey(A, B, {
            legacy: !0,
            algorithm: "aes128"
        })
    };
    bh1.getPublicKeyFingerprint = function(A, B) {
        B = B || {};
        var Q = B.md || YF.md.md5.create(),
            Z = "ssh-rsa",
            D = YF.util.createBuffer();
        BA1(D, Z), KR(D, A.e), KR(D, A.n), Q.start(), Q.update(D.getBytes());
        var G = Q.digest();
        if (B.encoding === "hex") {
            var F = G.toHex();
            if (B.delimiter) return F.match(/.{2}/g).join(B.delimiter);
            return F
        } else if (B.encoding === "binary") return G.getBytes();
        else if (B.encoding) throw new Error('Unknown encoding "' + B.encoding + '".');
        return G
    };

    function KR(A, B) {
        var Q = B.toString(16);
        if (Q[0] >= "8") Q = "00" + Q;
        var Z = YF.util.hexToBytes(Q);
        A.putInt32(Z.length), A.putBytes(Z)
    }

    function BA1(A, B) {
        A.putInt32(B.length), A.putString(B)
    }

    function vh1() {
        var A = YF.md.sha1.create(),
            B = arguments.length;
        for (var Q = 0; Q < B; ++Q) A.update(arguments[Q]);
        return A.digest()
    }
});