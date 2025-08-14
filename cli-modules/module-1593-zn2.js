var zn2 = E((Cn2) => {
    Object.defineProperty(Cn2, "__esModule", {
        value: !0
    });
    Cn2.getHttpConfigurationDefaults = Cn2.mergeOtlpHttpConfigurationWithDefaults = void 0;
    var Kn2 = y31(),
        SW6 = Vn2();

    function jW6(A, B, Q) {
        let Z = {
                ...Q()
            },
            D = {};
        return () => {
            if (B != null) Object.assign(D, B());
            if (A != null) Object.assign(D, A());
            return Object.assign(D, Z)
        }
    }

    function yW6(A) {
        if (A == null) return;
        try {
            return new URL(A), A
        } catch (B) {
            throw new Error(`Configuration: Could not parse user-provided export URL: '${A}'`)
        }
    }

    function kW6(A, B, Q) {
        return {
            ...Kn2.mergeOtlpSharedConfigurationWithDefaults(A, B, Q),
            headers: jW6(SW6.validateAndNormalizeHeaders(A.headers), B.headers, Q.headers),
            url: yW6(A.url) ?? B.url ?? Q.url,
            agentOptions: A.agentOptions ?? B.agentOptions ?? Q.agentOptions
        }
    }
    Cn2.mergeOtlpHttpConfigurationWithDefaults = kW6;

    function _W6(A, B) {
        return {
            ...Kn2.getSharedConfigurationDefaults(),
            headers: () => A,
            url: "http://localhost:4318/" + B,
            agentOptions: {
                keepAlive: !0
            }
        }
    }
    Cn2.getHttpConfigurationDefaults = _W6
});