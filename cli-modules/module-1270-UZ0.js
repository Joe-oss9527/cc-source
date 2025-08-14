var UZ0 = E((H$5, MV2) => {
    var {
        defineProperty: GM1,
        getOwnPropertyDescriptor: e_4,
        getOwnPropertyNames: Ax4
    } = Object, Bx4 = Object.prototype.hasOwnProperty, FM1 = (A, B) => GM1(A, "name", {
        value: B,
        configurable: !0
    }), Qx4 = (A, B) => {
        for (var Q in B) GM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Zx4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Ax4(B))
                if (!Bx4.call(A, D) && D !== Q) GM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = e_4(B, D)) || Z.enumerable
                })
        }
        return A
    }, Dx4 = (A) => Zx4(GM1({}, "__esModule", {
        value: !0
    }), A), zV2 = {};
    Qx4(zV2, {
        AlgorithmId: () => $V2,
        EndpointURLScheme: () => wV2,
        FieldPosition: () => qV2,
        HttpApiKeyAuthLocation: () => UV2,
        HttpAuthLocation: () => EV2,
        IniSectionType: () => NV2,
        RequestHandlerProtocol: () => LV2,
        SMITHY_CONTEXT_KEY: () => Wx4,
        getDefaultClientConfiguration: () => Ix4,
        resolveDefaultRuntimeConfig: () => Yx4
    });
    MV2.exports = Dx4(zV2);
    var EV2 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(EV2 || {}),
        UV2 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(UV2 || {}),
        wV2 = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(wV2 || {}),
        $V2 = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })($V2 || {}),
        Gx4 = FM1((A) => {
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
        Fx4 = FM1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        Ix4 = FM1((A) => {
            return Gx4(A)
        }, "getDefaultClientConfiguration"),
        Yx4 = FM1((A) => {
            return Fx4(A)
        }, "resolveDefaultRuntimeConfig"),
        qV2 = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(qV2 || {}),
        Wx4 = "__smithy_context",
        NV2 = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(NV2 || {}),
        LV2 = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(LV2 || {})
});