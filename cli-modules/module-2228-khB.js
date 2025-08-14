var khB = E((gj3, yhB) => {
    var b2 = j4();
    Fb();
    o$();
    eF1();
    Ib();
    vd();
    dR0();
    KU();
    j8();
    Oh1();
    var L0 = b2.asn1,
        SX = yhB.exports = b2.pkcs7 = b2.pkcs7 || {};
    SX.messageFromPem = function(A) {
        var B = b2.pem.decode(A)[0];
        if (B.type !== "PKCS7") {
            var Q = new Error('Could not convert PKCS#7 message from PEM; PEM header type is not "PKCS#7".');
            throw Q.headerType = B.type, Q
        }
        if (B.procType && B.procType.type === "ENCRYPTED") throw new Error("Could not convert PKCS#7 message from PEM; PEM is encrypted.");
        var Z = L0.fromDer(B.body);
        return SX.messageFromAsn1(Z)
    };
    SX.messageToPem = function(A, B) {
        var Q = {
            type: "PKCS7",
            body: L0.toDer(A.toAsn1()).getBytes()
        };
        return b2.pem.encode(Q, {
            maxline: B
        })
    };
    SX.messageFromAsn1 = function(A) {
        var B = {},
            Q = [];
        if (!L0.validate(A, SX.asn1.contentInfoValidator, B, Q)) {
            var Z = new Error("Cannot read PKCS#7 message. ASN.1 object is not an PKCS#7 ContentInfo.");
            throw Z.errors = Q, Z
        }
        var D = L0.derToOid(B.contentType),
            G;
        switch (D) {
            case b2.pki.oids.envelopedData:
                G = SX.createEnvelopedData();
                break;
            case b2.pki.oids.encryptedData:
                G = SX.createEncryptedData();
                break;
            case b2.pki.oids.signedData:
                G = SX.createSignedData();
                break;
            default:
                throw new Error("Cannot read PKCS#7 message. ContentType with OID " + D + " is not (yet) supported.")
        }
        return G.fromAsn1(B.content.value[0]), G
    };
    SX.createSignedData = function() {
        var A = null;
        return A = {
            type: b2.pki.oids.signedData,
            version: 1,
            certificates: [],
            crls: [],
            signers: [],
            digestAlgorithmIdentifiers: [],
            contentInfo: null,
            signerInfos: [],
            fromAsn1: function(Z) {
                if (EO0(A, Z, SX.asn1.signedDataValidator), A.certificates = [], A.crls = [], A.digestAlgorithmIdentifiers = [], A.contentInfo = null, A.signerInfos = [], A.rawCapture.certificates) {
                    var D = A.rawCapture.certificates.value;
                    for (var G = 0; G < D.length; ++G) A.certificates.push(b2.pki.certificateFromAsn1(D[G]))
                }
            },
            toAsn1: function() {
                if (!A.contentInfo) A.sign();
                var Z = [];
                for (var D = 0; D < A.certificates.length; ++D) Z.push(b2.pki.certificateToAsn1(A.certificates[D]));
                var G = [],
                    F = L0.create(L0.Class.CONTEXT_SPECIFIC, 0, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.INTEGER, !1, L0.integerToDer(A.version).getBytes()), L0.create(L0.Class.UNIVERSAL, L0.Type.SET, !0, A.digestAlgorithmIdentifiers), A.contentInfo])]);
                if (Z.length > 0) F.value[0].value.push(L0.create(L0.Class.CONTEXT_SPECIFIC, 0, !0, Z));
                if (G.length > 0) F.value[0].value.push(L0.create(L0.Class.CONTEXT_SPECIFIC, 1, !0, G));
                return F.value[0].value.push(L0.create(L0.Class.UNIVERSAL, L0.Type.SET, !0, A.signerInfos)), L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.OID, !1, L0.oidToDer(A.type).getBytes()), F])
            },
            addSigner: function(Z) {
                var {
                    issuer: D,
                    serialNumber: G
                } = Z;
                if (Z.certificate) {
                    var F = Z.certificate;
                    if (typeof F === "string") F = b2.pki.certificateFromPem(F);
                    D = F.issuer.attributes, G = F.serialNumber
                }
                var I = Z.key;
                if (!I) throw new Error("Could not add PKCS#7 signer; no private key specified.");
                if (typeof I === "string") I = b2.pki.privateKeyFromPem(I);
                var Y = Z.digestAlgorithm || b2.pki.oids.sha1;
                switch (Y) {
                    case b2.pki.oids.sha1:
                    case b2.pki.oids.sha256:
                    case b2.pki.oids.sha384:
                    case b2.pki.oids.sha512:
                    case b2.pki.oids.md5:
                        break;
                    default:
                        throw new Error("Could not add PKCS#7 signer; unknown message digest algorithm: " + Y)
                }
                var W = Z.authenticatedAttributes || [];
                if (W.length > 0) {
                    var J = !1,
                        X = !1;
                    for (var V = 0; V < W.length; ++V) {
                        var K = W[V];
                        if (!J && K.type === b2.pki.oids.contentType) {
                            if (J = !0, X) break;
                            continue
                        }
                        if (!X && K.type === b2.pki.oids.messageDigest) {
                            if (X = !0, J) break;
                            continue
                        }
                    }
                    if (!J || !X) throw new Error("Invalid signer.authenticatedAttributes. If signer.authenticatedAttributes is specified, then it must contain at least two attributes, PKCS #9 content-type and PKCS #9 message-digest.")
                }
                A.signers.push({
                    key: I,
                    version: 1,
                    issuer: D,
                    serialNumber: G,
                    digestAlgorithm: Y,
                    signatureAlgorithm: b2.pki.oids.rsaEncryption,
                    signature: null,
                    authenticatedAttributes: W,
                    unauthenticatedAttributes: []
                })
            },
            sign: function(Z) {
                if (Z = Z || {}, typeof A.content !== "object" || A.contentInfo === null) {
                    if (A.contentInfo = L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.OID, !1, L0.oidToDer(b2.pki.oids.data).getBytes())]), "content" in A) {
                        var D;
                        if (A.content instanceof b2.util.ByteBuffer) D = A.content.bytes();
                        else if (typeof A.content === "string") D = b2.util.encodeUtf8(A.content);
                        if (Z.detached) A.detachedContent = L0.create(L0.Class.UNIVERSAL, L0.Type.OCTETSTRING, !1, D);
                        else A.contentInfo.value.push(L0.create(L0.Class.CONTEXT_SPECIFIC, 0, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.OCTETSTRING, !1, D)]))
                    }
                }
                if (A.signers.length === 0) return;
                var G = B();
                Q(G)
            },
            verify: function() {
                throw new Error("PKCS#7 signature verification not yet implemented.")
            },
            addCertificate: function(Z) {
                if (typeof Z === "string") Z = b2.pki.certificateFromPem(Z);
                A.certificates.push(Z)
            },
            addCertificateRevokationList: function(Z) {
                throw new Error("PKCS#7 CRL support not yet implemented.")
            }
        }, A;

        function B() {
            var Z = {};
            for (var D = 0; D < A.signers.length; ++D) {
                var G = A.signers[D],
                    F = G.digestAlgorithm;
                if (!(F in Z)) Z[F] = b2.md[b2.pki.oids[F]].create();
                if (G.authenticatedAttributes.length === 0) G.md = Z[F];
                else G.md = b2.md[b2.pki.oids[F]].create()
            }
            A.digestAlgorithmIdentifiers = [];
            for (var F in Z) A.digestAlgorithmIdentifiers.push(L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.OID, !1, L0.oidToDer(F).getBytes()), L0.create(L0.Class.UNIVERSAL, L0.Type.NULL, !1, "")]));
            return Z
        }

        function Q(Z) {
            var D;
            if (A.detachedContent) D = A.detachedContent;
            else D = A.contentInfo.value[1], D = D.value[0];
            if (!D) throw new Error("Could not sign PKCS#7 message; there is no content to sign.");
            var G = L0.derToOid(A.contentInfo.value[0].value),
                F = L0.toDer(D);
            F.getByte(), L0.getBerValueLength(F), F = F.getBytes();
            for (var I in Z) Z[I].start().update(F);
            var Y = new Date;
            for (var W = 0; W < A.signers.length; ++W) {
                var J = A.signers[W];
                if (J.authenticatedAttributes.length === 0) {
                    if (G !== b2.pki.oids.data) throw new Error("Invalid signer; authenticatedAttributes must be present when the ContentInfo content type is not PKCS#7 Data.")
                } else {
                    J.authenticatedAttributesAsn1 = L0.create(L0.Class.CONTEXT_SPECIFIC, 0, !0, []);
                    var X = L0.create(L0.Class.UNIVERSAL, L0.Type.SET, !0, []);
                    for (var V = 0; V < J.authenticatedAttributes.length; ++V) {
                        var K = J.authenticatedAttributes[V];
                        if (K.type === b2.pki.oids.messageDigest) K.value = Z[J.digestAlgorithm].digest();
                        else if (K.type === b2.pki.oids.signingTime) {
                            if (!K.value) K.value = Y
                        }
                        X.value.push(zO0(K)), J.authenticatedAttributesAsn1.value.push(zO0(K))
                    }
                    F = L0.toDer(X).getBytes(), J.md.start().update(F)
                }
                J.signature = J.key.sign(J.md, "RSASSA-PKCS1-V1_5")
            }
            A.signerInfos = g$8(A.signers)
        }
    };
    SX.createEncryptedData = function() {
        var A = null;
        return A = {
            type: b2.pki.oids.encryptedData,
            version: 0,
            encryptedContent: {
                algorithm: b2.pki.oids["aes256-CBC"]
            },
            fromAsn1: function(B) {
                EO0(A, B, SX.asn1.encryptedDataValidator)
            },
            decrypt: function(B) {
                if (B !== void 0) A.encryptedContent.key = B;
                jhB(A)
            }
        }, A
    };
    SX.createEnvelopedData = function() {
        var A = null;
        return A = {
            type: b2.pki.oids.envelopedData,
            version: 0,
            recipients: [],
            encryptedContent: {
                algorithm: b2.pki.oids["aes256-CBC"]
            },
            fromAsn1: function(B) {
                var Q = EO0(A, B, SX.asn1.envelopedDataValidator);
                A.recipients = b$8(Q.recipientInfos.value)
            },
            toAsn1: function() {
                return L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.OID, !1, L0.oidToDer(A.type).getBytes()), L0.create(L0.Class.CONTEXT_SPECIFIC, 0, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.INTEGER, !1, L0.integerToDer(A.version).getBytes()), L0.create(L0.Class.UNIVERSAL, L0.Type.SET, !0, f$8(A.recipients)), L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, u$8(A.encryptedContent))])])])
            },
            findRecipient: function(B) {
                var Q = B.issuer.attributes;
                for (var Z = 0; Z < A.recipients.length; ++Z) {
                    var D = A.recipients[Z],
                        G = D.issuer;
                    if (D.serialNumber !== B.serialNumber) continue;
                    if (G.length !== Q.length) continue;
                    var F = !0;
                    for (var I = 0; I < Q.length; ++I)
                        if (G[I].type !== Q[I].type || G[I].value !== Q[I].value) {
                            F = !1;
                            break
                        } if (F) return D
                }
                return null
            },
            decrypt: function(B, Q) {
                if (A.encryptedContent.key === void 0 && B !== void 0 && Q !== void 0) switch (B.encryptedContent.algorithm) {
                    case b2.pki.oids.rsaEncryption:
                    case b2.pki.oids.desCBC:
                        var Z = Q.decrypt(B.encryptedContent.content);
                        A.encryptedContent.key = b2.util.createBuffer(Z);
                        break;
                    default:
                        throw new Error("Unsupported asymmetric cipher, OID " + B.encryptedContent.algorithm)
                }
                jhB(A)
            },
            addRecipient: function(B) {
                A.recipients.push({
                    version: 0,
                    issuer: B.issuer.attributes,
                    serialNumber: B.serialNumber,
                    encryptedContent: {
                        algorithm: b2.pki.oids.rsaEncryption,
                        key: B.publicKey
                    }
                })
            },
            encrypt: function(B, Q) {
                if (A.encryptedContent.content === void 0) {
                    Q = Q || A.encryptedContent.algorithm, B = B || A.encryptedContent.key;
                    var Z, D, G;
                    switch (Q) {
                        case b2.pki.oids["aes128-CBC"]:
                            Z = 16, D = 16, G = b2.aes.createEncryptionCipher;
                            break;
                        case b2.pki.oids["aes192-CBC"]:
                            Z = 24, D = 16, G = b2.aes.createEncryptionCipher;
                            break;
                        case b2.pki.oids["aes256-CBC"]:
                            Z = 32, D = 16, G = b2.aes.createEncryptionCipher;
                            break;
                        case b2.pki.oids["des-EDE3-CBC"]:
                            Z = 24, D = 8, G = b2.des.createEncryptionCipher;
                            break;
                        default:
                            throw new Error("Unsupported symmetric cipher, OID " + Q)
                    }
                    if (B === void 0) B = b2.util.createBuffer(b2.random.getBytes(Z));
                    else if (B.length() != Z) throw new Error("Symmetric key has wrong length; got " + B.length() + " bytes, expected " + Z + ".");
                    A.encryptedContent.algorithm = Q, A.encryptedContent.key = B, A.encryptedContent.parameter = b2.util.createBuffer(b2.random.getBytes(D));
                    var F = G(B);
                    if (F.start(A.encryptedContent.parameter.copy()), F.update(A.content), !F.finish()) throw new Error("Symmetric encryption failed.");
                    A.encryptedContent.content = F.output
                }
                for (var I = 0; I < A.recipients.length; ++I) {
                    var Y = A.recipients[I];
                    if (Y.encryptedContent.content !== void 0) continue;
                    switch (Y.encryptedContent.algorithm) {
                        case b2.pki.oids.rsaEncryption:
                            Y.encryptedContent.content = Y.encryptedContent.key.encrypt(A.encryptedContent.key.data);
                            break;
                        default:
                            throw new Error("Unsupported asymmetric cipher, OID " + Y.encryptedContent.algorithm)
                    }
                }
            }
        }, A
    };

    function x$8(A) {
        var B = {},
            Q = [];
        if (!L0.validate(A, SX.asn1.recipientInfoValidator, B, Q)) {
            var Z = new Error("Cannot read PKCS#7 RecipientInfo. ASN.1 object is not an PKCS#7 RecipientInfo.");
            throw Z.errors = Q, Z
        }
        return {
            version: B.version.charCodeAt(0),
            issuer: b2.pki.RDNAttributesAsArray(B.issuer),
            serialNumber: b2.util.createBuffer(B.serial).toHex(),
            encryptedContent: {
                algorithm: L0.derToOid(B.encAlgorithm),
                parameter: B.encParameter ? B.encParameter.value : void 0,
                content: B.encKey
            }
        }
    }

    function v$8(A) {
        return L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.INTEGER, !1, L0.integerToDer(A.version).getBytes()), L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [b2.pki.distinguishedNameToAsn1({
            attributes: A.issuer
        }), L0.create(L0.Class.UNIVERSAL, L0.Type.INTEGER, !1, b2.util.hexToBytes(A.serialNumber))]), L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.OID, !1, L0.oidToDer(A.encryptedContent.algorithm).getBytes()), L0.create(L0.Class.UNIVERSAL, L0.Type.NULL, !1, "")]), L0.create(L0.Class.UNIVERSAL, L0.Type.OCTETSTRING, !1, A.encryptedContent.content)])
    }

    function b$8(A) {
        var B = [];
        for (var Q = 0; Q < A.length; ++Q) B.push(x$8(A[Q]));
        return B
    }

    function f$8(A) {
        var B = [];
        for (var Q = 0; Q < A.length; ++Q) B.push(v$8(A[Q]));
        return B
    }

    function h$8(A) {
        var B = L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.INTEGER, !1, L0.integerToDer(A.version).getBytes()), L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [b2.pki.distinguishedNameToAsn1({
            attributes: A.issuer
        }), L0.create(L0.Class.UNIVERSAL, L0.Type.INTEGER, !1, b2.util.hexToBytes(A.serialNumber))]), L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.OID, !1, L0.oidToDer(A.digestAlgorithm).getBytes()), L0.create(L0.Class.UNIVERSAL, L0.Type.NULL, !1, "")])]);
        if (A.authenticatedAttributesAsn1) B.value.push(A.authenticatedAttributesAsn1);
        if (B.value.push(L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.OID, !1, L0.oidToDer(A.signatureAlgorithm).getBytes()), L0.create(L0.Class.UNIVERSAL, L0.Type.NULL, !1, "")])), B.value.push(L0.create(L0.Class.UNIVERSAL, L0.Type.OCTETSTRING, !1, A.signature)), A.unauthenticatedAttributes.length > 0) {
            var Q = L0.create(L0.Class.CONTEXT_SPECIFIC, 1, !0, []);
            for (var Z = 0; Z < A.unauthenticatedAttributes.length; ++Z) {
                var D = A.unauthenticatedAttributes[Z];
                Q.values.push(zO0(D))
            }
            B.value.push(Q)
        }
        return B
    }

    function g$8(A) {
        var B = [];
        for (var Q = 0; Q < A.length; ++Q) B.push(h$8(A[Q]));
        return B
    }

    function zO0(A) {
        var B;
        if (A.type === b2.pki.oids.contentType) B = L0.create(L0.Class.UNIVERSAL, L0.Type.OID, !1, L0.oidToDer(A.value).getBytes());
        else if (A.type === b2.pki.oids.messageDigest) B = L0.create(L0.Class.UNIVERSAL, L0.Type.OCTETSTRING, !1, A.value.bytes());
        else if (A.type === b2.pki.oids.signingTime) {
            var Q = new Date("1950-01-01T00:00:00Z"),
                Z = new Date("2050-01-01T00:00:00Z"),
                D = A.value;
            if (typeof D === "string") {
                var G = Date.parse(D);
                if (!isNaN(G)) D = new Date(G);
                else if (D.length === 13) D = L0.utcTimeToDate(D);
                else D = L0.generalizedTimeToDate(D)
            }
            if (D >= Q && D < Z) B = L0.create(L0.Class.UNIVERSAL, L0.Type.UTCTIME, !1, L0.dateToUtcTime(D));
            else B = L0.create(L0.Class.UNIVERSAL, L0.Type.GENERALIZEDTIME, !1, L0.dateToGeneralizedTime(D))
        }
        return L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.OID, !1, L0.oidToDer(A.type).getBytes()), L0.create(L0.Class.UNIVERSAL, L0.Type.SET, !0, [B])])
    }

    function u$8(A) {
        return [L0.create(L0.Class.UNIVERSAL, L0.Type.OID, !1, L0.oidToDer(b2.pki.oids.data).getBytes()), L0.create(L0.Class.UNIVERSAL, L0.Type.SEQUENCE, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.OID, !1, L0.oidToDer(A.algorithm).getBytes()), !A.parameter ? void 0 : L0.create(L0.Class.UNIVERSAL, L0.Type.OCTETSTRING, !1, A.parameter.getBytes())]), L0.create(L0.Class.CONTEXT_SPECIFIC, 0, !0, [L0.create(L0.Class.UNIVERSAL, L0.Type.OCTETSTRING, !1, A.content.getBytes())])]
    }

    function EO0(A, B, Q) {
        var Z = {},
            D = [];
        if (!L0.validate(B, Q, Z, D)) {
            var G = new Error("Cannot read PKCS#7 message. ASN.1 object is not a supported PKCS#7 message.");
            throw G.errors = G, G
        }
        var F = L0.derToOid(Z.contentType);
        if (F !== b2.pki.oids.data) throw new Error("Unsupported PKCS#7 message. Only wrapped ContentType Data supported.");
        if (Z.encryptedContent) {
            var I = "";
            if (b2.util.isArray(Z.encryptedContent))
                for (var Y = 0; Y < Z.encryptedContent.length; ++Y) {
                    if (Z.encryptedContent[Y].type !== L0.Type.OCTETSTRING) throw new Error("Malformed PKCS#7 message, expecting encrypted content constructed of only OCTET STRING objects.");
                    I += Z.encryptedContent[Y].value
                } else I = Z.encryptedContent;
            A.encryptedContent = {
                algorithm: L0.derToOid(Z.encAlgorithm),
                parameter: b2.util.createBuffer(Z.encParameter.value),
                content: b2.util.createBuffer(I)
            }
        }
        if (Z.content) {
            var I = "";
            if (b2.util.isArray(Z.content))
                for (var Y = 0; Y < Z.content.length; ++Y) {
                    if (Z.content[Y].type !== L0.Type.OCTETSTRING) throw new Error("Malformed PKCS#7 message, expecting content constructed of only OCTET STRING objects.");
                    I += Z.content[Y].value
                } else I = Z.content;
            A.content = b2.util.createBuffer(I)
        }
        return A.version = Z.version.charCodeAt(0), A.rawCapture = Z, Z
    }

    function jhB(A) {
        if (A.encryptedContent.key === void 0) throw new Error("Symmetric key not available.");
        if (A.content === void 0) {
            var B;
            switch (A.encryptedContent.algorithm) {
                case b2.pki.oids["aes128-CBC"]:
                case b2.pki.oids["aes192-CBC"]:
                case b2.pki.oids["aes256-CBC"]:
                    B = b2.aes.createDecryptionCipher(A.encryptedContent.key);
                    break;
                case b2.pki.oids.desCBC:
                case b2.pki.oids["des-EDE3-CBC"]:
                    B = b2.des.createDecryptionCipher(A.encryptedContent.key);
                    break;
                default:
                    throw new Error("Unsupported symmetric cipher, OID " + A.encryptedContent.algorithm)
            }
            if (B.start(A.encryptedContent.parameter), B.update(A.encryptedContent.content), !B.finish()) throw new Error("Symmetric decryption failed.");
            A.content = B.output
        }
    }
});