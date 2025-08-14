var kd1 = E((Fx0) => {
    Object.defineProperty(Fx0, "__esModule", {
        value: !0
    });
    var jd1 = _W(),
        yd1 = YO(),
        ZJ1 = null;

    function V29(A) {
        yd1.addHandler("unhandledrejection", A), yd1.maybeInstrument("unhandledrejection", K29)
    }

    function K29() {
        ZJ1 = jd1.GLOBAL_OBJ.onunhandledrejection, jd1.GLOBAL_OBJ.onunhandledrejection = function(A) {
            let B = A;
            if (yd1.triggerHandlers("unhandledrejection", B), ZJ1 && !ZJ1.__SENTRY_LOADER__) return ZJ1.apply(this, arguments);
            return !0
        }, jd1.GLOBAL_OBJ.onunhandledrejection.__SENTRY_INSTRUMENTED__ = !0
    }
    Fx0.addGlobalUnhandledRejectionInstrumentationHandler = V29
});