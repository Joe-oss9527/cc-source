var wx0 = E((Ux0) => {
    Object.defineProperty(Ux0, "__esModule", {
        value: !0
    });
    var j29 = rq(),
        y29 = tU(),
        Vx0 = zd1(),
        Kx0 = qd1(),
        Cx0 = Od1(),
        Hx0 = Sd1(),
        zx0 = kd1(),
        Ex0 = xd1(),
        bd1 = vd1();

    function k29(A, B) {
        switch (A) {
            case "console":
                return Vx0.addConsoleInstrumentationHandler(B);
            case "dom":
                return Kx0.addClickKeypressInstrumentationHandler(B);
            case "xhr":
                return bd1.addXhrInstrumentationHandler(B);
            case "fetch":
                return Cx0.addFetchInstrumentationHandler(B);
            case "history":
                return Ex0.addHistoryInstrumentationHandler(B);
            case "error":
                return Hx0.addGlobalErrorInstrumentationHandler(B);
            case "unhandledrejection":
                return zx0.addGlobalUnhandledRejectionInstrumentationHandler(B);
            default:
                j29.DEBUG_BUILD && y29.logger.warn("unknown instrumentation type:", A)
        }
    }
    Ux0.addConsoleInstrumentationHandler = Vx0.addConsoleInstrumentationHandler;
    Ux0.addClickKeypressInstrumentationHandler = Kx0.addClickKeypressInstrumentationHandler;
    Ux0.addFetchInstrumentationHandler = Cx0.addFetchInstrumentationHandler;
    Ux0.addGlobalErrorInstrumentationHandler = Hx0.addGlobalErrorInstrumentationHandler;
    Ux0.addGlobalUnhandledRejectionInstrumentationHandler = zx0.addGlobalUnhandledRejectionInstrumentationHandler;
    Ux0.addHistoryInstrumentationHandler = Ex0.addHistoryInstrumentationHandler;
    Ux0.SENTRY_XHR_DATA_KEY = bd1.SENTRY_XHR_DATA_KEY;
    Ux0.addXhrInstrumentationHandler = bd1.addXhrInstrumentationHandler;
    Ux0.addInstrumentationHandler = k29
});