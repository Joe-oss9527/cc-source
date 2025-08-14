var Le0 = E((po8, Ne0) => {
    var {
        defineProperty: $K1,
        getOwnPropertyDescriptor: Bb9,
        getOwnPropertyNames: Qb9
    } = Object, Zb9 = Object.prototype.hasOwnProperty, qK1 = (A, B) => $K1(A, "name", {
        value: B,
        configurable: !0
    }), Db9 = (A, B) => {
        for (var Q in B) $K1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Gb9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Qb9(B))
                if (!Zb9.call(A, D) && D !== Q) $K1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Bb9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Fb9 = (A) => Gb9($K1({}, "__esModule", {
        value: !0
    }), A), Ce0 = {};
    Db9(Ce0, {
        AlgorithmId: () => Ue0,
        EndpointURLScheme: () => Ee0,
        FieldPosition: () => we0,
        HttpApiKeyAuthLocation: () => ze0,
        HttpAuthLocation: () => He0,
        IniSectionType: () => $e0,
        RequestHandlerProtocol: () => qe0,
        SMITHY_CONTEXT_KEY: () => Xb9,
        getDefaultClientConfiguration: () => Wb9,
        resolveDefaultRuntimeConfig: () => Jb9
    });
    Ne0.exports = Fb9(Ce0);
    var He0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(He0 || {}),
        ze0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(ze0 || {}),
        Ee0 = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(Ee0 || {}),
        Ue0 = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(Ue0 || {}),
        Ib9 = qK1((A) => {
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
        Yb9 = qK1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        Wb9 = qK1((A) => {
            return Ib9(A)
        }, "getDefaultClientConfiguration"),
        Jb9 = qK1((A) => {
            return Yb9(A)
        }, "resolveDefaultRuntimeConfig"),
        we0 = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(we0 || {}),
        Xb9 = "__smithy_context",
        $e0 = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })($e0 || {}),
        qe0 = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(qe0 || {})
});