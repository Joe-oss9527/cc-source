var OGB = E((XA3, RGB) => {
    var {
        defineProperty: Xk1,
        getOwnPropertyDescriptor: Ab6,
        getOwnPropertyNames: Bb6
    } = Object, Qb6 = Object.prototype.hasOwnProperty, Vk1 = (A, B) => Xk1(A, "name", {
        value: B,
        configurable: !0
    }), Zb6 = (A, B) => {
        for (var Q in B) Xk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Db6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Bb6(B))
                if (!Qb6.call(A, D) && D !== Q) Xk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Ab6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Gb6 = (A) => Db6(Xk1({}, "__esModule", {
        value: !0
    }), A), EGB = {};
    Zb6(EGB, {
        AlgorithmId: () => qGB,
        EndpointURLScheme: () => $GB,
        FieldPosition: () => NGB,
        HttpApiKeyAuthLocation: () => wGB,
        HttpAuthLocation: () => UGB,
        IniSectionType: () => LGB,
        RequestHandlerProtocol: () => MGB,
        SMITHY_CONTEXT_KEY: () => Jb6,
        getDefaultClientConfiguration: () => Yb6,
        resolveDefaultRuntimeConfig: () => Wb6
    });
    RGB.exports = Gb6(EGB);
    var UGB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(UGB || {}),
        wGB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(wGB || {}),
        $GB = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })($GB || {}),
        qGB = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(qGB || {}),
        Fb6 = Vk1((A) => {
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
        Ib6 = Vk1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        Yb6 = Vk1((A) => {
            return Fb6(A)
        }, "getDefaultClientConfiguration"),
        Wb6 = Vk1((A) => {
            return Ib6(A)
        }, "resolveDefaultRuntimeConfig"),
        NGB = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(NGB || {}),
        Jb6 = "__smithy_context",
        LGB = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(LGB || {}),
        MGB = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(MGB || {})
});