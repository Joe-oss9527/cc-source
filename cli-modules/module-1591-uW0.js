var uW0 = E((Yn2) => {
    Object.defineProperty(Yn2, "__esModule", {
        value: !0
    });
    Yn2.getSharedConfigurationFromEnvironment = void 0;
    var In2 = JQ();

    function Gn2(A) {
        let B = process.env[A]?.trim();
        if (B != null && B !== "") {
            let Q = Number(B);
            if (Number.isFinite(Q) && Q > 0) return Q;
            In2.diag.warn(`Configuration: ${A} is invalid, expected number greater than 0 (actual: ${B})`)
        }
        return
    }

    function MW6(A) {
        let B = Gn2(`OTEL_EXPORTER_OTLP_${A}_TIMEOUT`),
            Q = Gn2("OTEL_EXPORTER_OTLP_TIMEOUT");
        return B ?? Q
    }

    function Fn2(A) {
        let B = process.env[A]?.trim();
        if (B === "") return;
        if (B == null || B === "none" || B === "gzip") return B;
        In2.diag.warn(`Configuration: ${A} is invalid, expected 'none' or 'gzip' (actual: '${B}')`);
        return
    }

    function RW6(A) {
        let B = Fn2(`OTEL_EXPORTER_OTLP_${A}_COMPRESSION`),
            Q = Fn2("OTEL_EXPORTER_OTLP_COMPRESSION");
        return B ?? Q
    }

    function OW6(A) {
        return {
            timeoutMillis: MW6(A),
            compression: RW6(A)
        }
    }
    Yn2.getSharedConfigurationFromEnvironment = OW6
});