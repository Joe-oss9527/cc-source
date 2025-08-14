var Jv0 = E((Wv0) => {
    Object.defineProperty(Wv0, "__esModule", {
        value: !0
    });
    var Iv0 = ad1(),
        iH = M21(),
        Yv0 = new RegExp("^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$");

    function sd1(A) {
        if (!A) return;
        let B = A.match(Yv0);
        if (!B) return;
        let Q;
        if (B[3] === "1") Q = !0;
        else if (B[3] === "0") Q = !1;
        return {
            traceId: B[1],
            parentSampled: Q,
            parentSpanId: B[2]
        }
    }

    function b99(A, B) {
        let Q = sd1(A),
            Z = Iv0.baggageHeaderToDynamicSamplingContext(B),
            {
                traceId: D,
                parentSpanId: G,
                parentSampled: F
            } = Q || {};
        if (!Q) return {
            traceparentData: Q,
            dynamicSamplingContext: void 0,
            propagationContext: {
                traceId: D || iH.uuid4(),
                spanId: iH.uuid4().substring(16)
            }
        };
        else return {
            traceparentData: Q,
            dynamicSamplingContext: Z || {},
            propagationContext: {
                traceId: D || iH.uuid4(),
                parentSpanId: G || iH.uuid4().substring(16),
                spanId: iH.uuid4().substring(16),
                sampled: F,
                dsc: Z || {}
            }
        }
    }

    function f99(A, B) {
        let Q = sd1(A),
            Z = Iv0.baggageHeaderToDynamicSamplingContext(B),
            {
                traceId: D,
                parentSpanId: G,
                parentSampled: F
            } = Q || {};
        if (!Q) return {
            traceId: D || iH.uuid4(),
            spanId: iH.uuid4().substring(16)
        };
        else return {
            traceId: D || iH.uuid4(),
            parentSpanId: G || iH.uuid4().substring(16),
            spanId: iH.uuid4().substring(16),
            sampled: F,
            dsc: Z || {}
        }
    }

    function h99(A = iH.uuid4(), B = iH.uuid4().substring(16), Q) {
        let Z = "";
        if (Q !== void 0) Z = Q ? "-1" : "-0";
        return `${A}-${B}${Z}`
    }
    Wv0.TRACEPARENT_REGEXP = Yv0;
    Wv0.extractTraceparentData = sd1;
    Wv0.generateSentryTraceHeader = h99;
    Wv0.propagationContextFromHeaders = f99;
    Wv0.tracingContextFromHeaders = b99
});