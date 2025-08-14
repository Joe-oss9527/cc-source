var e40 = E((wH5, J02) => {
    var {
        defineProperty: iq1,
        getOwnPropertyDescriptor: iF4,
        getOwnPropertyNames: nF4
    } = Object, aF4 = Object.prototype.hasOwnProperty, nq1 = (A, B) => iq1(A, "name", {
        value: B,
        configurable: !0
    }), sF4 = (A, B) => {
        for (var Q in B) iq1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, rF4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of nF4(B))
                if (!aF4.call(A, D) && D !== Q) iq1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = iF4(B, D)) || Z.enumerable
                })
        }
        return A
    }, oF4 = (A) => rF4(iq1({}, "__esModule", {
        value: !0
    }), A), Q02 = {};
    sF4(Q02, {
        AlgorithmId: () => F02,
        EndpointURLScheme: () => G02,
        FieldPosition: () => I02,
        HttpApiKeyAuthLocation: () => D02,
        HttpAuthLocation: () => Z02,
        IniSectionType: () => Y02,
        RequestHandlerProtocol: () => W02,
        SMITHY_CONTEXT_KEY: () => QI4,
        getDefaultClientConfiguration: () => AI4,
        resolveDefaultRuntimeConfig: () => BI4
    });
    J02.exports = oF4(Q02);
    var Z02 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(Z02 || {}),
        D02 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(D02 || {}),
        G02 = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(G02 || {}),
        F02 = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(F02 || {}),
        tF4 = nq1((A) => {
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
        eF4 = nq1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        AI4 = nq1((A) => {
            return tF4(A)
        }, "getDefaultClientConfiguration"),
        BI4 = nq1((A) => {
            return eF4(A)
        }, "resolveDefaultRuntimeConfig"),
        I02 = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(I02 || {}),
        QI4 = "__smithy_context",
        Y02 = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(Y02 || {}),
        W02 = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(W02 || {})
});