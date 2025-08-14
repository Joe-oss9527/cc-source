var lJB = E((K23, cJB) => {
    var {
        defineProperty: I_1,
        getOwnPropertyDescriptor: uc6,
        getOwnPropertyNames: mc6
    } = Object, dc6 = Object.prototype.hasOwnProperty, Y_1 = (A, B) => I_1(A, "name", {
        value: B,
        configurable: !0
    }), cc6 = (A, B) => {
        for (var Q in B) I_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, lc6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of mc6(B))
                if (!dc6.call(A, D) && D !== Q) I_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = uc6(B, D)) || Z.enumerable
                })
        }
        return A
    }, pc6 = (A) => lc6(I_1({}, "__esModule", {
        value: !0
    }), A), vJB = {};
    cc6(vJB, {
        AlgorithmId: () => gJB,
        EndpointURLScheme: () => hJB,
        FieldPosition: () => uJB,
        HttpApiKeyAuthLocation: () => fJB,
        HttpAuthLocation: () => bJB,
        IniSectionType: () => mJB,
        RequestHandlerProtocol: () => dJB,
        SMITHY_CONTEXT_KEY: () => rc6,
        getDefaultClientConfiguration: () => ac6,
        resolveDefaultRuntimeConfig: () => sc6
    });
    cJB.exports = pc6(vJB);
    var bJB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(bJB || {}),
        fJB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(fJB || {}),
        hJB = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(hJB || {}),
        gJB = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(gJB || {}),
        ic6 = Y_1((A) => {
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
        nc6 = Y_1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        ac6 = Y_1((A) => {
            return ic6(A)
        }, "getDefaultClientConfiguration"),
        sc6 = Y_1((A) => {
            return nc6(A)
        }, "resolveDefaultRuntimeConfig"),
        uJB = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(uJB || {}),
        rc6 = "__smithy_context",
        mJB = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(mJB || {}),
        dJB = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(dJB || {})
});