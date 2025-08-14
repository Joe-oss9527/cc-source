var hc2 = E((bc2) => {
    Object.defineProperty(bc2, "__esModule", {
        value: !0
    });
    bc2.MetricCollector = void 0;
    var jF6 = b3();
    class vc2 {
        _sharedState;
        _metricReader;
        constructor(A, B) {
            this._sharedState = A, this._metricReader = B
        }
        async collect(A) {
            let B = jF6.millisToHrTime(Date.now()),
                Q = [],
                Z = [],
                D = Array.from(this._sharedState.meterSharedStates.values()).map(async (G) => {
                    let F = await G.collect(this, B, A);
                    if (F?.scopeMetrics != null) Q.push(F.scopeMetrics);
                    if (F?.errors != null) Z.push(...F.errors)
                });
            return await Promise.all(D), {
                resourceMetrics: {
                    resource: this._sharedState.resource,
                    scopeMetrics: Q
                },
                errors: Z
            }
        }
        async forceFlush(A) {
            await this._metricReader.forceFlush(A)
        }
        async shutdown(A) {
            await this._metricReader.shutdown(A)
        }
        selectAggregationTemporality(A) {
            return this._metricReader.selectAggregationTemporality(A)
        }
        selectAggregation(A) {
            return this._metricReader.selectAggregation(A)
        }
        selectCardinalityLimit(A) {
            return this._metricReader.selectCardinalityLimit?.(A) ?? 2000
        }
    }
    bc2.MetricCollector = vc2
});