var We0 = E((co8, Ye0) => {
    var {
        defineProperty: EK1,
        getOwnPropertyDescriptor: bv9,
        getOwnPropertyNames: fv9
    } = Object, hv9 = Object.prototype.hasOwnProperty, UK1 = (A, B) => EK1(A, "name", {
        value: B,
        configurable: !0
    }), gv9 = (A, B) => {
        for (var Q in B) EK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, uv9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of fv9(B))
                if (!hv9.call(A, D) && D !== Q) EK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = bv9(B, D)) || Z.enumerable
                })
        }
        return A
    }, mv9 = (A) => uv9(EK1({}, "__esModule", {
        value: !0
    }), A), Ae0 = {};
    gv9(Ae0, {
        AlgorithmId: () => De0,
        EndpointURLScheme: () => Ze0,
        FieldPosition: () => Ge0,
        HttpApiKeyAuthLocation: () => Qe0,
        HttpAuthLocation: () => Be0,
        IniSectionType: () => Fe0,
        RequestHandlerProtocol: () => Ie0,
        SMITHY_CONTEXT_KEY: () => iv9,
        getDefaultClientConfiguration: () => lv9,
        resolveDefaultRuntimeConfig: () => pv9
    });
    Ye0.exports = mv9(Ae0);
    var Be0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(Be0 || {}),
        Qe0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(Qe0 || {}),
        Ze0 = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(Ze0 || {}),
        De0 = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(De0 || {}),
        dv9 = UK1((A) => {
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
        cv9 = UK1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        lv9 = UK1((A) => {
            return dv9(A)
        }, "getDefaultClientConfiguration"),
        pv9 = UK1((A) => {
            return cv9(A)
        }, "resolveDefaultRuntimeConfig"),
        Ge0 = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(Ge0 || {}),
        iv9 = "__smithy_context",
        Fe0 = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(Fe0 || {}),
        Ie0 = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(Ie0 || {})
});