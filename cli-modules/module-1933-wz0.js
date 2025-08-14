var wz0 = E((NA3, XFB) => {
    var {
        defineProperty: wk1,
        getOwnPropertyDescriptor: Df6,
        getOwnPropertyNames: Gf6
    } = Object, Ff6 = Object.prototype.hasOwnProperty, $k1 = (A, B) => wk1(A, "name", {
        value: B,
        configurable: !0
    }), If6 = (A, B) => {
        for (var Q in B) wk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Yf6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Gf6(B))
                if (!Ff6.call(A, D) && D !== Q) wk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Df6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Wf6 = (A) => Yf6(wk1({}, "__esModule", {
        value: !0
    }), A), ZFB = {};
    If6(ZFB, {
        AlgorithmId: () => IFB,
        EndpointURLScheme: () => FFB,
        FieldPosition: () => YFB,
        HttpApiKeyAuthLocation: () => GFB,
        HttpAuthLocation: () => DFB,
        IniSectionType: () => WFB,
        RequestHandlerProtocol: () => JFB,
        SMITHY_CONTEXT_KEY: () => Cf6,
        getDefaultClientConfiguration: () => Vf6,
        resolveDefaultRuntimeConfig: () => Kf6
    });
    XFB.exports = Wf6(ZFB);
    var DFB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(DFB || {}),
        GFB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(GFB || {}),
        FFB = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(FFB || {}),
        IFB = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(IFB || {}),
        Jf6 = $k1((A) => {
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
                _checksumAlgorithms: B,
                addChecksumAlgorithm(Q) {
                    this._checksumAlgorithms.push(Q)
                },
                checksumAlgorithms() {
                    return this._checksumAlgorithms
                }
            }
        }, "getChecksumConfiguration"),
        Xf6 = $k1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        Vf6 = $k1((A) => {
            return {
                ...Jf6(A)
            }
        }, "getDefaultClientConfiguration"),
        Kf6 = $k1((A) => {
            return {
                ...Xf6(A)
            }
        }, "resolveDefaultRuntimeConfig"),
        YFB = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(YFB || {}),
        Cf6 = "__smithy_context",
        WFB = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(WFB || {}),
        JFB = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(JFB || {})
});