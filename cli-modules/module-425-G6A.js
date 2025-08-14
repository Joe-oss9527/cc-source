var G6A = E((x15, D6A) => {
    var {
        defineProperty: uC1,
        getOwnPropertyDescriptor: ms9,
        getOwnPropertyNames: ds9
    } = Object, cs9 = Object.prototype.hasOwnProperty, mC1 = (A, B) => uC1(A, "name", {
        value: B,
        configurable: !0
    }), ls9 = (A, B) => {
        for (var Q in B) uC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ps9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ds9(B))
                if (!cs9.call(A, D) && D !== Q) uC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ms9(B, D)) || Z.enumerable
                })
        }
        return A
    }, is9 = (A) => ps9(uC1({}, "__esModule", {
        value: !0
    }), A), r4A = {};
    ls9(r4A, {
        AlgorithmId: () => A6A,
        EndpointURLScheme: () => e4A,
        FieldPosition: () => B6A,
        HttpApiKeyAuthLocation: () => t4A,
        HttpAuthLocation: () => o4A,
        IniSectionType: () => Q6A,
        RequestHandlerProtocol: () => Z6A,
        SMITHY_CONTEXT_KEY: () => os9,
        getDefaultClientConfiguration: () => ss9,
        resolveDefaultRuntimeConfig: () => rs9
    });
    D6A.exports = is9(r4A);
    var o4A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(o4A || {}),
        t4A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(t4A || {}),
        e4A = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(e4A || {}),
        A6A = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(A6A || {}),
        ns9 = mC1((A) => {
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
        as9 = mC1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        ss9 = mC1((A) => {
            return ns9(A)
        }, "getDefaultClientConfiguration"),
        rs9 = mC1((A) => {
            return as9(A)
        }, "resolveDefaultRuntimeConfig"),
        B6A = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(B6A || {}),
        os9 = "__smithy_context",
        Q6A = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(Q6A || {}),
        Z6A = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(Z6A || {})
});