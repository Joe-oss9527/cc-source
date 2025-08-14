var xc2 = E((kc2) => {
    Object.defineProperty(kc2, "__esModule", {
        value: !0
    });
    kc2.MeterProviderSharedState = void 0;
    var OF6 = A$(),
        TF6 = Xd2(),
        PF6 = jc2(),
        SF6 = L31();
    class yc2 {
        resource;
        viewRegistry = new TF6.ViewRegistry;
        metricCollectors = [];
        meterSharedStates = new Map;
        constructor(A) {
            this.resource = A
        }
        getMeterSharedState(A) {
            let B = OF6.instrumentationScopeId(A),
                Q = this.meterSharedStates.get(B);
            if (Q == null) Q = new PF6.MeterSharedState(this, A), this.meterSharedStates.set(B, Q);
            return Q
        }
        selectAggregations(A) {
            let B = [];
            for (let Q of this.metricCollectors) B.push([Q, SF6.toAggregation(Q.selectAggregation(A))]);
            return B
        }
    }
    kc2.MeterProviderSharedState = yc2
});