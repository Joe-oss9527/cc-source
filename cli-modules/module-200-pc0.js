var pc0 = E((lc0) => {
    Object.defineProperty(lc0, "__esModule", {
        value: !0
    });
    var nf = jQ(),
        af = EA(),
        dc0 = "CaptureConsole",
        r$9 = (A = {}) => {
            let B = A.levels || af.CONSOLE_LEVELS;
            return {
                name: dc0,
                setupOnce() {},
                setup(Q) {
                    if (!("console" in af.GLOBAL_OBJ)) return;
                    af.addConsoleInstrumentationHandler(({
                        args: Z,
                        level: D
                    }) => {
                        if (nf.getClient() !== Q || !B.includes(D)) return;
                        t$9(Z, D)
                    })
                }
            }
        },
        cc0 = nf.defineIntegration(r$9),
        o$9 = nf.convertIntegrationFnToClass(dc0, cc0);

    function t$9(A, B) {
        let Q = {
            level: af.severityLevelFromString(B),
            extra: {
                arguments: A
            }
        };
        nf.withScope((Z) => {
            if (Z.addEventProcessor((F) => {
                    return F.logger = "console", af.addExceptionMechanism(F, {
                        handled: !1,
                        type: "console"
                    }), F
                }), B === "assert" && A[0] === !1) {
                let F = `Assertion failed: ${af.safeJoin(A.slice(1)," ")||"console.assert"}`;
                Z.setExtra("arguments", A.slice(1)), nf.captureMessage(F, Q);
                return
            }
            let D = A.find((F) => F instanceof Error);
            if (B === "error" && D) {
                nf.captureException(D, Q);
                return
            }
            let G = af.safeJoin(A, " ");
            nf.captureMessage(G, Q)
        })
    }
    lc0.CaptureConsole = o$9;
    lc0.captureConsoleIntegration = cc0
});