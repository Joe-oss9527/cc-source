var jJ1 = E((vb0) => {
    Object.defineProperty(vb0, "__esModule", {
        value: !0
    });
    var jZ9 = nH();

    function yZ9(A) {
        if (typeof __SENTRY_TRACING__ === "boolean" && !__SENTRY_TRACING__) return !1;
        let B = jZ9.getClient(),
            Q = A || B && B.getOptions();
        return !!Q && (Q.enableTracing || ("tracesSampleRate" in Q) || ("tracesSampler" in Q))
    }
    vb0.hasTracingEnabled = yZ9
});