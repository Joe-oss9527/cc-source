var SE0 = E((o23, $KB) => {
    var {
        defineProperty: S_1,
        getOwnPropertyDescriptor: wi6,
        getOwnPropertyNames: $i6
    } = Object, qi6 = Object.prototype.hasOwnProperty, j_1 = (A, B) => S_1(A, "name", {
        value: B,
        configurable: !0
    }), Ni6 = (A, B) => {
        for (var Q in B) S_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Li6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of $i6(B))
                if (!qi6.call(A, D) && D !== Q) S_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = wi6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Mi6 = (A) => Li6(S_1({}, "__esModule", {
        value: !0
    }), A), VKB = {};
    Ni6(VKB, {
        AlgorithmId: () => zKB,
        EndpointURLScheme: () => HKB,
        FieldPosition: () => EKB,
        HttpApiKeyAuthLocation: () => CKB,
        HttpAuthLocation: () => KKB,
        IniSectionType: () => UKB,
        RequestHandlerProtocol: () => wKB,
        SMITHY_CONTEXT_KEY: () => Si6,
        getDefaultClientConfiguration: () => Ti6,
        resolveDefaultRuntimeConfig: () => Pi6
    });
    $KB.exports = Mi6(VKB);
    var KKB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(KKB || {}),
        CKB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(CKB || {}),
        HKB = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(HKB || {}),
        zKB = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(zKB || {}),
        Ri6 = j_1((A) => {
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
        Oi6 = j_1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        Ti6 = j_1((A) => {
            return Ri6(A)
        }, "getDefaultClientConfiguration"),
        Pi6 = j_1((A) => {
            return Oi6(A)
        }, "resolveDefaultRuntimeConfig"),
        EKB = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(EKB || {}),
        Si6 = "__smithy_context",
        UKB = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(UKB || {}),
        wKB = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(wKB || {})
});