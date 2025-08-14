var Ou0 = E((Ru0) => {
    Object.defineProperty(Ru0, "__esModule", {
        value: !0
    });
    var Cl1 = uK(),
        DK9 = ml(),
        GK9 = JX1(),
        FK9 = AB1(),
        IK9 = dl(),
        Hl1 = (A) => {
            if (!Cl1.WINDOW.document) return;
            if (Cl1.WINDOW.document.prerendering) addEventListener("prerenderingchange", () => Hl1(A), !0);
            else if (Cl1.WINDOW.document.readyState !== "complete") addEventListener("load", () => Hl1(A), !0);
            else setTimeout(A, 0)
        },
        YK9 = (A, B) => {
            B = B || {};
            let Q = IK9.initMetric("TTFB"),
                Z = DK9.bindReporter(A, Q, B.reportAllChanges);
            Hl1(() => {
                let D = FK9.getNavigationEntry();
                if (D) {
                    if (Q.value = Math.max(D.responseStart - GK9.getActivationStart(), 0), Q.value < 0 || Q.value > performance.now()) return;
                    Q.entries = [D], Z(!0)
                }
            })
        };
    Ru0.onTTFB = YK9
});