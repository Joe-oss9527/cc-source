var Sd1 = E((Gx0) => {
    Object.defineProperty(Gx0, "__esModule", {
        value: !0
    });
    var Td1 = _W(),
        Pd1 = YO(),
        QJ1 = null;

    function W29(A) {
        Pd1.addHandler("error", A), Pd1.maybeInstrument("error", J29)
    }

    function J29() {
        QJ1 = Td1.GLOBAL_OBJ.onerror, Td1.GLOBAL_OBJ.onerror = function(A, B, Q, Z, D) {
            let G = {
                column: Z,
                error: D,
                line: Q,
                msg: A,
                url: B
            };
            if (Pd1.triggerHandlers("error", G), QJ1 && !QJ1.__SENTRY_LOADER__) return QJ1.apply(this, arguments);
            return !1
        }, Td1.GLOBAL_OBJ.onerror.__SENTRY_INSTRUMENTED__ = !0
    }
    Gx0.addGlobalErrorInstrumentationHandler = W29
});