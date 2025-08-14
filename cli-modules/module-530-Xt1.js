var Xt1 = E((vB5, tKA) => {
    var {
        defineProperty: $z1,
        getOwnPropertyDescriptor: dWQ,
        getOwnPropertyNames: cWQ
    } = Object, lWQ = Object.prototype.hasOwnProperty, qz1 = (A, B) => $z1(A, "name", {
        value: B,
        configurable: !0
    }), pWQ = (A, B) => {
        for (var Q in B) $z1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, iWQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of cWQ(B))
                if (!lWQ.call(A, D) && D !== Q) $z1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = dWQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, nWQ = (A) => iWQ($z1({}, "__esModule", {
        value: !0
    }), A), lKA = {};
    pWQ(lKA, {
        AlgorithmId: () => aKA,
        EndpointURLScheme: () => nKA,
        FieldPosition: () => sKA,
        HttpApiKeyAuthLocation: () => iKA,
        HttpAuthLocation: () => pKA,
        IniSectionType: () => rKA,
        RequestHandlerProtocol: () => oKA,
        SMITHY_CONTEXT_KEY: () => tWQ,
        getDefaultClientConfiguration: () => rWQ,
        resolveDefaultRuntimeConfig: () => oWQ
    });
    tKA.exports = nWQ(lKA);
    var pKA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(pKA || {}),
        iKA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(iKA || {}),
        nKA = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(nKA || {}),
        aKA = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(aKA || {}),
        aWQ = qz1((A) => {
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
        sWQ = qz1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        rWQ = qz1((A) => {
            return aWQ(A)
        }, "getDefaultClientConfiguration"),
        oWQ = qz1((A) => {
            return sWQ(A)
        }, "resolveDefaultRuntimeConfig"),
        sKA = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(sKA || {}),
        tWQ = "__smithy_context",
        rKA = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(rKA || {}),
        oKA = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(oKA || {})
});