var Cg2 = E((Vg2) => {
    Object.defineProperty(Vg2, "__esModule", {
        value: !0
    });
    Vg2.W3CTraceContextPropagator = Vg2.parseTraceParent = Vg2.TRACE_STATE_HEADER = Vg2.TRACE_PARENT_HEADER = void 0;
    var HT1 = JQ(),
        a76 = z31(),
        s76 = LY0();
    Vg2.TRACE_PARENT_HEADER = "traceparent";
    Vg2.TRACE_STATE_HEADER = "tracestate";
    var r76 = "00",
        o76 = "(?!ff)[\\da-f]{2}",
        t76 = "(?![0]{32})[\\da-f]{32}",
        e76 = "(?![0]{16})[\\da-f]{16}",
        AZ6 = "[\\da-f]{2}",
        BZ6 = new RegExp(`^\\s?(${o76})-(${t76})-(${e76})-(${AZ6})(-.*)?\\s?$`);

    function Jg2(A) {
        let B = BZ6.exec(A);
        if (!B) return null;
        if (B[1] === "00" && B[5]) return null;
        return {
            traceId: B[2],
            spanId: B[3],
            traceFlags: parseInt(B[4], 16)
        }
    }
    Vg2.parseTraceParent = Jg2;
    class Xg2 {
        inject(A, B, Q) {
            let Z = HT1.trace.getSpanContext(A);
            if (!Z || a76.isTracingSuppressed(A) || !HT1.isSpanContextValid(Z)) return;
            let D = `${r76}-${Z.traceId}-${Z.spanId}-0${Number(Z.traceFlags||HT1.TraceFlags.NONE).toString(16)}`;
            if (Q.set(B, Vg2.TRACE_PARENT_HEADER, D), Z.traceState) Q.set(B, Vg2.TRACE_STATE_HEADER, Z.traceState.serialize())
        }
        extract(A, B, Q) {
            let Z = Q.get(B, Vg2.TRACE_PARENT_HEADER);
            if (!Z) return A;
            let D = Array.isArray(Z) ? Z[0] : Z;
            if (typeof D !== "string") return A;
            let G = Jg2(D);
            if (!G) return A;
            G.isRemote = !0;
            let F = Q.get(B, Vg2.TRACE_STATE_HEADER);
            if (F) {
                let I = Array.isArray(F) ? F.join(",") : F;
                G.traceState = new s76.TraceState(typeof I === "string" ? I : void 0)
            }
            return HT1.trace.setSpanContext(A, G)
        }
        fields() {
            return [Vg2.TRACE_PARENT_HEADER, Vg2.TRACE_STATE_HEADER]
        }
    }
    Vg2.W3CTraceContextPropagator = Xg2
});