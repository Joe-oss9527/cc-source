var xX1 = E((id0) => {
    Object.defineProperty(id0, "__esModule", {
        value: !0
    });
    var _X1 = jQ(),
        HU9 = EA(),
        zU9 = XB1(),
        dd0 = gl1(),
        cd0 = "OnUncaughtException",
        EU9 = (A = {}) => {
            let B = {
                exitEvenIfOtherHandlersAreRegistered: !0,
                ...A
            };
            return {
                name: cd0,
                setupOnce() {},
                setup(Q) {
                    global.process.on("uncaughtException", pd0(Q, B))
                }
            }
        },
        ld0 = _X1.defineIntegration(EU9),
        UU9 = _X1.convertIntegrationFnToClass(cd0, ld0);

    function pd0(A, B) {
        let Z = !1,
            D = !1,
            G = !1,
            F, I = A.getOptions();
        return Object.assign((Y) => {
            let W = dd0.logAndExitProcess;
            if (B.onFatalError) W = B.onFatalError;
            else if (I.onFatalError) W = I.onFatalError;
            let X = global.process.listeners("uncaughtException").reduce((K, C) => {
                    if (C.name === "domainUncaughtExceptionClear" || C.tag && C.tag === "sentry_tracingErrorCallback" || C._errorHandler) return K;
                    else return K + 1
                }, 0) === 0,
                V = B.exitEvenIfOtherHandlersAreRegistered || X;
            if (!Z) {
                if (F = Y, Z = !0, _X1.getClient() === A) _X1.captureException(Y, {
                    originalException: Y,
                    captureContext: {
                        level: "fatal"
                    },
                    mechanism: {
                        handled: !1,
                        type: "onuncaughtexception"
                    }
                });
                if (!G && V) G = !0, W(Y)
            } else if (V) {
                if (G) zU9.DEBUG_BUILD && HU9.logger.warn("uncaught exception after calling fatal error shutdown callback - this is bad! forcing shutdown"), dd0.logAndExitProcess(Y);
                else if (!D) D = !0, setTimeout(() => {
                    if (!G) G = !0, W(F, Y)
                }, 2000)
            }
        }, {
            _errorHandler: !0
        })
    }
    id0.OnUncaughtException = UU9;
    id0.makeErrorHandler = pd0;
    id0.onUncaughtExceptionIntegration = ld0
});