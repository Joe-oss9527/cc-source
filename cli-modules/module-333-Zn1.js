var Zn1 = E((xo8, Ot0) => {
    var {
        defineProperty: IK1,
        getOwnPropertyDescriptor: yx9,
        getOwnPropertyNames: kx9
    } = Object, _x9 = Object.prototype.hasOwnProperty, YK1 = (A, B) => IK1(A, "name", {
        value: B,
        configurable: !0
    }), xx9 = (A, B) => {
        for (var Q in B) IK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, vx9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of kx9(B))
                if (!_x9.call(A, D) && D !== Q) IK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = yx9(B, D)) || Z.enumerable
                })
        }
        return A
    }, bx9 = (A) => vx9(IK1({}, "__esModule", {
        value: !0
    }), A), Ut0 = {};
    xx9(Ut0, {
        AlgorithmId: () => Nt0,
        EndpointURLScheme: () => qt0,
        FieldPosition: () => Lt0,
        HttpApiKeyAuthLocation: () => $t0,
        HttpAuthLocation: () => wt0,
        IniSectionType: () => Mt0,
        RequestHandlerProtocol: () => Rt0,
        SMITHY_CONTEXT_KEY: () => mx9,
        getDefaultClientConfiguration: () => gx9,
        resolveDefaultRuntimeConfig: () => ux9
    });
    Ot0.exports = bx9(Ut0);
    var wt0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(wt0 || {}),
        $t0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })($t0 || {}),
        qt0 = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(qt0 || {}),
        Nt0 = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(Nt0 || {}),
        fx9 = YK1((A) => {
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
        hx9 = YK1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        gx9 = YK1((A) => {
            return fx9(A)
        }, "getDefaultClientConfiguration"),
        ux9 = YK1((A) => {
            return hx9(A)
        }, "resolveDefaultRuntimeConfig"),
        Lt0 = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(Lt0 || {}),
        mx9 = "__smithy_context",
        Mt0 = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(Mt0 || {}),
        Rt0 = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(Rt0 || {})
});