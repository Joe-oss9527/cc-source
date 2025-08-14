var NI0 = E((WT2) => {
    Object.defineProperty(WT2, "__esModule", {
        value: !0
    });
    WT2.getSpanContext = WT2.setSpanContext = WT2.deleteSpan = WT2.setSpan = WT2.getActiveSpan = WT2.getSpan = void 0;
    var Dt4 = J31(),
        Gt4 = QT1(),
        Ft4 = V31(),
        $I0 = Dt4.createContextKey("OpenTelemetry Context Key SPAN");

    function qI0(A) {
        return A.getValue($I0) || void 0
    }
    WT2.getSpan = qI0;

    function It4() {
        return qI0(Ft4.ContextAPI.getInstance().active())
    }
    WT2.getActiveSpan = It4;

    function YT2(A, B) {
        return A.setValue($I0, B)
    }
    WT2.setSpan = YT2;

    function Yt4(A) {
        return A.deleteValue($I0)
    }
    WT2.deleteSpan = Yt4;

    function Wt4(A, B) {
        return YT2(A, new Gt4.NonRecordingSpan(B))
    }
    WT2.setSpanContext = Wt4;

    function Jt4(A) {
        var B;
        return (B = qI0(A)) === null || B === void 0 ? void 0 : B.spanContext()
    }
    WT2.getSpanContext = Jt4
});