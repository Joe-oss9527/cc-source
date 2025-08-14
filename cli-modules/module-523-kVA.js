var kVA = E((NB5, yVA) => {
    var {
        defineProperty: Yz1,
        getOwnPropertyDescriptor: jYQ,
        getOwnPropertyNames: yYQ
    } = Object, kYQ = Object.prototype.hasOwnProperty, Wz1 = (A, B) => Yz1(A, "name", {
        value: B,
        configurable: !0
    }), _YQ = (A, B) => {
        for (var Q in B) Yz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, xYQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of yYQ(B))
                if (!kYQ.call(A, D) && D !== Q) Yz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = jYQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, vYQ = (A) => xYQ(Yz1({}, "__esModule", {
        value: !0
    }), A), LVA = {};
    _YQ(LVA, {
        AlgorithmId: () => TVA,
        EndpointURLScheme: () => OVA,
        FieldPosition: () => PVA,
        HttpApiKeyAuthLocation: () => RVA,
        HttpAuthLocation: () => MVA,
        IniSectionType: () => SVA,
        RequestHandlerProtocol: () => jVA,
        SMITHY_CONTEXT_KEY: () => uYQ,
        getDefaultClientConfiguration: () => hYQ,
        resolveDefaultRuntimeConfig: () => gYQ
    });
    yVA.exports = vYQ(LVA);
    var MVA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(MVA || {}),
        RVA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(RVA || {}),
        OVA = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(OVA || {}),
        TVA = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(TVA || {}),
        bYQ = Wz1((A) => {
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
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        fYQ = Wz1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        hYQ = Wz1((A) => {
            return bYQ(A)
        }, "getDefaultClientConfiguration"),
        gYQ = Wz1((A) => {
            return fYQ(A)
        }, "resolveDefaultRuntimeConfig"),
        PVA = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(PVA || {}),
        uYQ = "__smithy_context",
        SVA = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(SVA || {}),
        jVA = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(jVA || {})
});