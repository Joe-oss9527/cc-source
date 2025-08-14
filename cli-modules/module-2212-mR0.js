var mR0 = E((Lj3, kfB) => {
    var WB = j4();
    Fb();
    o$();
    eF1();
    GR();
    Ib();
    zh1();
    vd();
    KU();
    yR0();
    QI1();
    j8();
    if (typeof uR0 === "undefined") uR0 = WB.jsbn.BigInteger;
    var uR0, WA = WB.asn1,
        L4 = WB.pki = WB.pki || {};
    kfB.exports = L4.pbe = WB.pbe = WB.pbe || {};
    var hd = L4.oids,
        Lw8 = {
            name: "EncryptedPrivateKeyInfo",
            tagClass: WA.Class.UNIVERSAL,
            type: WA.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "EncryptedPrivateKeyInfo.encryptionAlgorithm",
                tagClass: WA.Class.UNIVERSAL,
                type: WA.Type.SEQUENCE,
                constructed: !0,
                value: [{
                    name: "AlgorithmIdentifier.algorithm",
                    tagClass: WA.Class.UNIVERSAL,
                    type: WA.Type.OID,
                    constructed: !1,
                    capture: "encryptionOid"
                }, {
                    name: "AlgorithmIdentifier.parameters",
                    tagClass: WA.Class.UNIVERSAL,
                    type: WA.Type.SEQUENCE,
                    constructed: !0,
                    captureAsn1: "encryptionParams"
                }]
            }, {
                name: "EncryptedPrivateKeyInfo.encryptedData",
                tagClass: WA.Class.UNIVERSAL,
                type: WA.Type.OCTETSTRING,
                constructed: !1,
                capture: "encryptedData"
            }]
        },
        Mw8 = {
            name: "PBES2Algorithms",
            tagClass: WA.Class.UNIVERSAL,
            type: WA.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "PBES2Algorithms.keyDerivationFunc",
                tagClass: WA.Class.UNIVERSAL,
                type: WA.Type.SEQUENCE,
                constructed: !0,
                value: [{
                    name: "PBES2Algorithms.keyDerivationFunc.oid",
                    tagClass: WA.Class.UNIVERSAL,
                    type: WA.Type.OID,
                    constructed: !1,
                    capture: "kdfOid"
                }, {
                    name: "PBES2Algorithms.params",
                    tagClass: WA.Class.UNIVERSAL,
                    type: WA.Type.SEQUENCE,
                    constructed: !0,
                    value: [{
                        name: "PBES2Algorithms.params.salt",
                        tagClass: WA.Class.UNIVERSAL,
                        type: WA.Type.OCTETSTRING,
                        constructed: !1,
                        capture: "kdfSalt"
                    }, {
                        name: "PBES2Algorithms.params.iterationCount",
                        tagClass: WA.Class.UNIVERSAL,
                        type: WA.Type.INTEGER,
                        constructed: !1,
                        capture: "kdfIterationCount"
                    }, {
                        name: "PBES2Algorithms.params.keyLength",
                        tagClass: WA.Class.UNIVERSAL,
                        type: WA.Type.INTEGER,
                        constructed: !1,
                        optional: !0,
                        capture: "keyLength"
                    }, {
                        name: "PBES2Algorithms.params.prf",
                        tagClass: WA.Class.UNIVERSAL,
                        type: WA.Type.SEQUENCE,
                        constructed: !0,
                        optional: !0,
                        value: [{
                            name: "PBES2Algorithms.params.prf.algorithm",
                            tagClass: WA.Class.UNIVERSAL,
                            type: WA.Type.OID,
                            constructed: !1,
                            capture: "prfOid"
                        }]
                    }]
                }]
            }, {
                name: "PBES2Algorithms.encryptionScheme",
                tagClass: WA.Class.UNIVERSAL,
                type: WA.Type.SEQUENCE,
                constructed: !0,
                value: [{
                    name: "PBES2Algorithms.encryptionScheme.oid",
                    tagClass: WA.Class.UNIVERSAL,
                    type: WA.Type.OID,
                    constructed: !1,
                    capture: "encOid"
                }, {
                    name: "PBES2Algorithms.encryptionScheme.iv",
                    tagClass: WA.Class.UNIVERSAL,
                    type: WA.Type.OCTETSTRING,
                    constructed: !1,
                    capture: "encIv"
                }]
            }]
        },
        Rw8 = {
            name: "pkcs-12PbeParams",
            tagClass: WA.Class.UNIVERSAL,
            type: WA.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "pkcs-12PbeParams.salt",
                tagClass: WA.Class.UNIVERSAL,
                type: WA.Type.OCTETSTRING,
                constructed: !1,
                capture: "salt"
            }, {
                name: "pkcs-12PbeParams.iterations",
                tagClass: WA.Class.UNIVERSAL,
                type: WA.Type.INTEGER,
                constructed: !1,
                capture: "iterations"
            }]
        };
    L4.encryptPrivateKeyInfo = function(A, B, Q) {
        Q = Q || {}, Q.saltSize = Q.saltSize || 8, Q.count = Q.count || 2048, Q.algorithm = Q.algorithm || "aes128", Q.prfAlgorithm = Q.prfAlgorithm || "sha1";
        var Z = WB.random.getBytesSync(Q.saltSize),
            D = Q.count,
            G = WA.integerToDer(D),
            F, I, Y;
        if (Q.algorithm.indexOf("aes") === 0 || Q.algorithm === "des") {
            var W, J, X;
            switch (Q.algorithm) {
                case "aes128":
                    F = 16, W = 16, J = hd["aes128-CBC"], X = WB.aes.createEncryptionCipher;
                    break;
                case "aes192":
                    F = 24, W = 16, J = hd["aes192-CBC"], X = WB.aes.createEncryptionCipher;
                    break;
                case "aes256":
                    F = 32, W = 16, J = hd["aes256-CBC"], X = WB.aes.createEncryptionCipher;
                    break;
                case "des":
                    F = 8, W = 8, J = hd.desCBC, X = WB.des.createEncryptionCipher;
                    break;
                default:
                    var V = new Error("Cannot encrypt private key. Unknown encryption algorithm.");
                    throw V.algorithm = Q.algorithm, V
            }
            var K = "hmacWith" + Q.prfAlgorithm.toUpperCase(),
                C = yfB(K),
                H = WB.pkcs5.pbkdf2(B, Z, D, F, C),
                z = WB.random.getBytesSync(W),
                $ = X(H);
            $.start(z), $.update(WA.toDer(A)), $.finish(), Y = $.output.getBytes();
            var L = Ow8(Z, G, F, K);
            I = WA.create(WA.Class.UNIVERSAL, WA.Type.SEQUENCE, !0, [WA.create(WA.Class.UNIVERSAL, WA.Type.OID, !1, WA.oidToDer(hd.pkcs5PBES2).getBytes()), WA.create(WA.Class.UNIVERSAL, WA.Type.SEQUENCE, !0, [WA.create(WA.Class.UNIVERSAL, WA.Type.SEQUENCE, !0, [WA.create(WA.Class.UNIVERSAL, WA.Type.OID, !1, WA.oidToDer(hd.pkcs5PBKDF2).getBytes()), L]), WA.create(WA.Class.UNIVERSAL, WA.Type.SEQUENCE, !0, [WA.create(WA.Class.UNIVERSAL, WA.Type.OID, !1, WA.oidToDer(J).getBytes()), WA.create(WA.Class.UNIVERSAL, WA.Type.OCTETSTRING, !1, z)])])])
        } else if (Q.algorithm === "3des") {
            F = 24;
            var N = new WB.util.ByteBuffer(Z),
                H = L4.pbe.generatePkcs12Key(B, N, 1, D, F),
                z = L4.pbe.generatePkcs12Key(B, N, 2, D, F),
                $ = WB.des.createEncryptionCipher(H);
            $.start(z), $.update(WA.toDer(A)), $.finish(), Y = $.output.getBytes(), I = WA.create(WA.Class.UNIVERSAL, WA.Type.SEQUENCE, !0, [WA.create(WA.Class.UNIVERSAL, WA.Type.OID, !1, WA.oidToDer(hd["pbeWithSHAAnd3-KeyTripleDES-CBC"]).getBytes()), WA.create(WA.Class.UNIVERSAL, WA.Type.SEQUENCE, !0, [WA.create(WA.Class.UNIVERSAL, WA.Type.OCTETSTRING, !1, Z), WA.create(WA.Class.UNIVERSAL, WA.Type.INTEGER, !1, G.getBytes())])])
        } else {
            var V = new Error("Cannot encrypt private key. Unknown encryption algorithm.");
            throw V.algorithm = Q.algorithm, V
        }
        var R = WA.create(WA.Class.UNIVERSAL, WA.Type.SEQUENCE, !0, [I, WA.create(WA.Class.UNIVERSAL, WA.Type.OCTETSTRING, !1, Y)]);
        return R
    };
    L4.decryptPrivateKeyInfo = function(A, B) {
        var Q = null,
            Z = {},
            D = [];
        if (!WA.validate(A, Lw8, Z, D)) {
            var G = new Error("Cannot read encrypted private key. ASN.1 object is not a supported EncryptedPrivateKeyInfo.");
            throw G.errors = D, G
        }
        var F = WA.derToOid(Z.encryptionOid),
            I = L4.pbe.getCipher(F, Z.encryptionParams, B),
            Y = WB.util.createBuffer(Z.encryptedData);
        if (I.update(Y), I.finish()) Q = WA.fromDer(I.output);
        return Q
    };
    L4.encryptedPrivateKeyToPem = function(A, B) {
        var Q = {
            type: "ENCRYPTED PRIVATE KEY",
            body: WA.toDer(A).getBytes()
        };
        return WB.pem.encode(Q, {
            maxline: B
        })
    };
    L4.encryptedPrivateKeyFromPem = function(A) {
        var B = WB.pem.decode(A)[0];
        if (B.type !== "ENCRYPTED PRIVATE KEY") {
            var Q = new Error('Could not convert encrypted private key from PEM; PEM header type is "ENCRYPTED PRIVATE KEY".');
            throw Q.headerType = B.type, Q
        }
        if (B.procType && B.procType.type === "ENCRYPTED") throw new Error("Could not convert encrypted private key from PEM; PEM is encrypted.");
        return WA.fromDer(B.body)
    };
    L4.encryptRsaPrivateKey = function(A, B, Q) {
        if (Q = Q || {}, !Q.legacy) {
            var Z = L4.wrapRsaPrivateKey(L4.privateKeyToAsn1(A));
            return Z = L4.encryptPrivateKeyInfo(Z, B, Q), L4.encryptedPrivateKeyToPem(Z)
        }
        var D, G, F, I;
        switch (Q.algorithm) {
            case "aes128":
                D = "AES-128-CBC", F = 16, G = WB.random.getBytesSync(16), I = WB.aes.createEncryptionCipher;
                break;
            case "aes192":
                D = "AES-192-CBC", F = 24, G = WB.random.getBytesSync(16), I = WB.aes.createEncryptionCipher;
                break;
            case "aes256":
                D = "AES-256-CBC", F = 32, G = WB.random.getBytesSync(16), I = WB.aes.createEncryptionCipher;
                break;
            case "3des":
                D = "DES-EDE3-CBC", F = 24, G = WB.random.getBytesSync(8), I = WB.des.createEncryptionCipher;
                break;
            case "des":
                D = "DES-CBC", F = 8, G = WB.random.getBytesSync(8), I = WB.des.createEncryptionCipher;
                break;
            default:
                var Y = new Error('Could not encrypt RSA private key; unsupported encryption algorithm "' + Q.algorithm + '".');
                throw Y.algorithm = Q.algorithm, Y
        }
        var W = WB.pbe.opensslDeriveBytes(B, G.substr(0, 8), F),
            J = I(W);
        J.start(G), J.update(WA.toDer(L4.privateKeyToAsn1(A))), J.finish();
        var X = {
            type: "RSA PRIVATE KEY",
            procType: {
                version: "4",
                type: "ENCRYPTED"
            },
            dekInfo: {
                algorithm: D,
                parameters: WB.util.bytesToHex(G).toUpperCase()
            },
            body: J.output.getBytes()
        };
        return WB.pem.encode(X)
    };
    L4.decryptRsaPrivateKey = function(A, B) {
        var Q = null,
            Z = WB.pem.decode(A)[0];
        if (Z.type !== "ENCRYPTED PRIVATE KEY" && Z.type !== "PRIVATE KEY" && Z.type !== "RSA PRIVATE KEY") {
            var D = new Error('Could not convert private key from PEM; PEM header type is not "ENCRYPTED PRIVATE KEY", "PRIVATE KEY", or "RSA PRIVATE KEY".');
            throw D.headerType = D, D
        }
        if (Z.procType && Z.procType.type === "ENCRYPTED") {
            var G, F;
            switch (Z.dekInfo.algorithm) {
                case "DES-CBC":
                    G = 8, F = WB.des.createDecryptionCipher;
                    break;
                case "DES-EDE3-CBC":
                    G = 24, F = WB.des.createDecryptionCipher;
                    break;
                case "AES-128-CBC":
                    G = 16, F = WB.aes.createDecryptionCipher;
                    break;
                case "AES-192-CBC":
                    G = 24, F = WB.aes.createDecryptionCipher;
                    break;
                case "AES-256-CBC":
                    G = 32, F = WB.aes.createDecryptionCipher;
                    break;
                case "RC2-40-CBC":
                    G = 5, F = function(X) {
                        return WB.rc2.createDecryptionCipher(X, 40)
                    };
                    break;
                case "RC2-64-CBC":
                    G = 8, F = function(X) {
                        return WB.rc2.createDecryptionCipher(X, 64)
                    };
                    break;
                case "RC2-128-CBC":
                    G = 16, F = function(X) {
                        return WB.rc2.createDecryptionCipher(X, 128)
                    };
                    break;
                default:
                    var D = new Error('Could not decrypt private key; unsupported encryption algorithm "' + Z.dekInfo.algorithm + '".');
                    throw D.algorithm = Z.dekInfo.algorithm, D
            }
            var I = WB.util.hexToBytes(Z.dekInfo.parameters),
                Y = WB.pbe.opensslDeriveBytes(B, I.substr(0, 8), G),
                W = F(Y);
            if (W.start(I), W.update(WB.util.createBuffer(Z.body)), W.finish()) Q = W.output.getBytes();
            else return Q
        } else Q = Z.body;
        if (Z.type === "ENCRYPTED PRIVATE KEY") Q = L4.decryptPrivateKeyInfo(WA.fromDer(Q), B);
        else Q = WA.fromDer(Q);
        if (Q !== null) Q = L4.privateKeyFromAsn1(Q);
        return Q
    };
    L4.pbe.generatePkcs12Key = function(A, B, Q, Z, D, G) {
        var F, I;
        if (typeof G === "undefined" || G === null) {
            if (!("sha1" in WB.md)) throw new Error('"sha1" hash algorithm unavailable.');
            G = WB.md.sha1.create()
        }
        var {
            digestLength: Y,
            blockLength: W
        } = G, J = new WB.util.ByteBuffer, X = new WB.util.ByteBuffer;
        if (A !== null && A !== void 0) {
            for (I = 0; I < A.length; I++) X.putInt16(A.charCodeAt(I));
            X.putInt16(0)
        }
        var V = X.length(),
            K = B.length(),
            C = new WB.util.ByteBuffer;
        C.fillWithByte(Q, W);
        var H = W * Math.ceil(K / W),
            z = new WB.util.ByteBuffer;
        for (I = 0; I < H; I++) z.putByte(B.at(I % K));
        var $ = W * Math.ceil(V / W),
            L = new WB.util.ByteBuffer;
        for (I = 0; I < $; I++) L.putByte(X.at(I % V));
        var N = z;
        N.putBuffer(L);
        var R = Math.ceil(D / Y);
        for (var O = 1; O <= R; O++) {
            var P = new WB.util.ByteBuffer;
            P.putBytes(C.bytes()), P.putBytes(N.bytes());
            for (var j = 0; j < Z; j++) G.start(), G.update(P.getBytes()), P = G.digest();
            var b = new WB.util.ByteBuffer;
            for (I = 0; I < W; I++) b.putByte(P.at(I % Y));
            var y = Math.ceil(K / W) + Math.ceil(V / W),
                c = new WB.util.ByteBuffer;
            for (F = 0; F < y; F++) {
                var h = new WB.util.ByteBuffer(N.getBytes(W)),
                    a = 511;
                for (I = b.length() - 1; I >= 0; I--) a = a >> 8, a += b.at(I) + h.at(I), h.setAt(I, a & 255);
                c.putBuffer(h)
            }
            N = c, J.putBuffer(P)
        }
        return J.truncate(J.length() - D), J
    };
    L4.pbe.getCipher = function(A, B, Q) {
        switch (A) {
            case L4.oids.pkcs5PBES2:
                return L4.pbe.getCipherForPBES2(A, B, Q);
            case L4.oids["pbeWithSHAAnd3-KeyTripleDES-CBC"]:
            case L4.oids["pbewithSHAAnd40BitRC2-CBC"]:
                return L4.pbe.getCipherForPKCS12PBE(A, B, Q);
            default:
                var Z = new Error("Cannot read encrypted PBE data block. Unsupported OID.");
                throw Z.oid = A, Z.supportedOids = ["pkcs5PBES2", "pbeWithSHAAnd3-KeyTripleDES-CBC", "pbewithSHAAnd40BitRC2-CBC"], Z
        }
    };
    L4.pbe.getCipherForPBES2 = function(A, B, Q) {
        var Z = {},
            D = [];
        if (!WA.validate(B, Mw8, Z, D)) {
            var G = new Error("Cannot read password-based-encryption algorithm parameters. ASN.1 object is not a supported EncryptedPrivateKeyInfo.");
            throw G.errors = D, G
        }
        if (A = WA.derToOid(Z.kdfOid), A !== L4.oids.pkcs5PBKDF2) {
            var G = new Error("Cannot read encrypted private key. Unsupported key derivation function OID.");
            throw G.oid = A, G.supportedOids = ["pkcs5PBKDF2"], G
        }
        if (A = WA.derToOid(Z.encOid), A !== L4.oids["aes128-CBC"] && A !== L4.oids["aes192-CBC"] && A !== L4.oids["aes256-CBC"] && A !== L4.oids["des-EDE3-CBC"] && A !== L4.oids.desCBC) {
            var G = new Error("Cannot read encrypted private key. Unsupported encryption scheme OID.");
            throw G.oid = A, G.supportedOids = ["aes128-CBC", "aes192-CBC", "aes256-CBC", "des-EDE3-CBC", "desCBC"], G
        }
        var F = Z.kdfSalt,
            I = WB.util.createBuffer(Z.kdfIterationCount);
        I = I.getInt(I.length() << 3);
        var Y, W;
        switch (L4.oids[A]) {
            case "aes128-CBC":
                Y = 16, W = WB.aes.createDecryptionCipher;
                break;
            case "aes192-CBC":
                Y = 24, W = WB.aes.createDecryptionCipher;
                break;
            case "aes256-CBC":
                Y = 32, W = WB.aes.createDecryptionCipher;
                break;
            case "des-EDE3-CBC":
                Y = 24, W = WB.des.createDecryptionCipher;
                break;
            case "desCBC":
                Y = 8, W = WB.des.createDecryptionCipher;
                break
        }
        var J = jfB(Z.prfOid),
            X = WB.pkcs5.pbkdf2(Q, F, I, Y, J),
            V = Z.encIv,
            K = W(X);
        return K.start(V), K
    };
    L4.pbe.getCipherForPKCS12PBE = function(A, B, Q) {
        var Z = {},
            D = [];
        if (!WA.validate(B, Rw8, Z, D)) {
            var G = new Error("Cannot read password-based-encryption algorithm parameters. ASN.1 object is not a supported EncryptedPrivateKeyInfo.");
            throw G.errors = D, G
        }
        var F = WB.util.createBuffer(Z.salt),
            I = WB.util.createBuffer(Z.iterations);
        I = I.getInt(I.length() << 3);
        var Y, W, J;
        switch (A) {
            case L4.oids["pbeWithSHAAnd3-KeyTripleDES-CBC"]:
                Y = 24, W = 8, J = WB.des.startDecrypting;
                break;
            case L4.oids["pbewithSHAAnd40BitRC2-CBC"]:
                Y = 5, W = 8, J = function(H, z) {
                    var $ = WB.rc2.createDecryptionCipher(H, 40);
                    return $.start(z, null), $
                };
                break;
            default:
                var G = new Error("Cannot read PKCS #12 PBE data block. Unsupported OID.");
                throw G.oid = A, G
        }
        var X = jfB(Z.prfOid),
            V = L4.pbe.generatePkcs12Key(Q, F, 1, I, Y, X);
        X.start();
        var K = L4.pbe.generatePkcs12Key(Q, F, 2, I, W, X);
        return J(V, K)
    };
    L4.pbe.opensslDeriveBytes = function(A, B, Q, Z) {
        if (typeof Z === "undefined" || Z === null) {
            if (!("md5" in WB.md)) throw new Error('"md5" hash algorithm unavailable.');
            Z = WB.md.md5.create()
        }
        if (B === null) B = "";
        var D = [SfB(Z, A + B)];
        for (var G = 16, F = 1; G < Q; ++F, G += 16) D.push(SfB(Z, D[F - 1] + A + B));
        return D.join("").substr(0, Q)
    };

    function SfB(A, B) {
        return A.start().update(B).digest().getBytes()
    }

    function jfB(A) {
        var B;
        if (!A) B = "hmacWithSHA1";
        else if (B = L4.oids[WA.derToOid(A)], !B) {
            var Q = new Error("Unsupported PRF OID.");
            throw Q.oid = A, Q.supported = ["hmacWithSHA1", "hmacWithSHA224", "hmacWithSHA256", "hmacWithSHA384", "hmacWithSHA512"], Q
        }
        return yfB(B)
    }

    function yfB(A) {
        var B = WB.md;
        switch (A) {
            case "hmacWithSHA224":
                B = WB.md.sha512;
            case "hmacWithSHA1":
            case "hmacWithSHA256":
            case "hmacWithSHA384":
            case "hmacWithSHA512":
                A = A.substr(8).toLowerCase();
                break;
            default:
                var Q = new Error("Unsupported PRF algorithm.");
                throw Q.algorithm = A, Q.supported = ["hmacWithSHA1", "hmacWithSHA224", "hmacWithSHA256", "hmacWithSHA384", "hmacWithSHA512"], Q
        }
        if (!B || !(A in B)) throw new Error("Unknown hash algorithm: " + A);
        return B[A].create()
    }

    function Ow8(A, B, Q, Z) {
        var D = WA.create(WA.Class.UNIVERSAL, WA.Type.SEQUENCE, !0, [WA.create(WA.Class.UNIVERSAL, WA.Type.OCTETSTRING, !1, A), WA.create(WA.Class.UNIVERSAL, WA.Type.INTEGER, !1, B.getBytes())]);
        if (Z !== "hmacWithSHA1") D.value.push(WA.create(WA.Class.UNIVERSAL, WA.Type.INTEGER, !1, WB.util.hexToBytes(Q.toString(16))), WA.create(WA.Class.UNIVERSAL, WA.Type.SEQUENCE, !0, [WA.create(WA.Class.UNIVERSAL, WA.Type.OID, !1, WA.oidToDer(L4.oids[Z]).getBytes()), WA.create(WA.Class.UNIVERSAL, WA.Type.NULL, !1, "")]));
        return D
    }
});