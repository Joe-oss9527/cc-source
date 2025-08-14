var Kp0 = E((Vp0) => {
    Object.defineProperty(Vp0, "__esModule", {
        value: !0
    });
    var Wp0 = jQ(),
        Jp0 = iX1(),
        Xp0 = "Automatic instrumentation of CronJob only supports crontab string";

    function fN9(A, B) {
        let Q = !1;
        return new Proxy(A, {
            construct(Z, D) {
                let [G, F, I, Y, W, ...J] = D;
                if (typeof G !== "string") throw new Error(Xp0);
                if (Q) throw new Error(`A job named '${B}' has already been scheduled`);
                Q = !0;
                let X = Jp0.replaceCronNames(G);

                function V(K, C) {
                    return Wp0.withMonitor(B, () => {
                        return F(K, C)
                    }, {
                        schedule: {
                            type: "crontab",
                            value: X
                        },
                        timezone: W || void 0
                    })
                }
                return new Z(G, V, I, Y, W, ...J)
            },
            get(Z, D) {
                if (D === "from") return (G) => {
                    let {
                        cronTime: F,
                        onTick: I,
                        timeZone: Y
                    } = G;
                    if (typeof F !== "string") throw new Error(Xp0);
                    if (Q) throw new Error(`A job named '${B}' has already been scheduled`);
                    Q = !0;
                    let W = Jp0.replaceCronNames(F);
                    return G.onTick = (J, X) => {
                        return Wp0.withMonitor(B, () => {
                            return I(J, X)
                        }, {
                            schedule: {
                                type: "crontab",
                                value: W
                            },
                            timezone: Y || void 0
                        })
                    }, Z.from(G)
                };
                else return Z[D]
            }
        })
    }
    Vp0.instrumentCron = fN9
});