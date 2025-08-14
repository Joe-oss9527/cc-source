var rc0 = E((sc0) => {
    Object.defineProperty(sc0, "__esModule", {
        value: !0
    });
    var ic0 = jQ(),
        Bq9 = EA(),
        nc0 = "Debug",
        Qq9 = (A = {}) => {
            let B = {
                debugger: !1,
                stringify: !1,
                ...A
            };
            return {
                name: nc0,
                setupOnce() {},
                setup(Q) {
                    if (!Q.on) return;
                    Q.on("beforeSendEvent", (Z, D) => {
                        if (B.debugger) debugger;
                        Bq9.consoleSandbox(() => {
                            if (B.stringify) {
                                if (console.log(JSON.stringify(Z, null, 2)), D && Object.keys(D).length) console.log(JSON.stringify(D, null, 2))
                            } else if (console.log(Z), D && Object.keys(D).length) console.log(D)
                        })
                    })
                }
            }
        },
        ac0 = ic0.defineIntegration(Qq9),
        Zq9 = ic0.convertIntegrationFnToClass(nc0, ac0);
    sc0.Debug = Zq9;
    sc0.debugIntegration = ac0
});