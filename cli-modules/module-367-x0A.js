var x0A = E((St8, _0A) => {
    var {
        defineProperty: bK1,
        getOwnPropertyDescriptor: Yg9,
        getOwnPropertyNames: Wg9
    } = Object, Jg9 = Object.prototype.hasOwnProperty, fK1 = (A, B) => bK1(A, "name", {
        value: B,
        configurable: !0
    }), Xg9 = (A, B) => {
        for (var Q in B) bK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Vg9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Wg9(B))
                if (!Jg9.call(A, D) && D !== Q) bK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Yg9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Kg9 = (A) => Vg9(bK1({}, "__esModule", {
        value: !0
    }), A), R0A = {};
    Xg9(R0A, {
        AlgorithmId: () => S0A,
        EndpointURLScheme: () => P0A,
        FieldPosition: () => j0A,
        HttpApiKeyAuthLocation: () => T0A,
        HttpAuthLocation: () => O0A,
        IniSectionType: () => y0A,
        RequestHandlerProtocol: () => k0A,
        SMITHY_CONTEXT_KEY: () => Ug9,
        getDefaultClientConfiguration: () => zg9,
        resolveDefaultRuntimeConfig: () => Eg9
    });
    _0A.exports = Kg9(R0A);
    var O0A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(O0A || {}),
        T0A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(T0A || {}),
        P0A = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(P0A || {}),
        S0A = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(S0A || {}),
        Cg9 = fK1((A) => {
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
        Hg9 = fK1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        zg9 = fK1((A) => {
            return Cg9(A)
        }, "getDefaultClientConfiguration"),
        Eg9 = fK1((A) => {
            return Hg9(A)
        }, "resolveDefaultRuntimeConfig"),
        j0A = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(j0A || {}),
        Ug9 = "__smithy_context",
        y0A = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(y0A || {}),
        k0A = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(k0A || {})
});