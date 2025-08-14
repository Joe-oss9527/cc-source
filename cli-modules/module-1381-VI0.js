var VI0 = E((_O2) => {
    Object.defineProperty(_O2, "__esModule", {
        value: !0
    });
    _O2.createNoopMeter = _O2.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = _O2.NOOP_OBSERVABLE_GAUGE_METRIC = _O2.NOOP_OBSERVABLE_COUNTER_METRIC = _O2.NOOP_UP_DOWN_COUNTER_METRIC = _O2.NOOP_HISTOGRAM_METRIC = _O2.NOOP_GAUGE_METRIC = _O2.NOOP_COUNTER_METRIC = _O2.NOOP_METER = _O2.NoopObservableUpDownCounterMetric = _O2.NoopObservableGaugeMetric = _O2.NoopObservableCounterMetric = _O2.NoopObservableMetric = _O2.NoopHistogramMetric = _O2.NoopGaugeMetric = _O2.NoopUpDownCounterMetric = _O2.NoopCounterMetric = _O2.NoopMetric = _O2.NoopMeter = void 0;
    class DI0 {
        constructor() {}
        createGauge(A, B) {
            return _O2.NOOP_GAUGE_METRIC
        }
        createHistogram(A, B) {
            return _O2.NOOP_HISTOGRAM_METRIC
        }
        createCounter(A, B) {
            return _O2.NOOP_COUNTER_METRIC
        }
        createUpDownCounter(A, B) {
            return _O2.NOOP_UP_DOWN_COUNTER_METRIC
        }
        createObservableGauge(A, B) {
            return _O2.NOOP_OBSERVABLE_GAUGE_METRIC
        }
        createObservableCounter(A, B) {
            return _O2.NOOP_OBSERVABLE_COUNTER_METRIC
        }
        createObservableUpDownCounter(A, B) {
            return _O2.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC
        }
        addBatchObservableCallback(A, B) {}
        removeBatchObservableCallback(A) {}
    }
    _O2.NoopMeter = DI0;
    class At {}
    _O2.NoopMetric = At;
    class GI0 extends At {
        add(A, B) {}
    }
    _O2.NoopCounterMetric = GI0;
    class FI0 extends At {
        add(A, B) {}
    }
    _O2.NoopUpDownCounterMetric = FI0;
    class II0 extends At {
        record(A, B) {}
    }
    _O2.NoopGaugeMetric = II0;
    class YI0 extends At {
        record(A, B) {}
    }
    _O2.NoopHistogramMetric = YI0;
    class X31 {
        addCallback(A) {}
        removeCallback(A) {}
    }
    _O2.NoopObservableMetric = X31;
    class WI0 extends X31 {}
    _O2.NoopObservableCounterMetric = WI0;
    class JI0 extends X31 {}
    _O2.NoopObservableGaugeMetric = JI0;
    class XI0 extends X31 {}
    _O2.NoopObservableUpDownCounterMetric = XI0;
    _O2.NOOP_METER = new DI0;
    _O2.NOOP_COUNTER_METRIC = new GI0;
    _O2.NOOP_GAUGE_METRIC = new II0;
    _O2.NOOP_HISTOGRAM_METRIC = new YI0;
    _O2.NOOP_UP_DOWN_COUNTER_METRIC = new FI0;
    _O2.NOOP_OBSERVABLE_COUNTER_METRIC = new WI0;
    _O2.NOOP_OBSERVABLE_GAUGE_METRIC = new JI0;
    _O2.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = new XI0;

    function go4() {
        return _O2.NOOP_METER
    }
    _O2.createNoopMeter = go4
});