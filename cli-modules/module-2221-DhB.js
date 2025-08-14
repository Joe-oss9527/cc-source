var DhB = E((kj3, ZhB) => {
    var Kb = j4();
    Fb();
    AO0();
    var UU = ZhB.exports = Kb.tls;
    UU.CipherSuites.TLS_RSA_WITH_AES_128_CBC_SHA = {
        id: [0, 47],
        name: "TLS_RSA_WITH_AES_128_CBC_SHA",
        initSecurityParameters: function(A) {
            A.bulk_cipher_algorithm = UU.BulkCipherAlgorithm.aes, A.cipher_type = UU.CipherType.block, A.enc_key_length = 16, A.block_length = 16, A.fixed_iv_length = 16, A.record_iv_length = 16, A.mac_algorithm = UU.MACAlgorithm.hmac_sha1, A.mac_length = 20, A.mac_key_length = 20
        },
        initConnectionState: QhB
    };
    UU.CipherSuites.TLS_RSA_WITH_AES_256_CBC_SHA = {
        id: [0, 53],
        name: "TLS_RSA_WITH_AES_256_CBC_SHA",
        initSecurityParameters: function(A) {
            A.bulk_cipher_algorithm = UU.BulkCipherAlgorithm.aes, A.cipher_type = UU.CipherType.block, A.enc_key_length = 32, A.block_length = 16, A.fixed_iv_length = 16, A.record_iv_length = 16, A.mac_algorithm = UU.MACAlgorithm.hmac_sha1, A.mac_length = 20, A.mac_key_length = 20
        },
        initConnectionState: QhB
    };

    function QhB(A, B, Q) {
        var Z = B.entity === Kb.tls.ConnectionEnd.client;
        A.read.cipherState = {
            init: !1,
            cipher: Kb.cipher.createDecipher("AES-CBC", Z ? Q.keys.server_write_key : Q.keys.client_write_key),
            iv: Z ? Q.keys.server_write_IV : Q.keys.client_write_IV
        }, A.write.cipherState = {
            init: !1,
            cipher: Kb.cipher.createCipher("AES-CBC", Z ? Q.keys.client_write_key : Q.keys.server_write_key),
            iv: Z ? Q.keys.client_write_IV : Q.keys.server_write_IV
        }, A.read.cipherFunction = C$8, A.write.cipherFunction = X$8, A.read.macLength = A.write.macLength = Q.mac_length, A.read.macFunction = A.write.macFunction = UU.hmac_sha1
    }

    function X$8(A, B) {
        var Q = !1,
            Z = B.macFunction(B.macKey, B.sequenceNumber, A);
        A.fragment.putBytes(Z), B.updateSequenceNumber();
        var D;
        if (A.version.minor === UU.Versions.TLS_1_0.minor) D = B.cipherState.init ? null : B.cipherState.iv;
        else D = Kb.random.getBytesSync(16);
        B.cipherState.init = !0;
        var G = B.cipherState.cipher;
        if (G.start({
                iv: D
            }), A.version.minor >= UU.Versions.TLS_1_1.minor) G.output.putBytes(D);
        if (G.update(A.fragment), G.finish(V$8)) A.fragment = G.output, A.length = A.fragment.length(), Q = !0;
        return Q
    }

    function V$8(A, B, Q) {
        if (!Q) {
            var Z = A - B.length() % A;
            B.fillWithByte(Z - 1, Z)
        }
        return !0
    }

    function K$8(A, B, Q) {
        var Z = !0;
        if (Q) {
            var D = B.length(),
                G = B.last();
            for (var F = D - 1 - G; F < D - 1; ++F) Z = Z && B.at(F) == G;
            if (Z) B.truncate(G + 1)
        }
        return Z
    }

    function C$8(A, B) {
        var Q = !1,
            Z;
        if (A.version.minor === UU.Versions.TLS_1_0.minor) Z = B.cipherState.init ? null : B.cipherState.iv;
        else Z = A.fragment.getBytes(16);
        B.cipherState.init = !0;
        var D = B.cipherState.cipher;
        D.start({
            iv: Z
        }), D.update(A.fragment), Q = D.finish(K$8);
        var G = B.macLength,
            F = Kb.random.getBytesSync(G),
            I = D.output.length();
        if (I >= G) A.fragment = D.output.getBytes(I - G), F = D.output.getBytes(G);
        else A.fragment = D.output.getBytes();
        A.fragment = Kb.util.createBuffer(A.fragment), A.length = A.fragment.length();
        var Y = B.macFunction(B.macKey, B.sequenceNumber, A);
        return B.updateSequenceNumber(), Q = H$8(B.macKey, F, Y) && Q, Q
    }

    function H$8(A, B, Q) {
        var Z = Kb.hmac.create();
        return Z.start("SHA1", A), Z.update(B), B = Z.digest().getBytes(), Z.start(null, null), Z.update(Q), Q = Z.digest().getBytes(), B === Q
    }
});