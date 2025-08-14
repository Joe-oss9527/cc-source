var z31 = E((Yj2) => {
    Object.defineProperty(Yj2, "__esModule", {
        value: !0
    });
    Yj2.isTracingSuppressed = Yj2.unsuppressTracing = Yj2.suppressTracing = void 0;
    var i16 = JQ(),
        WY0 = i16.createContextKey("OpenTelemetry SDK Context Key SUPPRESS_TRACING");

    function n16(A) {
        return A.setValue(WY0, !0)
    }
    Yj2.suppressTracing = n16;

    function a16(A) {
        return A.deleteValue(WY0)
    }
    Yj2.unsuppressTracing = a16;

    function s16(A) {
        return A.getValue(WY0) === !0
    }
    Yj2.isTracingSuppressed = s16
});