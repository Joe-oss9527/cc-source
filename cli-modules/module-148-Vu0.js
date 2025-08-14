var Vu0 = E((Xu0) => {
    Object.defineProperty(Xu0, "__esModule", {
        value: !0
    });
    var SV9 = ml(),
        jV9 = KX1(),
        yV9 = dl(),
        kV9 = vf(),
        _V9 = cl(),
        xV9 = (A) => {
            let B = jV9.getVisibilityWatcher(),
                Q = yV9.initMetric("FID"),
                Z, D = (I) => {
                    if (I.startTime < B.firstHiddenTime) Q.value = I.processingStart - I.startTime, Q.entries.push(I), Z(!0)
                },
                G = (I) => {
                    I.forEach(D)
                },
                F = kV9.observe("first-input", G);
            if (Z = SV9.bindReporter(A, Q), F) _V9.onHidden(() => {
                G(F.takeRecords()), F.disconnect()
            }, !0)
        };
    Xu0.onFID = xV9
});