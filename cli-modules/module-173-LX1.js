var LX1 = E((Ad0) => {
    Object.defineProperty(Ad0, "__esModule", {
        value: !0
    });
    var fz9 = W1("util"),
        NX1 = jQ(),
        om0 = EA(),
        tm0 = "Console",
        hz9 = () => {
            return {
                name: tm0,
                setupOnce() {},
                setup(A) {
                    om0.addConsoleInstrumentationHandler(({
                        args: B,
                        level: Q
                    }) => {
                        if (NX1.getClient() !== A) return;
                        NX1.addBreadcrumb({
                            category: "console",
                            level: om0.severityLevelFromString(Q),
                            message: fz9.format.apply(void 0, B)
                        }, {
                            input: [...B],
                            level: Q
                        })
                    })
                }
            }
        },
        em0 = NX1.defineIntegration(hz9),
        gz9 = NX1.convertIntegrationFnToClass(tm0, em0);
    Ad0.Console = gz9;
    Ad0.consoleIntegration = em0
});