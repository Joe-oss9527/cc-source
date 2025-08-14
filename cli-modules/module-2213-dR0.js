var dR0 = E((Mj3, vfB) => {
    var n01 = j4();
    o$();
    j8();
    var BB = n01.asn1,
        a01 = vfB.exports = n01.pkcs7asn1 = n01.pkcs7asn1 || {};
    n01.pkcs7 = n01.pkcs7 || {};
    n01.pkcs7.asn1 = a01;
    var _fB = {
        name: "ContentInfo",
        tagClass: BB.Class.UNIVERSAL,
        type: BB.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "ContentInfo.ContentType",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.OID,
            constructed: !1,
            capture: "contentType"
        }, {
            name: "ContentInfo.content",
            tagClass: BB.Class.CONTEXT_SPECIFIC,
            type: 0,
            constructed: !0,
            optional: !0,
            captureAsn1: "content"
        }]
    };
    a01.contentInfoValidator = _fB;
    var xfB = {
        name: "EncryptedContentInfo",
        tagClass: BB.Class.UNIVERSAL,
        type: BB.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "EncryptedContentInfo.contentType",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.OID,
            constructed: !1,
            capture: "contentType"
        }, {
            name: "EncryptedContentInfo.contentEncryptionAlgorithm",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "EncryptedContentInfo.contentEncryptionAlgorithm.algorithm",
                tagClass: BB.Class.UNIVERSAL,
                type: BB.Type.OID,
                constructed: !1,
                capture: "encAlgorithm"
            }, {
                name: "EncryptedContentInfo.contentEncryptionAlgorithm.parameter",
                tagClass: BB.Class.UNIVERSAL,
                captureAsn1: "encParameter"
            }]
        }, {
            name: "EncryptedContentInfo.encryptedContent",
            tagClass: BB.Class.CONTEXT_SPECIFIC,
            type: 0,
            capture: "encryptedContent",
            captureAsn1: "encryptedContentAsn1"
        }]
    };
    a01.envelopedDataValidator = {
        name: "EnvelopedData",
        tagClass: BB.Class.UNIVERSAL,
        type: BB.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "EnvelopedData.Version",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.INTEGER,
            constructed: !1,
            capture: "version"
        }, {
            name: "EnvelopedData.RecipientInfos",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.SET,
            constructed: !0,
            captureAsn1: "recipientInfos"
        }].concat(xfB)
    };
    a01.encryptedDataValidator = {
        name: "EncryptedData",
        tagClass: BB.Class.UNIVERSAL,
        type: BB.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "EncryptedData.Version",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.INTEGER,
            constructed: !1,
            capture: "version"
        }].concat(xfB)
    };
    var Tw8 = {
        name: "SignerInfo",
        tagClass: BB.Class.UNIVERSAL,
        type: BB.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "SignerInfo.version",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.INTEGER,
            constructed: !1
        }, {
            name: "SignerInfo.issuerAndSerialNumber",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "SignerInfo.issuerAndSerialNumber.issuer",
                tagClass: BB.Class.UNIVERSAL,
                type: BB.Type.SEQUENCE,
                constructed: !0,
                captureAsn1: "issuer"
            }, {
                name: "SignerInfo.issuerAndSerialNumber.serialNumber",
                tagClass: BB.Class.UNIVERSAL,
                type: BB.Type.INTEGER,
                constructed: !1,
                capture: "serial"
            }]
        }, {
            name: "SignerInfo.digestAlgorithm",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "SignerInfo.digestAlgorithm.algorithm",
                tagClass: BB.Class.UNIVERSAL,
                type: BB.Type.OID,
                constructed: !1,
                capture: "digestAlgorithm"
            }, {
                name: "SignerInfo.digestAlgorithm.parameter",
                tagClass: BB.Class.UNIVERSAL,
                constructed: !1,
                captureAsn1: "digestParameter",
                optional: !0
            }]
        }, {
            name: "SignerInfo.authenticatedAttributes",
            tagClass: BB.Class.CONTEXT_SPECIFIC,
            type: 0,
            constructed: !0,
            optional: !0,
            capture: "authenticatedAttributes"
        }, {
            name: "SignerInfo.digestEncryptionAlgorithm",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.SEQUENCE,
            constructed: !0,
            capture: "signatureAlgorithm"
        }, {
            name: "SignerInfo.encryptedDigest",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.OCTETSTRING,
            constructed: !1,
            capture: "signature"
        }, {
            name: "SignerInfo.unauthenticatedAttributes",
            tagClass: BB.Class.CONTEXT_SPECIFIC,
            type: 1,
            constructed: !0,
            optional: !0,
            capture: "unauthenticatedAttributes"
        }]
    };
    a01.signedDataValidator = {
        name: "SignedData",
        tagClass: BB.Class.UNIVERSAL,
        type: BB.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "SignedData.Version",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.INTEGER,
            constructed: !1,
            capture: "version"
        }, {
            name: "SignedData.DigestAlgorithms",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.SET,
            constructed: !0,
            captureAsn1: "digestAlgorithms"
        }, _fB, {
            name: "SignedData.Certificates",
            tagClass: BB.Class.CONTEXT_SPECIFIC,
            type: 0,
            optional: !0,
            captureAsn1: "certificates"
        }, {
            name: "SignedData.CertificateRevocationLists",
            tagClass: BB.Class.CONTEXT_SPECIFIC,
            type: 1,
            optional: !0,
            captureAsn1: "crls"
        }, {
            name: "SignedData.SignerInfos",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.SET,
            capture: "signerInfos",
            optional: !0,
            value: [Tw8]
        }]
    };
    a01.recipientInfoValidator = {
        name: "RecipientInfo",
        tagClass: BB.Class.UNIVERSAL,
        type: BB.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "RecipientInfo.version",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.INTEGER,
            constructed: !1,
            capture: "version"
        }, {
            name: "RecipientInfo.issuerAndSerial",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "RecipientInfo.issuerAndSerial.issuer",
                tagClass: BB.Class.UNIVERSAL,
                type: BB.Type.SEQUENCE,
                constructed: !0,
                captureAsn1: "issuer"
            }, {
                name: "RecipientInfo.issuerAndSerial.serialNumber",
                tagClass: BB.Class.UNIVERSAL,
                type: BB.Type.INTEGER,
                constructed: !1,
                capture: "serial"
            }]
        }, {
            name: "RecipientInfo.keyEncryptionAlgorithm",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "RecipientInfo.keyEncryptionAlgorithm.algorithm",
                tagClass: BB.Class.UNIVERSAL,
                type: BB.Type.OID,
                constructed: !1,
                capture: "encAlgorithm"
            }, {
                name: "RecipientInfo.keyEncryptionAlgorithm.parameter",
                tagClass: BB.Class.UNIVERSAL,
                constructed: !1,
                captureAsn1: "encParameter",
                optional: !0
            }]
        }, {
            name: "RecipientInfo.encryptedKey",
            tagClass: BB.Class.UNIVERSAL,
            type: BB.Type.OCTETSTRING,
            constructed: !1,
            capture: "encKey"
        }]
    }
});