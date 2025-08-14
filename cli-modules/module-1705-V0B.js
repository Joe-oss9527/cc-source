var V0B = E((J0B) => {
    Object.defineProperty(J0B, "__esModule", {
        value: !0
    });
    J0B.getOtlpGrpcConfigurationFromEnv = void 0;
    var F0B = b3(),
        L71 = q71(),
        Eq6 = Ht(),
        Uq6 = W1("fs"),
        wq6 = W1("path"),
        Y0B = JQ();

    function $V0(A, B) {
        if (A != null && A !== "") return A;
        if (B != null && B !== "") return B;
        return
    }

    function $q6(A) {
        let B = process.env[`OTEL_EXPORTER_OTLP_${A}_HEADERS`]?.trim(),
            Q = process.env.OTEL_EXPORTER_OTLP_HEADERS?.trim(),
            Z = F0B.parseKeyPairsIntoRecord(B),
            D = F0B.parseKeyPairsIntoRecord(Q);
        if (Object.keys(Z).length === 0 && Object.keys(D).length === 0) return;
        let G = Object.assign({}, D, Z),
            F = L71.createEmptyMetadata();
        for (let [I, Y] of Object.entries(G)) F.set(I, Y);
        return F
    }

    function qq6(A) {
        let B = $q6(A);
        if (B == null) return;
        return () => B
    }

    function Nq6(A) {
        let B = process.env[`OTEL_EXPORTER_OTLP_${A}_ENDPOINT`]?.trim(),
            Q = process.env.OTEL_EXPORTER_OTLP_ENDPOINT?.trim();
        return $V0(B, Q)
    }

    function Lq6(A) {
        let B = process.env[`OTEL_EXPORTER_OTLP_${A}_INSECURE`]?.toLowerCase().trim(),
            Q = process.env.OTEL_EXPORTER_OTLP_INSECURE?.toLowerCase().trim();
        return $V0(B, Q) === "true"
    }

    function qV0(A, B, Q) {
        let Z = process.env[A]?.trim(),
            D = process.env[B]?.trim(),
            G = $V0(Z, D);
        if (G != null) try {
            return Uq6.readFileSync(wq6.resolve(process.cwd(), G))
        } catch {
            Y0B.diag.warn(Q);
            return
        } else return
    }

    function Mq6(A) {
        return qV0(`OTEL_EXPORTER_OTLP_${A}_CLIENT_CERTIFICATE`, "OTEL_EXPORTER_OTLP_CLIENT_CERTIFICATE", "Failed to read client certificate chain file")
    }

    function Rq6(A) {
        return qV0(`OTEL_EXPORTER_OTLP_${A}_CLIENT_KEY`, "OTEL_EXPORTER_OTLP_CLIENT_KEY", "Failed to read client certificate private key file")
    }

    function I0B(A) {
        return qV0(`OTEL_EXPORTER_OTLP_${A}_CERTIFICATE`, "OTEL_EXPORTER_OTLP_CERTIFICATE", "Failed to read root certificate file")
    }

    function W0B(A) {
        let B = Rq6(A),
            Q = Mq6(A),
            Z = I0B(A),
            D = B != null && Q != null;
        if (Z != null && !D) return Y0B.diag.warn("Client key and certificate must both be provided, but one was missing - attempting to create credentials from just the root certificate"), L71.createSslCredentials(I0B(A));
        return L71.createSslCredentials(Z, B, Q)
    }

    function Oq6(A) {
        if (Lq6(A)) return L71.createInsecureCredentials();
        return W0B(A)
    }

    function Tq6(A) {
        return {
            ...Eq6.getSharedConfigurationFromEnvironment(A),
            metadata: qq6(A),
            url: Nq6(A),
            credentials: (B) => {
                if (B.startsWith("http://")) return () => {
                    return L71.createInsecureCredentials()
                };
                else if (B.startsWith("https://")) return () => {
                    return W0B(A)
                };
                return () => {
                    return Oq6(A)
                }
            }
        }
    }
    J0B.getOtlpGrpcConfigurationFromEnv = Tq6
});