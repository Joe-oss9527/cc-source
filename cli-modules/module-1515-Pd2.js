var Pd2 = E((Od2) => {
    Object.defineProperty(Od2, "__esModule", {
        value: !0
    });
    Od2.Meter = void 0;
    var ou = T31(),
        tu = kT1(),
        eu = r_();
    class Rd2 {
        _meterSharedState;
        constructor(A) {
            this._meterSharedState = A
        }
        createGauge(A, B) {
            let Q = ou.createInstrumentDescriptor(A, eu.InstrumentType.GAUGE, B),
                Z = this._meterSharedState.registerMetricStorage(Q);
            return new tu.GaugeInstrument(Z, Q)
        }
        createHistogram(A, B) {
            let Q = ou.createInstrumentDescriptor(A, eu.InstrumentType.HISTOGRAM, B),
                Z = this._meterSharedState.registerMetricStorage(Q);
            return new tu.HistogramInstrument(Z, Q)
        }
        createCounter(A, B) {
            let Q = ou.createInstrumentDescriptor(A, eu.InstrumentType.COUNTER, B),
                Z = this._meterSharedState.registerMetricStorage(Q);
            return new tu.CounterInstrument(Z, Q)
        }
        createUpDownCounter(A, B) {
            let Q = ou.createInstrumentDescriptor(A, eu.InstrumentType.UP_DOWN_COUNTER, B),
                Z = this._meterSharedState.registerMetricStorage(Q);
            return new tu.UpDownCounterInstrument(Z, Q)
        }
        createObservableGauge(A, B) {
            let Q = ou.createInstrumentDescriptor(A, eu.InstrumentType.OBSERVABLE_GAUGE, B),
                Z = this._meterSharedState.registerAsyncMetricStorage(Q);
            return new tu.ObservableGaugeInstrument(Q, Z, this._meterSharedState.observableRegistry)
        }
        createObservableCounter(A, B) {
            let Q = ou.createInstrumentDescriptor(A, eu.InstrumentType.OBSERVABLE_COUNTER, B),
                Z = this._meterSharedState.registerAsyncMetricStorage(Q);
            return new tu.ObservableCounterInstrument(Q, Z, this._meterSharedState.observableRegistry)
        }
        createObservableUpDownCounter(A, B) {
            let Q = ou.createInstrumentDescriptor(A, eu.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER, B),
                Z = this._meterSharedState.registerAsyncMetricStorage(Q);
            return new tu.ObservableUpDownCounterInstrument(Q, Z, this._meterSharedState.observableRegistry)
        }
        addBatchObservableCallback(A, B) {
            this._meterSharedState.observableRegistry.addBatchCallback(A, B)
        }
        removeBatchObservableCallback(A, B) {
            this._meterSharedState.observableRegistry.removeBatchCallback(A, B)
        }
    }
    Od2.Meter = Rd2
});