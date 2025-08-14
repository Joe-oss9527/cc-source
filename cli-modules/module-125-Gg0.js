var Gg0 = E((Dg0) => {
    Object.defineProperty(Dg0, "__esModule", {
        value: !0
    });
    var rh0 = EA(),
        oh0 = vG(),
        th0 = nH(),
        TY9 = QV(),
        rJ1 = n21(),
        eh0 = sh0();

    function oJ1(A, B, Q, Z = {}) {
        let D = th0.getClient(),
            G = th0.getCurrentScope();
        if (D) {
            if (!D.metricsAggregator) {
                oh0.DEBUG_BUILD && rh0.logger.warn("No metrics aggregator enabled. Please add the MetricsAggregator integration to use metrics APIs");
                return
            }
            let {
                unit: F,
                tags: I,
                timestamp: Y
            } = Z, {
                release: W,
                environment: J
            } = D.getOptions(), X = G.getTransaction(), V = {};
            if (W) V.release = W;
            if (J) V.environment = J;
            if (X) V.transaction = TY9.spanToJSON(X).description || "";
            oh0.DEBUG_BUILD && rh0.logger.log(`Adding value of ${Q} to ${A} metric ${B}`), D.metricsAggregator.add(A, B, Q, F, {
                ...V,
                ...I
            }, Y)
        }
    }

    function Ag0(A, B = 1, Q) {
        oJ1(rJ1.COUNTER_METRIC_TYPE, A, B, Q)
    }

    function Bg0(A, B, Q) {
        oJ1(rJ1.DISTRIBUTION_METRIC_TYPE, A, B, Q)
    }

    function Qg0(A, B, Q) {
        oJ1(rJ1.SET_METRIC_TYPE, A, B, Q)
    }

    function Zg0(A, B, Q) {
        oJ1(rJ1.GAUGE_METRIC_TYPE, A, B, Q)
    }
    var PY9 = {
        increment: Ag0,
        distribution: Bg0,
        set: Qg0,
        gauge: Zg0,
        MetricsAggregator: eh0.MetricsAggregator,
        metricsAggregatorIntegration: eh0.metricsAggregatorIntegration
    };
    Dg0.distribution = Bg0;
    Dg0.gauge = Zg0;
    Dg0.increment = Ag0;
    Dg0.metrics = PY9;
    Dg0.set = Qg0
});