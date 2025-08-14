var RI0 = E((UT2) => {
    Object.defineProperty(UT2, "__esModule", {
        value: !0
    });
    UT2.NoopTracer = void 0;
    var Mt4 = V31(),
        zT2 = NI0(),
        LI0 = QT1(),
        Rt4 = ZT1(),
        MI0 = Mt4.ContextAPI.getInstance();
    class ET2 {
        startSpan(A, B, Q = MI0.active()) {
            if (Boolean(B === null || B === void 0 ? void 0 : B.root)) return new LI0.NonRecordingSpan;
            let D = Q && zT2.getSpanContext(Q);
            if (Ot4(D) && Rt4.isSpanContextValid(D)) return new LI0.NonRecordingSpan(D);
            else return new LI0.NonRecordingSpan
        }
        startActiveSpan(A, B, Q, Z) {
            let D, G, F;
            if (arguments.length < 2) return;
            else if (arguments.length === 2) F = B;
            else if (arguments.length === 3) D = B, F = Q;
            else D = B, G = Q, F = Z;
            let I = G !== null && G !== void 0 ? G : MI0.active(),
                Y = this.startSpan(A, D, I),
                W = zT2.setSpan(I, Y);
            return MI0.with(W, F, void 0, Y)
        }
    }
    UT2.NoopTracer = ET2;

    function Ot4(A) {
        return typeof A === "object" && typeof A.spanId === "string" && typeof A.traceId === "string" && typeof A.traceFlags === "number"
    }
});