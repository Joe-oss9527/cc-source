var zp0 = E((Hp0) => {
    var {
        _optionalChain: Cp0
    } = EA();
    Object.defineProperty(Hp0, "__esModule", {
        value: !0
    });
    var gN9 = jQ(),
        uN9 = iX1();

    function mN9(A) {
        return new Proxy(A, {
            get(B, Q) {
                if (Q === "schedule" && B.schedule) return new Proxy(B.schedule, {
                    apply(Z, D, G) {
                        let [F, , I] = G;
                        if (!Cp0([I, "optionalAccess", (Y) => Y.name])) throw new Error('Missing "name" for scheduled job. A name is required for Sentry check-in monitoring.');
                        return gN9.withMonitor(I.name, () => {
                            return Z.apply(D, G)
                        }, {
                            schedule: {
                                type: "crontab",
                                value: uN9.replaceCronNames(F)
                            },
                            timezone: Cp0([I, "optionalAccess", (Y) => Y.timezone])
                        })
                    }
                });
                else return B[Q]
            }
        })
    }
    Hp0.instrumentNodeCron = mN9
});