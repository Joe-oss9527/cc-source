var yY0 = E((vu2) => {
    Object.defineProperty(vu2, "__esModule", {
        value: !0
    });
    vu2.MetricReader = void 0;
    var ku2 = JQ(),
        OT1 = A$(),
        _u2 = jY0();
    class xu2 {
        _shutdown = !1;
        _metricProducers;
        _sdkMetricProducer;
        _aggregationTemporalitySelector;
        _aggregationSelector;
        _cardinalitySelector;
        constructor(A) {
            this._aggregationSelector = A?.aggregationSelector ?? _u2.DEFAULT_AGGREGATION_SELECTOR, this._aggregationTemporalitySelector = A?.aggregationTemporalitySelector ?? _u2.DEFAULT_AGGREGATION_TEMPORALITY_SELECTOR, this._metricProducers = A?.metricProducers ?? [], this._cardinalitySelector = A?.cardinalitySelector
        }
        setMetricProducer(A) {
            if (this._sdkMetricProducer) throw new Error("MetricReader can not be bound to a MeterProvider again.");
            this._sdkMetricProducer = A, this.onInitialized()
        }
        selectAggregation(A) {
            return this._aggregationSelector(A)
        }
        selectAggregationTemporality(A) {
            return this._aggregationTemporalitySelector(A)
        }
        selectCardinalityLimit(A) {
            return this._cardinalitySelector ? this._cardinalitySelector(A) : 2000
        }
        onInitialized() {}
        async collect(A) {
            if (this._sdkMetricProducer === void 0) throw new Error("MetricReader is not bound to a MetricProducer");
            if (this._shutdown) throw new Error("MetricReader is shutdown");
            let [B, ...Q] = await Promise.all([this._sdkMetricProducer.collect({
                timeoutMillis: A?.timeoutMillis
            }), ...this._metricProducers.map((F) => F.collect({
                timeoutMillis: A?.timeoutMillis
            }))]), Z = B.errors.concat(OT1.FlatMap(Q, (F) => F.errors)), D = B.resourceMetrics.resource, G = B.resourceMetrics.scopeMetrics.concat(OT1.FlatMap(Q, (F) => F.resourceMetrics.scopeMetrics));
            return {
                resourceMetrics: {
                    resource: D,
                    scopeMetrics: G
                },
                errors: Z
            }
        }
        async shutdown(A) {
            if (this._shutdown) {
                ku2.diag.error("Cannot call shutdown twice.");
                return
            }
            if (A?.timeoutMillis == null) await this.onShutdown();
            else await OT1.callWithTimeout(this.onShutdown(), A.timeoutMillis);
            this._shutdown = !0
        }
        async forceFlush(A) {
            if (this._shutdown) {
                ku2.diag.warn("Cannot forceFlush on already shutdown MetricReader.");
                return
            }
            if (A?.timeoutMillis == null) {
                await this.onForceFlush();
                return
            }
            await OT1.callWithTimeout(this.onForceFlush(), A.timeoutMillis)
        }
    }
    vu2.MetricReader = xu2
});