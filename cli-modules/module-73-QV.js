var QV = E((Gb0) => {
    Object.defineProperty(Gb0, "__esModule", {
        value: !0
    });
    var Xc1 = EA(),
        s59 = 0,
        Qb0 = 1;

    function r59(A) {
        let {
            spanId: B,
            traceId: Q
        } = A.spanContext(), {
            data: Z,
            op: D,
            parent_span_id: G,
            status: F,
            tags: I,
            origin: Y
        } = Zb0(A);
        return Xc1.dropUndefinedKeys({
            data: Z,
            op: D,
            parent_span_id: G,
            span_id: B,
            status: F,
            tags: I,
            trace_id: Q,
            origin: Y
        })
    }

    function o59(A) {
        let {
            traceId: B,
            spanId: Q
        } = A.spanContext(), Z = Db0(A);
        return Xc1.generateSentryTraceHeader(B, Q, Z)
    }

    function t59(A) {
        if (typeof A === "number") return Bb0(A);
        if (Array.isArray(A)) return A[0] + A[1] / 1e9;
        if (A instanceof Date) return Bb0(A.getTime());
        return Xc1.timestampInSeconds()
    }

    function Bb0(A) {
        return A > 9999999999 ? A / 1000 : A
    }

    function Zb0(A) {
        if (e59(A)) return A.getSpanJSON();
        if (typeof A.toJSON === "function") return A.toJSON();
        return {}
    }

    function e59(A) {
        return typeof A.getSpanJSON === "function"
    }

    function Db0(A) {
        let {
            traceFlags: B
        } = A.spanContext();
        return Boolean(B & Qb0)
    }
    Gb0.TRACE_FLAG_NONE = s59;
    Gb0.TRACE_FLAG_SAMPLED = Qb0;
    Gb0.spanIsSampled = Db0;
    Gb0.spanTimeInputToSeconds = t59;
    Gb0.spanToJSON = Zb0;
    Gb0.spanToTraceContext = r59;
    Gb0.spanToTraceHeader = o59
});