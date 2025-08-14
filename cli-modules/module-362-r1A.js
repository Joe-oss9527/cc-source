var r1A = E((Ut8, s1A) => {
    var {
        defineProperty: yK1,
        getOwnPropertyDescriptor: Zh9,
        getOwnPropertyNames: Dh9
    } = Object, Gh9 = Object.prototype.hasOwnProperty, kK1 = (A, B) => yK1(A, "name", {
        value: B,
        configurable: !0
    }), Fh9 = (A, B) => {
        for (var Q in B) yK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Ih9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Dh9(B))
                if (!Gh9.call(A, D) && D !== Q) yK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Zh9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Yh9 = (A) => Ih9(yK1({}, "__esModule", {
        value: !0
    }), A), m1A = {};
    Fh9(m1A, {
        AlgorithmId: () => p1A,
        EndpointURLScheme: () => l1A,
        FieldPosition: () => i1A,
        HttpApiKeyAuthLocation: () => c1A,
        HttpAuthLocation: () => d1A,
        IniSectionType: () => n1A,
        RequestHandlerProtocol: () => a1A,
        SMITHY_CONTEXT_KEY: () => Kh9,
        getDefaultClientConfiguration: () => Xh9,
        resolveDefaultRuntimeConfig: () => Vh9
    });
    s1A.exports = Yh9(m1A);
    var d1A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(d1A || {}),
        c1A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(c1A || {}),
        l1A = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(l1A || {}),
        p1A = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(p1A || {}),
        Wh9 = kK1((A) => {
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
        Jh9 = kK1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        Xh9 = kK1((A) => {
            return Wh9(A)
        }, "getDefaultClientConfiguration"),
        Vh9 = kK1((A) => {
            return Jh9(A)
        }, "resolveDefaultRuntimeConfig"),
        i1A = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(i1A || {}),
        Kh9 = "__smithy_context",
        n1A = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(n1A || {}),
        a1A = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(a1A || {})
});