var YW0 = E((hl2) => {
    Object.defineProperty(hl2, "__esModule", {
        value: !0
    });
    hl2.OTLPMetricExporterBase = hl2.LowMemoryTemporalitySelector = hl2.DeltaTemporalitySelector = hl2.CumulativeTemporalitySelector = void 0;
    var $I6 = b3(),
        BF = Ax(),
        bl2 = QW0(),
        qI6 = Bm(),
        NI6 = JQ(),
        LI6 = () => BF.AggregationTemporality.CUMULATIVE;
    hl2.CumulativeTemporalitySelector = LI6;
    var MI6 = (A) => {
        switch (A) {
            case BF.InstrumentType.COUNTER:
            case BF.InstrumentType.OBSERVABLE_COUNTER:
            case BF.InstrumentType.GAUGE:
            case BF.InstrumentType.HISTOGRAM:
            case BF.InstrumentType.OBSERVABLE_GAUGE:
                return BF.AggregationTemporality.DELTA;
            case BF.InstrumentType.UP_DOWN_COUNTER:
            case BF.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER:
                return BF.AggregationTemporality.CUMULATIVE
        }
    };
    hl2.DeltaTemporalitySelector = MI6;
    var RI6 = (A) => {
        switch (A) {
            case BF.InstrumentType.COUNTER:
            case BF.InstrumentType.HISTOGRAM:
                return BF.AggregationTemporality.DELTA;
            case BF.InstrumentType.GAUGE:
            case BF.InstrumentType.UP_DOWN_COUNTER:
            case BF.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER:
            case BF.InstrumentType.OBSERVABLE_COUNTER:
            case BF.InstrumentType.OBSERVABLE_GAUGE:
                return BF.AggregationTemporality.CUMULATIVE
        }
    };
    hl2.LowMemoryTemporalitySelector = RI6;

    function OI6() {
        let A = ($I6.getStringFromEnv("OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE") ?? "cumulative").toLowerCase();
        if (A === "cumulative") return hl2.CumulativeTemporalitySelector;
        if (A === "delta") return hl2.DeltaTemporalitySelector;
        if (A === "lowmemory") return hl2.LowMemoryTemporalitySelector;
        return NI6.diag.warn(`OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE is set to '${A}', but only 'cumulative' and 'delta' are allowed. Using default ('cumulative') instead.`), hl2.CumulativeTemporalitySelector
    }

    function TI6(A) {
        if (A != null) {
            if (A === bl2.AggregationTemporalityPreference.DELTA) return hl2.DeltaTemporalitySelector;
            else if (A === bl2.AggregationTemporalityPreference.LOWMEMORY) return hl2.LowMemoryTemporalitySelector;
            return hl2.CumulativeTemporalitySelector
        }
        return OI6()
    }
    var PI6 = Object.freeze({
        type: BF.AggregationType.DEFAULT
    });

    function SI6(A) {
        return A?.aggregationPreference ?? (() => PI6)
    }
    class fl2 extends qI6.OTLPExporterBase {
        _aggregationTemporalitySelector;
        _aggregationSelector;
        constructor(A, B) {
            super(A);
            this._aggregationSelector = SI6(B), this._aggregationTemporalitySelector = TI6(B?.temporalityPreference)
        }
        selectAggregation(A) {
            return this._aggregationSelector(A)
        }
        selectAggregationTemporality(A) {
            return this._aggregationTemporalitySelector(A)
        }
    }
    hl2.OTLPMetricExporterBase = fl2
});