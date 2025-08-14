var G0B = E((Z0B) => {
    Object.defineProperty(Z0B, "__esModule", {
        value: !0
    });
    Z0B.getOtlpGrpcDefaultConfiguration = Z0B.mergeOtlpGrpcConfigurationWithDefaults = Z0B.validateAndNormalizeUrl = void 0;
    var B0B = Bm(),
        N71 = q71(),
        Xq6 = t1B(),
        Vq6 = W1("url"),
        e1B = JQ();

    function Q0B(A) {
        if (A = A.trim(), !A.match(/^([\w]{1,8}):\/\//)) A = `https://${A}`;
        let Q = new Vq6.URL(A);
        if (Q.protocol === "unix:") return A;
        if (Q.pathname && Q.pathname !== "/") e1B.diag.warn("URL path should not be set when using grpc, the path part of the URL will be ignored.");
        if (Q.protocol !== "" && !Q.protocol?.match(/^(http)s?:$/)) e1B.diag.warn("URL protocol should be http(s)://. Using http://.");
        return Q.host
    }
    Z0B.validateAndNormalizeUrl = Q0B;

    function A0B(A, B) {
        for (let [Q, Z] of Object.entries(B.getMap()))
            if (A.get(Q).length < 1) A.set(Q, Z)
    }

    function Kq6(A, B, Q) {
        let Z = A.url ?? B.url ?? Q.url;
        return {
            ...B0B.mergeOtlpSharedConfigurationWithDefaults(A, B, Q),
            metadata: () => {
                let D = Q.metadata();
                return A0B(D, A.metadata?.().clone() ?? N71.createEmptyMetadata()), A0B(D, B.metadata?.() ?? N71.createEmptyMetadata()), D
            },
            url: Q0B(Z),
            credentials: A.credentials ?? B.credentials?.(Z) ?? Q.credentials(Z)
        }
    }
    Z0B.mergeOtlpGrpcConfigurationWithDefaults = Kq6;

    function Cq6() {
        return {
            ...B0B.getSharedConfigurationDefaults(),
            metadata: () => {
                let A = N71.createEmptyMetadata();
                return A.set("User-Agent", `OTel-OTLP-Exporter-JavaScript/${Xq6.VERSION}`), A
            },
            url: "http://localhost:4317",
            credentials: (A) => {
                if (A.startsWith("http://")) return () => N71.createInsecureCredentials();
                else return () => N71.createSslCredentials()
            }
        }
    }
    Z0B.getOtlpGrpcDefaultConfiguration = Cq6
});