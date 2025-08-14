var vf = E((Gu0) => {
    Object.defineProperty(Gu0, "__esModule", {
        value: !0
    });
    var CV9 = (A, B, Q) => {
        try {
            if (PerformanceObserver.supportedEntryTypes.includes(A)) {
                let Z = new PerformanceObserver((D) => {
                    B(D.getEntries())
                });
                return Z.observe(Object.assign({
                    type: A,
                    buffered: !0
                }, Q || {})), Z
            }
        } catch (Z) {}
        return
    };
    Gu0.observe = CV9
});