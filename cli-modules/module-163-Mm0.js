var Mm0 = E((Lm0) => {
    Object.defineProperty(Lm0, "__esModule", {
        value: !0
    });
    var dH9 = Ml1(),
        cH9 = EA();

    function lH9() {
        let A = dH9.lazyLoadedNodePerformanceMonitoringIntegrations.map((B) => {
            try {
                return B()
            } catch (Q) {
                return
            }
        }).filter((B) => !!B);
        if (A.length === 0) cH9.logger.warn("Performance monitoring integrations could not be automatically loaded.");
        return A.filter((B) => !!B.loadDependency())
    }
    Lm0.autoDiscoverNodePerformanceMonitoringIntegrations = lH9
});