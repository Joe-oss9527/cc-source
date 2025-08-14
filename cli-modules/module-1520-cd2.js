var cd2 = E((md2) => {
    Object.defineProperty(md2, "__esModule", {
        value: !0
    });
    md2.AsyncMetricStorage = void 0;
    var pG6 = nY0(),
        iG6 = rY0(),
        nG6 = oY0(),
        aG6 = P31();
    class ud2 extends pG6.MetricStorage {
        _attributesProcessor;
        _aggregationCardinalityLimit;
        _deltaMetricStorage;
        _temporalMetricStorage;
        constructor(A, B, Q, Z, D) {
            super(A);
            this._attributesProcessor = Q, this._aggregationCardinalityLimit = D, this._deltaMetricStorage = new iG6.DeltaMetricProcessor(B, this._aggregationCardinalityLimit), this._temporalMetricStorage = new nG6.TemporalMetricProcessor(B, Z)
        }
        record(A, B) {
            let Q = new aG6.AttributeHashMap;
            Array.from(A.entries()).forEach(([Z, D]) => {
                Q.set(this._attributesProcessor.process(Z), D)
            }), this._deltaMetricStorage.batchCumulate(Q, B)
        }
        collect(A, B) {
            let Q = this._deltaMetricStorage.collect();
            return this._temporalMetricStorage.buildMetrics(A, this._instrumentDescriptor, Q, B)
        }
    }
    md2.AsyncMetricStorage = ud2
});