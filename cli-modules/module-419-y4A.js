var y4A = E((R15, j4A) => {
    var {
        defineProperty: bC1,
        getOwnPropertyDescriptor: ta9,
        getOwnPropertyNames: ea9
    } = Object, As9 = Object.prototype.hasOwnProperty, fC1 = (A, B) => bC1(A, "name", {
        value: B,
        configurable: !0
    }), Bs9 = (A, B) => {
        for (var Q in B) bC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Qs9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ea9(B))
                if (!As9.call(A, D) && D !== Q) bC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ta9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Zs9 = (A) => Qs9(bC1({}, "__esModule", {
        value: !0
    }), A), N4A = {};
    Bs9(N4A, {
        AlgorithmId: () => O4A,
        EndpointURLScheme: () => R4A,
        FieldPosition: () => T4A,
        HttpApiKeyAuthLocation: () => M4A,
        HttpAuthLocation: () => L4A,
        IniSectionType: () => P4A,
        RequestHandlerProtocol: () => S4A,
        SMITHY_CONTEXT_KEY: () => Ys9,
        getDefaultClientConfiguration: () => Fs9,
        resolveDefaultRuntimeConfig: () => Is9
    });
    j4A.exports = Zs9(N4A);
    var L4A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(L4A || {}),
        M4A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(M4A || {}),
        R4A = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(R4A || {}),
        O4A = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(O4A || {}),
        Ds9 = fC1((A) => {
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
        Gs9 = fC1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        Fs9 = fC1((A) => {
            return Ds9(A)
        }, "getDefaultClientConfiguration"),
        Is9 = fC1((A) => {
            return Gs9(A)
        }, "resolveDefaultRuntimeConfig"),
        T4A = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(T4A || {}),
        Ys9 = "__smithy_context",
        P4A = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(P4A || {}),
        S4A = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(S4A || {})
});