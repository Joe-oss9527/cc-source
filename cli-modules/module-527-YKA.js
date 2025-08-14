var YKA = E((SB5, IKA) => {
    var {
        defineProperty: Cz1,
        getOwnPropertyDescriptor: wWQ,
        getOwnPropertyNames: $WQ
    } = Object, qWQ = Object.prototype.hasOwnProperty, Hz1 = (A, B) => Cz1(A, "name", {
        value: B,
        configurable: !0
    }), NWQ = (A, B) => {
        for (var Q in B) Cz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, LWQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of $WQ(B))
                if (!qWQ.call(A, D) && D !== Q) Cz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = wWQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, MWQ = (A) => LWQ(Cz1({}, "__esModule", {
        value: !0
    }), A), eVA = {};
    NWQ(eVA, {
        AlgorithmId: () => ZKA,
        EndpointURLScheme: () => QKA,
        FieldPosition: () => DKA,
        HttpApiKeyAuthLocation: () => BKA,
        HttpAuthLocation: () => AKA,
        IniSectionType: () => GKA,
        RequestHandlerProtocol: () => FKA,
        SMITHY_CONTEXT_KEY: () => SWQ,
        getDefaultClientConfiguration: () => TWQ,
        resolveDefaultRuntimeConfig: () => PWQ
    });
    IKA.exports = MWQ(eVA);
    var AKA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(AKA || {}),
        BKA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(BKA || {}),
        QKA = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(QKA || {}),
        ZKA = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(ZKA || {}),
        RWQ = Hz1((A) => {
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
        OWQ = Hz1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        TWQ = Hz1((A) => {
            return RWQ(A)
        }, "getDefaultClientConfiguration"),
        PWQ = Hz1((A) => {
            return OWQ(A)
        }, "resolveDefaultRuntimeConfig"),
        DKA = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(DKA || {}),
        SWQ = "__smithy_context",
        GKA = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(GKA || {}),
        FKA = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(FKA || {})
});