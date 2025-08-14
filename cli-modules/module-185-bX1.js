var bX1 = E((od0) => {
    Object.defineProperty(od0, "__esModule", {
        value: !0
    });
    var vX1 = jQ(),
        nd0 = EA(),
        NU9 = gl1(),
        ad0 = "OnUnhandledRejection",
        LU9 = (A = {}) => {
            let B = A.mode || "warn";
            return {
                name: ad0,
                setupOnce() {},
                setup(Q) {
                    global.process.on("unhandledRejection", rd0(Q, {
                        mode: B
                    }))
                }
            }
        },
        sd0 = vX1.defineIntegration(LU9),
        MU9 = vX1.convertIntegrationFnToClass(ad0, sd0);

    function rd0(A, B) {
        return function Q(Z, D) {
            if (vX1.getClient() !== A) return;
            vX1.captureException(Z, {
                originalException: D,
                captureContext: {
                    extra: {
                        unhandledPromiseRejection: !0
                    }
                },
                mechanism: {
                    handled: !1,
                    type: "onunhandledrejection"
                }
            }), RU9(Z, B)
        }
    }

    function RU9(A, B) {
        let Q = "This error originated either by throwing inside of an async function without a catch block, or by rejecting a promise which was not handled with .catch(). The promise rejected with the reason:";
        if (B.mode === "warn") nd0.consoleSandbox(() => {
            console.warn(Q), console.error(A && A.stack ? A.stack : A)
        });
        else if (B.mode === "strict") nd0.consoleSandbox(() => {
            console.warn(Q)
        }), NU9.logAndExitProcess(A)
    }
    od0.OnUnhandledRejection = MU9;
    od0.makeUnhandledPromiseHandler = rd0;
    od0.onUnhandledRejectionIntegration = sd0
});