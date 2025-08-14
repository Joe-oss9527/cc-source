var IVA = E((HB5, FVA) => {
    var {
        defineProperty: Qz1,
        getOwnPropertyDescriptor: iIQ,
        getOwnPropertyNames: nIQ
    } = Object, aIQ = Object.prototype.hasOwnProperty, Zz1 = (A, B) => Qz1(A, "name", {
        value: B,
        configurable: !0
    }), sIQ = (A, B) => {
        for (var Q in B) Qz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, rIQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of nIQ(B))
                if (!aIQ.call(A, D) && D !== Q) Qz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = iIQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, oIQ = (A) => rIQ(Qz1({}, "__esModule", {
        value: !0
    }), A), tXA = {};
    sIQ(tXA, {
        AlgorithmId: () => QVA,
        EndpointURLScheme: () => BVA,
        FieldPosition: () => ZVA,
        HttpApiKeyAuthLocation: () => AVA,
        HttpAuthLocation: () => eXA,
        IniSectionType: () => DVA,
        RequestHandlerProtocol: () => GVA,
        SMITHY_CONTEXT_KEY: () => QYQ,
        getDefaultClientConfiguration: () => AYQ,
        resolveDefaultRuntimeConfig: () => BYQ
    });
    FVA.exports = oIQ(tXA);
    var eXA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(eXA || {}),
        AVA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(AVA || {}),
        BVA = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(BVA || {}),
        QVA = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(QVA || {}),
        tIQ = Zz1((A) => {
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
        eIQ = Zz1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        AYQ = Zz1((A) => {
            return tIQ(A)
        }, "getDefaultClientConfiguration"),
        BYQ = Zz1((A) => {
            return eIQ(A)
        }, "resolveDefaultRuntimeConfig"),
        ZVA = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(ZVA || {}),
        QYQ = "__smithy_context",
        DVA = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(DVA || {}),
        GVA = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(GVA || {})
});