var y2A = E((ze8, j2A) => {
    var {
        defineProperty: AC1,
        getOwnPropertyDescriptor: vd9,
        getOwnPropertyNames: bd9
    } = Object, fd9 = Object.prototype.hasOwnProperty, BC1 = (A, B) => AC1(A, "name", {
        value: B,
        configurable: !0
    }), hd9 = (A, B) => {
        for (var Q in B) AC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, gd9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of bd9(B))
                if (!fd9.call(A, D) && D !== Q) AC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = vd9(B, D)) || Z.enumerable
                })
        }
        return A
    }, ud9 = (A) => gd9(AC1({}, "__esModule", {
        value: !0
    }), A), N2A = {};
    hd9(N2A, {
        AlgorithmId: () => O2A,
        EndpointURLScheme: () => R2A,
        FieldPosition: () => T2A,
        HttpApiKeyAuthLocation: () => M2A,
        HttpAuthLocation: () => L2A,
        IniSectionType: () => P2A,
        RequestHandlerProtocol: () => S2A,
        SMITHY_CONTEXT_KEY: () => pd9,
        getDefaultClientConfiguration: () => cd9,
        resolveDefaultRuntimeConfig: () => ld9
    });
    j2A.exports = ud9(N2A);
    var L2A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(L2A || {}),
        M2A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(M2A || {}),
        R2A = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(R2A || {}),
        O2A = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(O2A || {}),
        md9 = BC1((A) => {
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
        dd9 = BC1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        cd9 = BC1((A) => {
            return md9(A)
        }, "getDefaultClientConfiguration"),
        ld9 = BC1((A) => {
            return dd9(A)
        }, "resolveDefaultRuntimeConfig"),
        T2A = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(T2A || {}),
        pd9 = "__smithy_context",
        P2A = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(P2A || {}),
        S2A = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(S2A || {})
});