var iu2 = E((lu2) => {
    Object.defineProperty(lu2, "__esModule", {
        value: !0
    });
    lu2.InMemoryMetricExporter = void 0;
    var du2 = b3();
    class cu2 {
        _shutdown = !1;
        _aggregationTemporality;
        _metrics = [];
        constructor(A) {
            this._aggregationTemporality = A
        }
        export (A, B) {
            if (this._shutdown) {
                setTimeout(() => B({
                    code: du2.ExportResultCode.FAILED
                }), 0);
                return
            }
            this._metrics.push(A), setTimeout(() => B({
                code: du2.ExportResultCode.SUCCESS
            }), 0)
        }
        getMetrics() {
            return this._metrics
        }
        forceFlush() {
            return Promise.resolve()
        }
        reset() {
            this._metrics = []
        }
        selectAggregationTemporality(A) {
            return this._aggregationTemporality
        }
        shutdown() {
            return this._shutdown = !0, Promise.resolve()
        }
    }
    lu2.InMemoryMetricExporter = cu2
});