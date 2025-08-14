var hu = E((EO2) => {
    Object.defineProperty(EO2, "__esModule", {
        value: !0
    });
    EO2.DiagAPI = void 0;
    var To4 = XO2(),
        Po4 = HO2(),
        zO2 = tO1(),
        eO1 = fu(),
        So4 = "diag";
    class BI0 {
        constructor() {
            function A(Z) {
                return function(...D) {
                    let G = eO1.getGlobal("diag");
                    if (!G) return;
                    return G[Z](...D)
                }
            }
            let B = this,
                Q = (Z, D = {
                    logLevel: zO2.DiagLogLevel.INFO
                }) => {
                    var G, F, I;
                    if (Z === B) {
                        let J = new Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
                        return B.error((G = J.stack) !== null && G !== void 0 ? G : J.message), !1
                    }
                    if (typeof D === "number") D = {
                        logLevel: D
                    };
                    let Y = eO1.getGlobal("diag"),
                        W = Po4.createLogLevelDiagLogger((F = D.logLevel) !== null && F !== void 0 ? F : zO2.DiagLogLevel.INFO, Z);
                    if (Y && !D.suppressOverrideMessage) {
                        let J = (I = new Error().stack) !== null && I !== void 0 ? I : "<failed to generate stacktrace>";
                        Y.warn(`Current logger will be overwritten from ${J}`), W.warn(`Current logger will overwrite one already registered from ${J}`)
                    }
                    return eO1.registerGlobal("diag", W, B, !0)
                };
            B.setLogger = Q, B.disable = () => {
                eO1.unregisterGlobal(So4, B)
            }, B.createComponentLogger = (Z) => {
                return new To4.DiagComponentLogger(Z)
            }, B.verbose = A("verbose"), B.debug = A("debug"), B.info = A("info"), B.warn = A("warn"), B.error = A("error")
        }
        static instance() {
            if (!this._instance) this._instance = new BI0;
            return this._instance
        }
    }
    EO2.DiagAPI = BI0
});