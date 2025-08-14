var RhB = E((bj3, MhB) => {
    var YH = j4();
    j8();
    KU();
    BI1();
    MhB.exports = YH.kem = YH.kem || {};
    var NhB = YH.jsbn.BigInteger;
    YH.kem.rsa = {};
    YH.kem.rsa.create = function(A, B) {
        B = B || {};
        var Q = B.prng || YH.random,
            Z = {};
        return Z.encrypt = function(D, G) {
            var F = Math.ceil(D.n.bitLength() / 8),
                I;
            do I = new NhB(YH.util.bytesToHex(Q.getBytesSync(F)), 16).mod(D.n); while (I.compareTo(NhB.ONE) <= 0);
            I = YH.util.hexToBytes(I.toString(16));
            var Y = F - I.length;
            if (Y > 0) I = YH.util.fillString(String.fromCharCode(0), Y) + I;
            var W = D.encrypt(I, "NONE"),
                J = A.generate(I, G);
            return {
                encapsulation: W,
                key: J
            }
        }, Z.decrypt = function(D, G, F) {
            var I = D.decrypt(G, "NONE");
            return A.generate(I, F)
        }, Z
    };
    YH.kem.kdf1 = function(A, B) {
        LhB(this, A, 0, B || A.digestLength)
    };
    YH.kem.kdf2 = function(A, B) {
        LhB(this, A, 1, B || A.digestLength)
    };

    function LhB(A, B, Q, Z) {
        A.generate = function(D, G) {
            var F = new YH.util.ByteBuffer,
                I = Math.ceil(G / Z) + Q,
                Y = new YH.util.ByteBuffer;
            for (var W = Q; W < I; ++W) {
                Y.putInt32(W), B.start(), B.update(D + Y.getBytes());
                var J = B.digest();
                F.putBytes(J.getBytes(Z))
            }
            return F.truncate(F.length() - G), F.getBytes()
        }
    }
});