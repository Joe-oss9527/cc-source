var iR0 = E((Sj3, ifB) => {
    var V7 = j4();
    o$();
    d01();
    Ib();
    dR0();
    mR0();
    KU();
    QI1();
    i01();
    j8();
    Oh1();
    var {
        asn1: z0,
        pki: N6
    } = V7, DI1 = ifB.exports = V7.pkcs12 = V7.pkcs12 || {}, pfB = {
        name: "ContentInfo",
        tagClass: z0.Class.UNIVERSAL,
        type: z0.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "ContentInfo.contentType",
            tagClass: z0.Class.UNIVERSAL,
            type: z0.Type.OID,
            constructed: !1,
            capture: "contentType"
        }, {
            name: "ContentInfo.content",
            tagClass: z0.Class.CONTEXT_SPECIFIC,
            constructed: !0,
            captureAsn1: "content"
        }]
    }, fw8 = {
        name: "PFX",
        tagClass: z0.Class.UNIVERSAL,
        type: z0.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "PFX.version",
            tagClass: z0.Class.UNIVERSAL,
            type: z0.Type.INTEGER,
            constructed: !1,
            capture: "version"
        }, pfB, {
            name: "PFX.macData",
            tagClass: z0.Class.UNIVERSAL,
            type: z0.Type.SEQUENCE,
            constructed: !0,
            optional: !0,
            captureAsn1: "mac",
            value: [{
                name: "PFX.macData.mac",
                tagClass: z0.Class.UNIVERSAL,
                type: z0.Type.SEQUENCE,
                constructed: !0,
                value: [{
                    name: "PFX.macData.mac.digestAlgorithm",
                    tagClass: z0.Class.UNIVERSAL,
                    type: z0.Type.SEQUENCE,
                    constructed: !0,
                    value: [{
                        name: "PFX.macData.mac.digestAlgorithm.algorithm",
                        tagClass: z0.Class.UNIVERSAL,
                        type: z0.Type.OID,
                        constructed: !1,
                        capture: "macAlgorithm"
                    }, {
                        name: "PFX.macData.mac.digestAlgorithm.parameters",
                        tagClass: z0.Class.UNIVERSAL,
                        captureAsn1: "macAlgorithmParameters"
                    }]
                }, {
                    name: "PFX.macData.mac.digest",
                    tagClass: z0.Class.UNIVERSAL,
                    type: z0.Type.OCTETSTRING,
                    constructed: !1,
                    capture: "macDigest"
                }]
            }, {
                name: "PFX.macData.macSalt",
                tagClass: z0.Class.UNIVERSAL,
                type: z0.Type.OCTETSTRING,
                constructed: !1,
                capture: "macSalt"
            }, {
                name: "PFX.macData.iterations",
                tagClass: z0.Class.UNIVERSAL,
                type: z0.Type.INTEGER,
                constructed: !1,
                optional: !0,
                capture: "macIterations"
            }]
        }]
    }, hw8 = {
        name: "SafeBag",
        tagClass: z0.Class.UNIVERSAL,
        type: z0.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "SafeBag.bagId",
            tagClass: z0.Class.UNIVERSAL,
            type: z0.Type.OID,
            constructed: !1,
            capture: "bagId"
        }, {
            name: "SafeBag.bagValue",
            tagClass: z0.Class.CONTEXT_SPECIFIC,
            constructed: !0,
            captureAsn1: "bagValue"
        }, {
            name: "SafeBag.bagAttributes",
            tagClass: z0.Class.UNIVERSAL,
            type: z0.Type.SET,
            constructed: !0,
            optional: !0,
            capture: "bagAttributes"
        }]
    }, gw8 = {
        name: "Attribute",
        tagClass: z0.Class.UNIVERSAL,
        type: z0.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "Attribute.attrId",
            tagClass: z0.Class.UNIVERSAL,
            type: z0.Type.OID,
            constructed: !1,
            capture: "oid"
        }, {
            name: "Attribute.attrValues",
            tagClass: z0.Class.UNIVERSAL,
            type: z0.Type.SET,
            constructed: !0,
            capture: "values"
        }]
    }, uw8 = {
        name: "CertBag",
        tagClass: z0.Class.UNIVERSAL,
        type: z0.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "CertBag.certId",
            tagClass: z0.Class.UNIVERSAL,
            type: z0.Type.OID,
            constructed: !1,
            capture: "certId"
        }, {
            name: "CertBag.certValue",
            tagClass: z0.Class.CONTEXT_SPECIFIC,
            constructed: !0,
            value: [{
                name: "CertBag.certValue[0]",
                tagClass: z0.Class.UNIVERSAL,
                type: z0.Class.OCTETSTRING,
                constructed: !1,
                capture: "cert"
            }]
        }]
    };

    function ZI1(A, B, Q, Z) {
        var D = [];
        for (var G = 0; G < A.length; G++)
            for (var F = 0; F < A[G].safeBags.length; F++) {
                var I = A[G].safeBags[F];
                if (Z !== void 0 && I.type !== Z) continue;
                if (B === null) {
                    D.push(I);
                    continue
                }
                if (I.attributes[B] !== void 0 && I.attributes[B].indexOf(Q) >= 0) D.push(I)
            }
        return D
    }
    DI1.pkcs12FromAsn1 = function(A, B, Q) {
        if (typeof B === "string") Q = B, B = !0;
        else if (B === void 0) B = !0;
        var Z = {},
            D = [];
        if (!z0.validate(A, fw8, Z, D)) {
            var G = new Error("Cannot read PKCS#12 PFX. ASN.1 object is not an PKCS#12 PFX.");
            throw G.errors = G, G
        }
        var F = {
            version: Z.version.charCodeAt(0),
            safeContents: [],
            getBags: function(z) {
                var $ = {},
                    L;
                if ("localKeyId" in z) L = z.localKeyId;
                else if ("localKeyIdHex" in z) L = V7.util.hexToBytes(z.localKeyIdHex);
                if (L === void 0 && !("friendlyName" in z) && "bagType" in z) $[z.bagType] = ZI1(F.safeContents, null, null, z.bagType);
                if (L !== void 0) $.localKeyId = ZI1(F.safeContents, "localKeyId", L, z.bagType);
                if ("friendlyName" in z) $.friendlyName = ZI1(F.safeContents, "friendlyName", z.friendlyName, z.bagType);
                return $
            },
            getBagsByFriendlyName: function(z, $) {
                return ZI1(F.safeContents, "friendlyName", z, $)
            },
            getBagsByLocalKeyId: function(z, $) {
                return ZI1(F.safeContents, "localKeyId", z, $)
            }
        };
        if (Z.version.charCodeAt(0) !== 3) {
            var G = new Error("PKCS#12 PFX of version other than 3 not supported.");
            throw G.version = Z.version.charCodeAt(0), G
        }
        if (z0.derToOid(Z.contentType) !== N6.oids.data) {
            var G = new Error("Only PKCS#12 PFX in password integrity mode supported.");
            throw G.oid = z0.derToOid(Z.contentType), G
        }
        var I = Z.content.value[0];
        if (I.tagClass !== z0.Class.UNIVERSAL || I.type !== z0.Type.OCTETSTRING) throw new Error("PKCS#12 authSafe content data is not an OCTET STRING.");
        if (I = pR0(I), Z.mac) {
            var Y = null,
                W = 0,
                J = z0.derToOid(Z.macAlgorithm);
            switch (J) {
                case N6.oids.sha1:
                    Y = V7.md.sha1.create(), W = 20;
                    break;
                case N6.oids.sha256:
                    Y = V7.md.sha256.create(), W = 32;
                    break;
                case N6.oids.sha384:
                    Y = V7.md.sha384.create(), W = 48;
                    break;
                case N6.oids.sha512:
                    Y = V7.md.sha512.create(), W = 64;
                    break;
                case N6.oids.md5:
                    Y = V7.md.md5.create(), W = 16;
                    break
            }
            if (Y === null) throw new Error("PKCS#12 uses unsupported MAC algorithm: " + J);
            var X = new V7.util.ByteBuffer(Z.macSalt),
                V = "macIterations" in Z ? parseInt(V7.util.bytesToHex(Z.macIterations), 16) : 1,
                K = DI1.generateKey(Q, X, 3, V, W, Y),
                C = V7.hmac.create();
            C.start(Y, K), C.update(I.value);
            var H = C.getMac();
            if (H.getBytes() !== Z.macDigest) throw new Error("PKCS#12 MAC could not be verified. Invalid password?")
        }
        return mw8(F, I.value, B, Q), F
    };

    function pR0(A) {
        if (A.composed || A.constructed) {
            var B = V7.util.createBuffer();
            for (var Q = 0; Q < A.value.length; ++Q) B.putBytes(A.value[Q].value);
            A.composed = A.constructed = !1, A.value = B.getBytes()
        }
        return A
    }

    function mw8(A, B, Q, Z) {
        if (B = z0.fromDer(B, Q), B.tagClass !== z0.Class.UNIVERSAL || B.type !== z0.Type.SEQUENCE || B.constructed !== !0) throw new Error("PKCS#12 AuthenticatedSafe expected to be a SEQUENCE OF ContentInfo");
        for (var D = 0; D < B.value.length; D++) {
            var G = B.value[D],
                F = {},
                I = [];
            if (!z0.validate(G, pfB, F, I)) {
                var Y = new Error("Cannot read ContentInfo.");
                throw Y.errors = I, Y
            }
            var W = {
                    encrypted: !1
                },
                J = null,
                X = F.content.value[0];
            switch (z0.derToOid(F.contentType)) {
                case N6.oids.data:
                    if (X.tagClass !== z0.Class.UNIVERSAL || X.type !== z0.Type.OCTETSTRING) throw new Error("PKCS#12 SafeContents Data is not an OCTET STRING.");
                    J = pR0(X).value;
                    break;
                case N6.oids.encryptedData:
                    J = dw8(X, Z), W.encrypted = !0;
                    break;
                default:
                    var Y = new Error("Unsupported PKCS#12 contentType.");
                    throw Y.contentType = z0.derToOid(F.contentType), Y
            }
            W.safeBags = cw8(J, Q, Z), A.safeContents.push(W)
        }
    }

    function dw8(A, B) {
        var Q = {},
            Z = [];
        if (!z0.validate(A, V7.pkcs7.asn1.encryptedDataValidator, Q, Z)) {
            var D = new Error("Cannot read EncryptedContentInfo.");
            throw D.errors = Z, D
        }
        var G = z0.derToOid(Q.contentType);
        if (G !== N6.oids.data) {
            var D = new Error("PKCS#12 EncryptedContentInfo ContentType is not Data.");
            throw D.oid = G, D
        }
        G = z0.derToOid(Q.encAlgorithm);
        var F = N6.pbe.getCipher(G, Q.encParameter, B),
            I = pR0(Q.encryptedContentAsn1),
            Y = V7.util.createBuffer(I.value);
        if (F.update(Y), !F.finish()) throw new Error("Failed to decrypt PKCS#12 SafeContents.");
        return F.output.getBytes()
    }

    function cw8(A, B, Q) {
        if (!B && A.length === 0) return [];
        if (A = z0.fromDer(A, B), A.tagClass !== z0.Class.UNIVERSAL || A.type !== z0.Type.SEQUENCE || A.constructed !== !0) throw new Error("PKCS#12 SafeContents expected to be a SEQUENCE OF SafeBag.");
        var Z = [];
        for (var D = 0; D < A.value.length; D++) {
            var G = A.value[D],
                F = {},
                I = [];
            if (!z0.validate(G, hw8, F, I)) {
                var Y = new Error("Cannot read SafeBag.");
                throw Y.errors = I, Y
            }
            var W = {
                type: z0.derToOid(F.bagId),
                attributes: lw8(F.bagAttributes)
            };
            Z.push(W);
            var J, X, V = F.bagValue.value[0];
            switch (W.type) {
                case N6.oids.pkcs8ShroudedKeyBag:
                    if (V = N6.decryptPrivateKeyInfo(V, Q), V === null) throw new Error("Unable to decrypt PKCS#8 ShroudedKeyBag, wrong password?");
                case N6.oids.keyBag:
                    try {
                        W.key = N6.privateKeyFromAsn1(V)
                    } catch (C) {
                        W.key = null, W.asn1 = V
                    }
                    continue;
                case N6.oids.certBag:
                    J = uw8, X = function() {
                        if (z0.derToOid(F.certId) !== N6.oids.x509Certificate) {
                            var C = new Error("Unsupported certificate type, only X.509 supported.");
                            throw C.oid = z0.derToOid(F.certId), C
                        }
                        var H = z0.fromDer(F.cert, B);
                        try {
                            W.cert = N6.certificateFromAsn1(H, !0)
                        } catch (z) {
                            W.cert = null, W.asn1 = H
                        }
                    };
                    break;
                default:
                    var Y = new Error("Unsupported PKCS#12 SafeBag type.");
                    throw Y.oid = W.type, Y
            }
            if (J !== void 0 && !z0.validate(V, J, F, I)) {
                var Y = new Error("Cannot read PKCS#12 " + J.name);
                throw Y.errors = I, Y
            }
            X()
        }
        return Z
    }

    function lw8(A) {
        var B = {};
        if (A !== void 0)
            for (var Q = 0; Q < A.length; ++Q) {
                var Z = {},
                    D = [];
                if (!z0.validate(A[Q], gw8, Z, D)) {
                    var G = new Error("Cannot read PKCS#12 BagAttribute.");
                    throw G.errors = D, G
                }
                var F = z0.derToOid(Z.oid);
                if (N6.oids[F] === void 0) continue;
                B[N6.oids[F]] = [];
                for (var I = 0; I < Z.values.length; ++I) B[N6.oids[F]].push(Z.values[I].value)
            }
        return B
    }
    DI1.toPkcs12Asn1 = function(A, B, Q, Z) {
        if (Z = Z || {}, Z.saltSize = Z.saltSize || 8, Z.count = Z.count || 2048, Z.algorithm = Z.algorithm || Z.encAlgorithm || "aes128", !("useMac" in Z)) Z.useMac = !0;
        if (!("localKeyId" in Z)) Z.localKeyId = null;
        if (!("generateLocalKeyId" in Z)) Z.generateLocalKeyId = !0;
        var D = Z.localKeyId,
            G;
        if (D !== null) D = V7.util.hexToBytes(D);
        else if (Z.generateLocalKeyId)
            if (B) {
                var F = V7.util.isArray(B) ? B[0] : B;
                if (typeof F === "string") F = N6.certificateFromPem(F);
                var I = V7.md.sha1.create();
                I.update(z0.toDer(N6.certificateToAsn1(F)).getBytes()), D = I.digest().getBytes()
            } else D = V7.random.getBytes(20);
        var Y = [];
        if (D !== null) Y.push(z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, !1, z0.oidToDer(N6.oids.localKeyId).getBytes()), z0.create(z0.Class.UNIVERSAL, z0.Type.SET, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OCTETSTRING, !1, D)])]));
        if ("friendlyName" in Z) Y.push(z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, !1, z0.oidToDer(N6.oids.friendlyName).getBytes()), z0.create(z0.Class.UNIVERSAL, z0.Type.SET, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.BMPSTRING, !1, Z.friendlyName)])]));
        if (Y.length > 0) G = z0.create(z0.Class.UNIVERSAL, z0.Type.SET, !0, Y);
        var W = [],
            J = [];
        if (B !== null)
            if (V7.util.isArray(B)) J = B;
            else J = [B];
        var X = [];
        for (var V = 0; V < J.length; ++V) {
            if (B = J[V], typeof B === "string") B = N6.certificateFromPem(B);
            var K = V === 0 ? G : void 0,
                C = N6.certificateToAsn1(B),
                H = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, !1, z0.oidToDer(N6.oids.certBag).getBytes()), z0.create(z0.Class.CONTEXT_SPECIFIC, 0, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, !1, z0.oidToDer(N6.oids.x509Certificate).getBytes()), z0.create(z0.Class.CONTEXT_SPECIFIC, 0, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OCTETSTRING, !1, z0.toDer(C).getBytes())])])]), K]);
            X.push(H)
        }
        if (X.length > 0) {
            var z = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, X),
                $ = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, !1, z0.oidToDer(N6.oids.data).getBytes()), z0.create(z0.Class.CONTEXT_SPECIFIC, 0, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OCTETSTRING, !1, z0.toDer(z).getBytes())])]);
            W.push($)
        }
        var L = null;
        if (A !== null) {
            var N = N6.wrapRsaPrivateKey(N6.privateKeyToAsn1(A));
            if (Q === null) L = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, !1, z0.oidToDer(N6.oids.keyBag).getBytes()), z0.create(z0.Class.CONTEXT_SPECIFIC, 0, !0, [N]), G]);
            else L = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, !1, z0.oidToDer(N6.oids.pkcs8ShroudedKeyBag).getBytes()), z0.create(z0.Class.CONTEXT_SPECIFIC, 0, !0, [N6.encryptPrivateKeyInfo(N, Q, Z)]), G]);
            var R = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, [L]),
                O = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, !1, z0.oidToDer(N6.oids.data).getBytes()), z0.create(z0.Class.CONTEXT_SPECIFIC, 0, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OCTETSTRING, !1, z0.toDer(R).getBytes())])]);
            W.push(O)
        }
        var P = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, W),
            j;
        if (Z.useMac) {
            var I = V7.md.sha1.create(),
                b = new V7.util.ByteBuffer(V7.random.getBytes(Z.saltSize)),
                y = Z.count,
                A = DI1.generateKey(Q, b, 3, y, 20),
                c = V7.hmac.create();
            c.start(I, A), c.update(z0.toDer(P).getBytes());
            var h = c.getMac();
            j = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, !1, z0.oidToDer(N6.oids.sha1).getBytes()), z0.create(z0.Class.UNIVERSAL, z0.Type.NULL, !1, "")]), z0.create(z0.Class.UNIVERSAL, z0.Type.OCTETSTRING, !1, h.getBytes())]), z0.create(z0.Class.UNIVERSAL, z0.Type.OCTETSTRING, !1, b.getBytes()), z0.create(z0.Class.UNIVERSAL, z0.Type.INTEGER, !1, z0.integerToDer(y).getBytes())])
        }
        return z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.INTEGER, !1, z0.integerToDer(3).getBytes()), z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, !1, z0.oidToDer(N6.oids.data).getBytes()), z0.create(z0.Class.CONTEXT_SPECIFIC, 0, !0, [z0.create(z0.Class.UNIVERSAL, z0.Type.OCTETSTRING, !1, z0.toDer(P).getBytes())])]), j])
    };
    DI1.generateKey = V7.pbe.generatePkcs12Key
});