var Fn1 = E((do8, et0) => {
    var {
        defineProperty: HK1,
        getOwnPropertyDescriptor: Rv9,
        getOwnPropertyNames: Ov9
    } = Object, Tv9 = Object.prototype.hasOwnProperty, zK1 = (A, B) => HK1(A, "name", {
        value: B,
        configurable: !0
    }), Pv9 = (A, B) => {
        for (var Q in B) HK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Sv9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Ov9(B))
                if (!Tv9.call(A, D) && D !== Q) HK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Rv9(B, D)) || Z.enumerable
                })
        }
        return A
    }, jv9 = (A) => Sv9(HK1({}, "__esModule", {
        value: !0
    }), A), pt0 = {};
    Pv9(pt0, {
        AlgorithmId: () => st0,
        EndpointURLScheme: () => at0,
        FieldPosition: () => rt0,
        HttpApiKeyAuthLocation: () => nt0,
        HttpAuthLocation: () => it0,
        IniSectionType: () => ot0,
        RequestHandlerProtocol: () => tt0,
        SMITHY_CONTEXT_KEY: () => vv9,
        getDefaultClientConfiguration: () => _v9,
        resolveDefaultRuntimeConfig: () => xv9
    });
    et0.exports = jv9(pt0);
    var it0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(it0 || {}),
        nt0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(nt0 || {}),
        at0 = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(at0 || {}),
        st0 = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(st0 || {}),
        yv9 = zK1((A) => {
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
        kv9 = zK1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        _v9 = zK1((A) => {
            return yv9(A)
        }, "getDefaultClientConfiguration"),
        xv9 = zK1((A) => {
            return kv9(A)
        }, "resolveDefaultRuntimeConfig"),
        rt0 = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(rt0 || {}),
        vv9 = "__smithy_context",
        ot0 = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(ot0 || {}),
        tt0 = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(tt0 || {})
});