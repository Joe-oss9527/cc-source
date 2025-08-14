var ru2 = E((au2) => {
    Object.defineProperty(au2, "__esModule", {
        value: !0
    });
    au2.ConsoleMetricExporter = void 0;
    var nu2 = b3(),
        KD6 = jY0();
    class _Y0 {
        _shutdown = !1;
        _temporalitySelector;
        constructor(A) {
            this._temporalitySelector = A?.temporalitySelector ?? KD6.DEFAULT_AGGREGATION_TEMPORALITY_SELECTOR
        }
        export (A, B) {
            if (this._shutdown) {
                setImmediate(B, {
                    code: nu2.ExportResultCode.FAILED
                });
                return
            }
            return _Y0._sendMetrics(A, B)
        }
        forceFlush() {
            return Promise.resolve()
        }
        selectAggregationTemporality(A) {
            return this._temporalitySelector(A)
        }
        shutdown() {
            return this._shutdown = !0, Promise.resolve()
        }
        static _sendMetrics(A, B) {
            for (let Q of A.scopeMetrics)
                for (let Z of Q.metrics) console.dir({
                    descriptor: Z.descriptor,
                    dataPointType: Z.dataPointType,
                    dataPoints: Z.dataPoints
                }, {
                    depth: null
                });
            B({
                code: nu2.ExportResultCode.SUCCESS
            })
        }
    }
    au2.ConsoleMetricExporter = _Y0
});