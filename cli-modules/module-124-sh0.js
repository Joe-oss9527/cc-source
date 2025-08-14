var sh0 = E((ah0) => {
    Object.defineProperty(ah0, "__esModule", {
        value: !0
    });
    var ph0 = KO(),
        NY9 = lh0(),
        ih0 = "MetricsAggregator",
        LY9 = () => {
            return {
                name: ih0,
                setupOnce() {},
                setup(A) {
                    A.metricsAggregator = new NY9.BrowserMetricsAggregator(A)
                }
            }
        },
        nh0 = ph0.defineIntegration(LY9),
        MY9 = ph0.convertIntegrationFnToClass(ih0, nh0);
    ah0.MetricsAggregator = MY9;
    ah0.metricsAggregatorIntegration = nh0
});