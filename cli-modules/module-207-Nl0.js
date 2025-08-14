var Nl0 = E((ql0) => {
    Object.defineProperty(ql0, "__esModule", {
        value: !0
    });
    var HB1 = jQ(),
        Ul0 = EA(),
        Oq9 = Ul0.GLOBAL_OBJ,
        wl0 = "ReportingObserver",
        El0 = new WeakMap,
        Tq9 = (A = {}) => {
            let B = A.types || ["crash", "deprecation", "intervention"];

            function Q(Z) {
                if (!El0.has(HB1.getClient())) return;
                for (let D of Z) HB1.withScope((G) => {
                    G.setExtra("url", D.url);
                    let F = `ReportingObserver [${D.type}]`,
                        I = "No details available";
                    if (D.body) {
                        let Y = {};
                        for (let W in D.body) Y[W] = D.body[W];
                        if (G.setExtra("body", Y), D.type === "crash") {
                            let W = D.body;
                            I = [W.crashId || "", W.reason || ""].join(" ").trim() || I
                        } else I = D.body.message || I
                    }
                    HB1.captureMessage(`${F}: ${I}`)
                })
            }
            return {
                name: wl0,
                setupOnce() {
                    if (!Ul0.supportsReportingObserver()) return;
                    new Oq9.ReportingObserver(Q, {
                        buffered: !0,
                        types: B
                    }).observe()
                },
                setup(Z) {
                    El0.set(Z, !0)
                }
            }
        },
        $l0 = HB1.defineIntegration(Tq9),
        Pq9 = HB1.convertIntegrationFnToClass(wl0, $l0);
    ql0.ReportingObserver = Pq9;
    ql0.reportingObserverIntegration = $l0
});