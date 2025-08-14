var t50 = E((bE5, o32) => {
    var {
        defineProperty: oN1,
        getOwnPropertyDescriptor: L$4,
        getOwnPropertyNames: M$4
    } = Object, R$4 = Object.prototype.hasOwnProperty, tN1 = (A, B) => oN1(A, "name", {
        value: B,
        configurable: !0
    }), O$4 = (A, B) => {
        for (var Q in B) oN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, T$4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of M$4(B))
                if (!R$4.call(A, D) && D !== Q) oN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = L$4(B, D)) || Z.enumerable
                })
        }
        return A
    }, P$4 = (A) => T$4(oN1({}, "__esModule", {
        value: !0
    }), A), c32 = {};
    O$4(c32, {
        AlgorithmId: () => n32,
        EndpointURLScheme: () => i32,
        FieldPosition: () => a32,
        HttpApiKeyAuthLocation: () => p32,
        HttpAuthLocation: () => l32,
        IniSectionType: () => s32,
        RequestHandlerProtocol: () => r32,
        SMITHY_CONTEXT_KEY: () => _$4,
        getDefaultClientConfiguration: () => y$4,
        resolveDefaultRuntimeConfig: () => k$4
    });
    o32.exports = P$4(c32);
    var l32 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(l32 || {}),
        p32 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(p32 || {}),
        i32 = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(i32 || {}),
        n32 = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(n32 || {}),
        S$4 = tN1((A) => {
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
        j$4 = tN1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        y$4 = tN1((A) => {
            return S$4(A)
        }, "getDefaultClientConfiguration"),
        k$4 = tN1((A) => {
            return j$4(A)
        }, "resolveDefaultRuntimeConfig"),
        a32 = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(a32 || {}),
        _$4 = "__smithy_context",
        s32 = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(s32 || {}),
        r32 = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(r32 || {})
});