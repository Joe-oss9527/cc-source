var Mu0 = E((Lu0) => {
    Object.defineProperty(Lu0, "__esModule", {
        value: !0
    });
    var sV9 = uK(),
        rV9 = ml(),
        oV9 = JX1(),
        tV9 = KX1(),
        eV9 = dl(),
        AK9 = vf(),
        BK9 = cl(),
        Nu0 = {},
        QK9 = (A) => {
            let B = tV9.getVisibilityWatcher(),
                Q = eV9.initMetric("LCP"),
                Z, D = (F) => {
                    let I = F[F.length - 1];
                    if (I) {
                        let Y = Math.max(I.startTime - oV9.getActivationStart(), 0);
                        if (Y < B.firstHiddenTime) Q.value = Y, Q.entries = [I], Z()
                    }
                },
                G = AK9.observe("largest-contentful-paint", D);
            if (G) {
                Z = rV9.bindReporter(A, Q);
                let F = () => {
                    if (!Nu0[Q.id]) D(G.takeRecords()), G.disconnect(), Nu0[Q.id] = !0, Z(!0)
                };
                return ["keydown", "click"].forEach((I) => {
                    if (sV9.WINDOW.document) addEventListener(I, F, {
                        once: !0,
                        capture: !0
                    })
                }), BK9.onHidden(F, !0), F
            }
            return
        };
    Lu0.onLCP = QK9
});