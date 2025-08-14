var WhB = E((U$8) => {
    var E$8 = j4();
    o$();
    var uI = E$8.asn1;
    U$8.privateKeyValidator = {
        name: "PrivateKeyInfo",
        tagClass: uI.Class.UNIVERSAL,
        type: uI.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "PrivateKeyInfo.version",
            tagClass: uI.Class.UNIVERSAL,
            type: uI.Type.INTEGER,
            constructed: !1,
            capture: "privateKeyVersion"
        }, {
            name: "PrivateKeyInfo.privateKeyAlgorithm",
            tagClass: uI.Class.UNIVERSAL,
            type: uI.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "AlgorithmIdentifier.algorithm",
                tagClass: uI.Class.UNIVERSAL,
                type: uI.Type.OID,
                constructed: !1,
                capture: "privateKeyOid"
            }]
        }, {
            name: "PrivateKeyInfo",
            tagClass: uI.Class.UNIVERSAL,
            type: uI.Type.OCTETSTRING,
            constructed: !1,
            capture: "privateKey"
        }]
    };
    U$8.publicKeyValidator = {
        name: "SubjectPublicKeyInfo",
        tagClass: uI.Class.UNIVERSAL,
        type: uI.Type.SEQUENCE,
        constructed: !0,
        captureAsn1: "subjectPublicKeyInfo",
        value: [{
            name: "SubjectPublicKeyInfo.AlgorithmIdentifier",
            tagClass: uI.Class.UNIVERSAL,
            type: uI.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "AlgorithmIdentifier.algorithm",
                tagClass: uI.Class.UNIVERSAL,
                type: uI.Type.OID,
                constructed: !1,
                capture: "publicKeyOid"
            }]
        }, {
            tagClass: uI.Class.UNIVERSAL,
            type: uI.Type.BITSTRING,
            constructed: !1,
            composed: !0,
            captureBitStringValue: "ed25519PublicKey"
        }]
    }
});