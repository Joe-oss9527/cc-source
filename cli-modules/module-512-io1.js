var io1 = E((AB5, HXA) => {
    var {
        defineProperty: rH1,
        getOwnPropertyDescriptor: pGQ,
        getOwnPropertyNames: iGQ
    } = Object, nGQ = Object.prototype.hasOwnProperty, oH1 = (A, B) => rH1(A, "name", {
        value: B,
        configurable: !0
    }), aGQ = (A, B) => {
        for (var Q in B) rH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, sGQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of iGQ(B))
                if (!nGQ.call(A, D) && D !== Q) rH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = pGQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, rGQ = (A) => sGQ(rH1({}, "__esModule", {
        value: !0
    }), A), IXA = {};
    aGQ(IXA, {
        AlgorithmId: () => XXA,
        EndpointURLScheme: () => JXA,
        FieldPosition: () => VXA,
        HttpApiKeyAuthLocation: () => WXA,
        HttpAuthLocation: () => YXA,
        IniSectionType: () => KXA,
        RequestHandlerProtocol: () => CXA,
        SMITHY_CONTEXT_KEY: () => BFQ,
        getDefaultClientConfiguration: () => eGQ,
        resolveDefaultRuntimeConfig: () => AFQ
    });
    HXA.exports = rGQ(IXA);
    var YXA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(YXA || {}),
        WXA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(WXA || {}),
        JXA = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(JXA || {}),
        XXA = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(XXA || {}),
        oGQ = oH1((A) => {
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
        tGQ = oH1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        eGQ = oH1((A) => {
            return oGQ(A)
        }, "getDefaultClientConfiguration"),
        AFQ = oH1((A) => {
            return tGQ(A)
        }, "resolveDefaultRuntimeConfig"),
        VXA = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(VXA || {}),
        BFQ = "__smithy_context",
        KXA = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(KXA || {}),
        CXA = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(CXA || {})
});