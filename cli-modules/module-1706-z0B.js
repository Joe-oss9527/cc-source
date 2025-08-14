var z0B = E((C0B) => {
    Object.defineProperty(C0B, "__esModule", {
        value: !0
    });
    C0B.convertLegacyOtlpGrpcOptions = void 0;
    var Pq6 = JQ(),
        K0B = G0B(),
        Sq6 = q71(),
        jq6 = V0B();

    function yq6(A, B) {
        if (A.headers) Pq6.diag.warn("Headers cannot be set when using grpc");
        let Q = A.credentials;
        return K0B.mergeOtlpGrpcConfigurationWithDefaults({
            url: A.url,
            metadata: () => {
                return A.metadata ?? Sq6.createEmptyMetadata()
            },
            compression: A.compression,
            timeoutMillis: A.timeoutMillis,
            concurrencyLimit: A.concurrencyLimit,
            credentials: Q != null ? () => Q : void 0
        }, jq6.getOtlpGrpcConfigurationFromEnv(B), K0B.getOtlpGrpcDefaultConfiguration())
    }
    C0B.convertLegacyOtlpGrpcOptions = yq6
});