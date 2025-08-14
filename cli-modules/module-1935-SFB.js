var SFB = E((MA3, PFB) => {
    var {
        defineProperty: Nk1,
        getOwnPropertyDescriptor: Pf6,
        getOwnPropertyNames: Sf6
    } = Object, jf6 = Object.prototype.hasOwnProperty, Lk1 = (A, B) => Nk1(A, "name", {
        value: B,
        configurable: !0
    }), yf6 = (A, B) => {
        for (var Q in B) Nk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, kf6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Sf6(B))
                if (!jf6.call(A, D) && D !== Q) Nk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Pf6(B, D)) || Z.enumerable
                })
        }
        return A
    }, _f6 = (A) => kf6(Nk1({}, "__esModule", {
        value: !0
    }), A), $FB = {};
    yf6($FB, {
        AlgorithmId: () => MFB,
        EndpointURLScheme: () => LFB,
        FieldPosition: () => RFB,
        HttpApiKeyAuthLocation: () => NFB,
        HttpAuthLocation: () => qFB,
        IniSectionType: () => OFB,
        RequestHandlerProtocol: () => TFB,
        SMITHY_CONTEXT_KEY: () => hf6,
        getDefaultClientConfiguration: () => bf6,
        resolveDefaultRuntimeConfig: () => ff6
    });
    PFB.exports = _f6($FB);
    var qFB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(qFB || {}),
        NFB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(NFB || {}),
        LFB = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(LFB || {}),
        MFB = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(MFB || {}),
        xf6 = Lk1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                _checksumAlgorithms: B,
                addChecksumAlgorithm(Q) {
                    this._checksumAlgorithms.push(Q)
                },
                checksumAlgorithms() {
                    return this._checksumAlgorithms
                }
            }
        }, "getChecksumConfiguration"),
        vf6 = Lk1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        bf6 = Lk1((A) => {
            return {
                ...xf6(A)
            }
        }, "getDefaultClientConfiguration"),
        ff6 = Lk1((A) => {
            return {
                ...vf6(A)
            }
        }, "resolveDefaultRuntimeConfig"),
        RFB = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(RFB || {}),
        hf6 = "__smithy_context",
        OFB = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(OFB || {}),
        TFB = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(TFB || {})
});