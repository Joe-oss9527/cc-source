var Bs1 = E((c15, n6A) => {
    var {
        defineProperty: rC1,
        getOwnPropertyDescriptor: Uo9,
        getOwnPropertyNames: wo9
    } = Object, $o9 = Object.prototype.hasOwnProperty, oC1 = (A, B) => rC1(A, "name", {
        value: B,
        configurable: !0
    }), qo9 = (A, B) => {
        for (var Q in B) rC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, No9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of wo9(B))
                if (!$o9.call(A, D) && D !== Q) rC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Uo9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Lo9 = (A) => No9(rC1({}, "__esModule", {
        value: !0
    }), A), g6A = {};
    qo9(g6A, {
        AlgorithmId: () => c6A,
        EndpointURLScheme: () => d6A,
        FieldPosition: () => l6A,
        HttpApiKeyAuthLocation: () => m6A,
        HttpAuthLocation: () => u6A,
        IniSectionType: () => p6A,
        RequestHandlerProtocol: () => i6A,
        SMITHY_CONTEXT_KEY: () => Po9,
        getDefaultClientConfiguration: () => Oo9,
        resolveDefaultRuntimeConfig: () => To9
    });
    n6A.exports = Lo9(g6A);
    var u6A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(u6A || {}),
        m6A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(m6A || {}),
        d6A = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(d6A || {}),
        c6A = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(c6A || {}),
        Mo9 = oC1((A) => {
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
        Ro9 = oC1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        Oo9 = oC1((A) => {
            return Mo9(A)
        }, "getDefaultClientConfiguration"),
        To9 = oC1((A) => {
            return Ro9(A)
        }, "resolveDefaultRuntimeConfig"),
        l6A = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(l6A || {}),
        Po9 = "__smithy_context",
        p6A = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(p6A || {}),
        i6A = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(i6A || {})
});