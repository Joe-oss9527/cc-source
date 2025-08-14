var jc1 = E((Qf0) => {
    Object.defineProperty(Qf0, "__esModule", {
        value: !0
    });
    var yf = EA(),
        bl = vG(),
        mJ1 = l21(),
        OD9 = jJ1(),
        TD9 = QV();

    function PD9(A, B, Q) {
        if (!OD9.hasTracingEnabled(B)) return A.sampled = !1, A;
        if (A.sampled !== void 0) return A.setAttribute(mJ1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Number(A.sampled)), A;
        let Z;
        if (typeof B.tracesSampler === "function") Z = B.tracesSampler(Q), A.setAttribute(mJ1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Number(Z));
        else if (Q.parentSampled !== void 0) Z = Q.parentSampled;
        else if (typeof B.tracesSampleRate !== "undefined") Z = B.tracesSampleRate, A.setAttribute(mJ1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Number(Z));
        else Z = 1, A.setAttribute(mJ1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Z);
        if (!Bf0(Z)) return bl.DEBUG_BUILD && yf.logger.warn("[Tracing] Discarding transaction because of invalid sample rate."), A.sampled = !1, A;
        if (!Z) return bl.DEBUG_BUILD && yf.logger.log(`[Tracing] Discarding transaction because ${typeof B.tracesSampler==="function"?"tracesSampler returned 0 or false":"a negative sampling decision was inherited or tracesSampleRate is set to 0"}`), A.sampled = !1, A;
        if (A.sampled = Math.random() < Z, !A.sampled) return bl.DEBUG_BUILD && yf.logger.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(Z)})`), A;
        return bl.DEBUG_BUILD && yf.logger.log(`[Tracing] starting ${A.op} transaction - ${TD9.spanToJSON(A).description}`), A
    }

    function Bf0(A) {
        if (yf.isNaN(A) || !(typeof A === "number" || typeof A === "boolean")) return bl.DEBUG_BUILD && yf.logger.warn(`[Tracing] Given sample rate is invalid. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(A)} of type ${JSON.stringify(typeof A)}.`), !1;
        if (A < 0 || A > 1) return bl.DEBUG_BUILD && yf.logger.warn(`[Tracing] Given sample rate is invalid. Sample rate must be between 0 and 1. Got ${A}.`), !1;
        return !0
    }
    Qf0.isValidSampleRate = Bf0;
    Qf0.sampleTransaction = PD9
});