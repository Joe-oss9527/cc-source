var lt1 = E((Y95, MzA) => {
    var {
        defineProperty: iz1,
        getOwnPropertyDescriptor: $KQ,
        getOwnPropertyNames: qKQ
    } = Object, NKQ = Object.prototype.hasOwnProperty, nz1 = (A, B) => iz1(A, "name", {
        value: B,
        configurable: !0
    }), LKQ = (A, B) => {
        for (var Q in B) iz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, MKQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of qKQ(B))
                if (!NKQ.call(A, D) && D !== Q) iz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = $KQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, RKQ = (A) => MKQ(iz1({}, "__esModule", {
        value: !0
    }), A), zzA = {};
    LKQ(zzA, {
        AlgorithmId: () => $zA,
        EndpointURLScheme: () => wzA,
        FieldPosition: () => qzA,
        HttpApiKeyAuthLocation: () => UzA,
        HttpAuthLocation: () => EzA,
        IniSectionType: () => NzA,
        RequestHandlerProtocol: () => LzA,
        SMITHY_CONTEXT_KEY: () => jKQ,
        getDefaultClientConfiguration: () => PKQ,
        resolveDefaultRuntimeConfig: () => SKQ
    });
    MzA.exports = RKQ(zzA);
    var EzA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(EzA || {}),
        UzA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(UzA || {}),
        wzA = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(wzA || {}),
        $zA = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })($zA || {}),
        OKQ = nz1((A) => {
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
        TKQ = nz1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        PKQ = nz1((A) => {
            return OKQ(A)
        }, "getDefaultClientConfiguration"),
        SKQ = nz1((A) => {
            return TKQ(A)
        }, "resolveDefaultRuntimeConfig"),
        qzA = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(qzA || {}),
        jKQ = "__smithy_context",
        NzA = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(NzA || {}),
        LzA = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(LzA || {})
});