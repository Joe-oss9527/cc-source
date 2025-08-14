var $c2 = E((Uc2) => {
    Object.defineProperty(Uc2, "__esModule", {
        value: !0
    });
    Uc2.SyncMetricStorage = void 0;
    var FF6 = nY0(),
        IF6 = rY0(),
        YF6 = oY0();
    class Ec2 extends FF6.MetricStorage {
        _attributesProcessor;
        _aggregationCardinalityLimit;
        _deltaMetricStorage;
        _temporalMetricStorage;
        constructor(A, B, Q, Z, D) {
            super(A);
            this._attributesProcessor = Q, this._aggregationCardinalityLimit = D, this._deltaMetricStorage = new IF6.DeltaMetricProcessor(B, this._aggregationCardinalityLimit), this._temporalMetricStorage = new YF6.TemporalMetricProcessor(B, Z)
        }
        record(A, B, Q, Z) {
            B = this._attributesProcessor.process(B, Q), this._deltaMetricStorage.record(A, B, Q, Z)
        }
        collect(A, B) {
            let Q = this._deltaMetricStorage.collect();
            return this._temporalMetricStorage.buildMetrics(A, this._instrumentDescriptor, Q, B)
        }
    }
    Uc2.SyncMetricStorage = Ec2
});