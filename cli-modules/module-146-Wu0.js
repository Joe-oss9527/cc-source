var Wu0 = E((Yu0) => {
    Object.defineProperty(Yu0, "__esModule", {
        value: !0
    });
    var UV9 = ml(),
        wV9 = dl(),
        $V9 = vf(),
        qV9 = cl(),
        NV9 = (A, B = {}) => {
            let Q = wV9.initMetric("CLS", 0),
                Z, D = 0,
                G = [],
                F = (Y) => {
                    Y.forEach((W) => {
                        if (!W.hadRecentInput) {
                            let J = G[0],
                                X = G[G.length - 1];
                            if (D && G.length !== 0 && W.startTime - X.startTime < 1000 && W.startTime - J.startTime < 5000) D += W.value, G.push(W);
                            else D = W.value, G = [W];
                            if (D > Q.value) {
                                if (Q.value = D, Q.entries = G, Z) Z()
                            }
                        }
                    })
                },
                I = $V9.observe("layout-shift", F);
            if (I) {
                Z = UV9.bindReporter(A, Q, B.reportAllChanges);
                let Y = () => {
                    F(I.takeRecords()), Z(!0)
                };
                return qV9.onHidden(Y), Y
            }
            return
        };
    Yu0.onCLS = NV9
});