var Up0 = E((Ep0) => {
    Object.defineProperty(Ep0, "__esModule", {
        value: !0
    });
    var cN9 = jQ(),
        lN9 = iX1();

    function pN9(A) {
        return new Proxy(A, {
            get(B, Q) {
                if (Q === "scheduleJob") return new Proxy(B.scheduleJob, {
                    apply(Z, D, G) {
                        let [F, I] = G;
                        if (typeof F !== "string" || typeof I !== "string") throw new Error("Automatic instrumentation of 'node-schedule' requires the first parameter of 'scheduleJob' to be a job name string and the second parameter to be a crontab string");
                        let Y = F,
                            W = I;
                        return cN9.withMonitor(Y, () => {
                            return Z.apply(D, G)
                        }, {
                            schedule: {
                                type: "crontab",
                                value: lN9.replaceCronNames(W)
                            }
                        })
                    }
                });
                return B[Q]
            }
        })
    }
    Ep0.instrumentNodeSchedule = pN9
});