var SJ1 = E((kb0) => {
    Object.defineProperty(kb0, "__esModule", {
        value: !0
    });
    var qc1 = EA(),
        EZ9 = vG(),
        UZ9 = PJ1(),
        yb0 = !1;

    function wZ9() {
        if (yb0) return;
        yb0 = !0, qc1.addGlobalErrorInstrumentationHandler(Nc1), qc1.addGlobalUnhandledRejectionInstrumentationHandler(Nc1)
    }

    function Nc1() {
        let A = UZ9.getActiveTransaction();
        if (A) EZ9.DEBUG_BUILD && qc1.logger.log("[Tracing] Transaction: internal_error -> Global error occured"), A.setStatus("internal_error")
    }
    Nc1.tag = "sentry_tracingErrorCallback";
    kb0.registerErrorInstrumentation = wZ9
});