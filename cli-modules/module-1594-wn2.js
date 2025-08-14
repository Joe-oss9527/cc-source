var wn2 = E((En2) => {
    Object.defineProperty(En2, "__esModule", {
        value: !0
    });
    En2.getHttpConfigurationFromEnvironment = void 0;
    var sT1 = b3(),
        mW0 = JQ(),
        vW6 = uW0(),
        bW6 = y31();

    function fW6(A) {
        let B = process.env[`OTEL_EXPORTER_OTLP_${A}_HEADERS`]?.trim(),
            Q = process.env.OTEL_EXPORTER_OTLP_HEADERS?.trim(),
            Z = sT1.parseKeyPairsIntoRecord(B),
            D = sT1.parseKeyPairsIntoRecord(Q);
        if (Object.keys(Z).length === 0 && Object.keys(D).length === 0) return;
        return Object.assign({}, sT1.parseKeyPairsIntoRecord(Q), sT1.parseKeyPairsIntoRecord(B))
    }

    function hW6(A) {
        try {
            return new URL(A).toString()
        } catch {
            mW0.diag.warn(`Configuration: Could not parse environment-provided export URL: '${A}', falling back to undefined`);
            return
        }
    }

    function gW6(A, B) {
        try {
            new URL(A)
        } catch {
            mW0.diag.warn(`Configuration: Could not parse environment-provided export URL: '${A}', falling back to undefined`);
            return
        }
        if (!A.endsWith("/")) A = A + "/";
        A += B;
        try {
            new URL(A)
        } catch {
            mW0.diag.warn(`Configuration: Provided URL appended with '${B}' is not a valid URL, using 'undefined' instead of '${A}'`);
            return
        }
        return A
    }

    function uW6(A) {
        let B = process.env.OTEL_EXPORTER_OTLP_ENDPOINT?.trim();
        if (B == null || B === "") return;
        return gW6(B, A)
    }

    function mW6(A) {
        let B = process.env[`OTEL_EXPORTER_OTLP_${A}_ENDPOINT`]?.trim();
        if (B == null || B === "") return;
        return hW6(B)
    }

    function dW6(A, B) {
        return {
            ...vW6.getSharedConfigurationFromEnvironment(A),
            url: mW6(A) ?? uW6(B),
            headers: bW6.wrapStaticHeadersInFunction(fW6(A))
        }
    }
    En2.getHttpConfigurationFromEnvironment = dW6
});