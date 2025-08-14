var Je1 = E((x95, LUA) => {
    var {
        defineProperty: YE1,
        getOwnPropertyDescriptor: LzQ,
        getOwnPropertyNames: MzQ
    } = Object, RzQ = Object.prototype.hasOwnProperty, WE1 = (A, B) => YE1(A, "name", {
        value: B,
        configurable: !0
    }), OzQ = (A, B) => {
        for (var Q in B) YE1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, TzQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of MzQ(B))
                if (!RzQ.call(A, D) && D !== Q) YE1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = LzQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, PzQ = (A) => TzQ(YE1({}, "__esModule", {
        value: !0
    }), A), HUA = {};
    OzQ(HUA, {
        AlgorithmId: () => wUA,
        EndpointURLScheme: () => UUA,
        FieldPosition: () => $UA,
        HttpApiKeyAuthLocation: () => EUA,
        HttpAuthLocation: () => zUA,
        IniSectionType: () => qUA,
        RequestHandlerProtocol: () => NUA,
        SMITHY_CONTEXT_KEY: () => _zQ,
        getDefaultClientConfiguration: () => yzQ,
        resolveDefaultRuntimeConfig: () => kzQ
    });
    LUA.exports = PzQ(HUA);
    var zUA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(zUA || {}),
        EUA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(EUA || {}),
        UUA = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(UUA || {}),
        wUA = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(wUA || {}),
        SzQ = WE1((A) => {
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
        jzQ = WE1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        yzQ = WE1((A) => {
            return SzQ(A)
        }, "getDefaultClientConfiguration"),
        kzQ = WE1((A) => {
            return jzQ(A)
        }, "resolveDefaultRuntimeConfig"),
        $UA = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })($UA || {}),
        _zQ = "__smithy_context",
        qUA = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(qUA || {}),
        NUA = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(NUA || {})
});