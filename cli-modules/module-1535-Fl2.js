var Fl2 = E((Dl2) => {
    Object.defineProperty(Dl2, "__esModule", {
        value: !0
    });
    Dl2.MeterProvider = void 0;
    var bT1 = JQ(),
        hF6 = yT1(),
        gF6 = xc2(),
        uF6 = hc2(),
        mF6 = Ql2();
    class Zl2 {
        _sharedState;
        _shutdown = !1;
        constructor(A) {
            if (this._sharedState = new gF6.MeterProviderSharedState(A?.resource ?? hF6.defaultResource()), A?.views != null && A.views.length > 0)
                for (let B of A.views) this._sharedState.viewRegistry.addView(new mF6.View(B));
            if (A?.readers != null && A.readers.length > 0)
                for (let B of A.readers) {
                    let Q = new uF6.MetricCollector(this._sharedState, B);
                    B.setMetricProducer(Q), this._sharedState.metricCollectors.push(Q)
                }
        }
        getMeter(A, B = "", Q = {}) {
            if (this._shutdown) return bT1.diag.warn("A shutdown MeterProvider cannot provide a Meter"), bT1.createNoopMeter();
            return this._sharedState.getMeterSharedState({
                name: A,
                version: B,
                schemaUrl: Q.schemaUrl
            }).meter
        }
        async shutdown(A) {
            if (this._shutdown) {
                bT1.diag.warn("shutdown may only be called once per MeterProvider");
                return
            }
            this._shutdown = !0, await Promise.all(this._sharedState.metricCollectors.map((B) => {
                return B.shutdown(A)
            }))
        }
        async forceFlush(A) {
            if (this._shutdown) {
                bT1.diag.warn("invalid attempt to force flush after MeterProvider shutdown");
                return
            }
            await Promise.all(this._sharedState.metricCollectors.map((B) => {
                return B.forceFlush(A)
            }))
        }
    }
    Dl2.MeterProvider = Zl2
});