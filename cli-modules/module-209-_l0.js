var _l0 = E((kl0) => {
    Object.defineProperty(kl0, "__esModule", {
        value: !0
    });
    var Sl0 = jQ(),
        jl0 = "SessionTiming",
        vq9 = () => {
            let A = Date.now();
            return {
                name: jl0,
                setupOnce() {},
                processEvent(B) {
                    let Q = Date.now();
                    return {
                        ...B,
                        extra: {
                            ...B.extra,
                            ["session:start"]: A,
                            ["session:duration"]: Q - A,
                            ["session:end"]: Q
                        }
                    }
                }
            }
        },
        yl0 = Sl0.defineIntegration(vq9),
        bq9 = Sl0.convertIntegrationFnToClass(jl0, yl0);
    kl0.SessionTiming = bq9;
    kl0.sessionTimingIntegration = yl0
});