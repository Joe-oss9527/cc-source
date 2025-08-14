var Pf = E((Eb0) => {
    Object.defineProperty(Eb0, "__esModule", {
        value: !0
    });
    var w79 = EA(),
        $79 = Ol(),
        Hb0 = nH(),
        q79 = Pl(),
        Ec1 = QV();

    function zb0(A, B, Q) {
        let Z = B.getOptions(),
            {
                publicKey: D
            } = B.getDsn() || {},
            {
                segment: G
            } = Q && Q.getUser() || {},
            F = w79.dropUndefinedKeys({
                environment: Z.environment || $79.DEFAULT_ENVIRONMENT,
                release: Z.release,
                user_segment: G,
                public_key: D,
                trace_id: A
            });
        return B.emit && B.emit("createDsc", F), F
    }

    function N79(A) {
        let B = Hb0.getClient();
        if (!B) return {};
        let Q = zb0(Ec1.spanToJSON(A).trace_id || "", B, Hb0.getCurrentScope()),
            Z = q79.getRootSpan(A);
        if (!Z) return Q;
        let D = Z && Z._frozenDynamicSamplingContext;
        if (D) return D;
        let {
            sampleRate: G,
            source: F
        } = Z.metadata;
        if (G != null) Q.sample_rate = `${G}`;
        let I = Ec1.spanToJSON(Z);
        if (F && F !== "url") Q.transaction = I.description;
        return Q.sampled = String(Ec1.spanIsSampled(Z)), B.emit && B.emit("createDsc", Q), Q
    }
    Eb0.getDynamicSamplingContextFromClient = zb0;
    Eb0.getDynamicSamplingContextFromSpan = N79
});