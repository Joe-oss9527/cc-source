var RAB = E((LAB) => {
    Object.defineProperty(LAB, "__esModule", {
        value: !0
    });
    LAB.BatchLogRecordProcessorBase = void 0;
    var NS1 = b3(),
        zN6 = JQ(),
        jP = b3();
    class NAB {
        _exporter;
        _maxExportBatchSize;
        _maxQueueSize;
        _scheduledDelayMillis;
        _exportTimeoutMillis;
        _finishedLogRecords = [];
        _timer;
        _shutdownOnce;
        constructor(A, B) {
            if (this._exporter = A, this._maxExportBatchSize = B?.maxExportBatchSize ?? NS1.getNumberFromEnv("OTEL_BLRP_MAX_EXPORT_BATCH_SIZE") ?? 512, this._maxQueueSize = B?.maxQueueSize ?? NS1.getNumberFromEnv("OTEL_BLRP_MAX_QUEUE_SIZE") ?? 2048, this._scheduledDelayMillis = B?.scheduledDelayMillis ?? NS1.getNumberFromEnv("OTEL_BLRP_SCHEDULE_DELAY") ?? 5000, this._exportTimeoutMillis = B?.exportTimeoutMillis ?? NS1.getNumberFromEnv("OTEL_BLRP_EXPORT_TIMEOUT") ?? 30000, this._shutdownOnce = new jP.BindOnceFuture(this._shutdown, this), this._maxExportBatchSize > this._maxQueueSize) zN6.diag.warn("BatchLogRecordProcessor: maxExportBatchSize must be smaller or equal to maxQueueSize, setting maxExportBatchSize to match maxQueueSize"), this._maxExportBatchSize = this._maxQueueSize
        }
        onEmit(A) {
            if (this._shutdownOnce.isCalled) return;
            this._addToBuffer(A)
        }
        forceFlush() {
            if (this._shutdownOnce.isCalled) return this._shutdownOnce.promise;
            return this._flushAll()
        }
        shutdown() {
            return this._shutdownOnce.call()
        }
        async _shutdown() {
            this.onShutdown(), await this._flushAll(), await this._exporter.shutdown()
        }
        _addToBuffer(A) {
            if (this._finishedLogRecords.length >= this._maxQueueSize) return;
            this._finishedLogRecords.push(A), this._maybeStartTimer()
        }
        _flushAll() {
            return new Promise((A, B) => {
                let Q = [],
                    Z = Math.ceil(this._finishedLogRecords.length / this._maxExportBatchSize);
                for (let D = 0; D < Z; D++) Q.push(this._flushOneBatch());
                Promise.all(Q).then(() => {
                    A()
                }).catch(B)
            })
        }
        _flushOneBatch() {
            if (this._clearTimer(), this._finishedLogRecords.length === 0) return Promise.resolve();
            return new Promise((A, B) => {
                jP.callWithTimeout(this._export(this._finishedLogRecords.splice(0, this._maxExportBatchSize)), this._exportTimeoutMillis).then(() => A()).catch(B)
            })
        }
        _maybeStartTimer() {
            if (this._timer !== void 0) return;
            this._timer = setTimeout(() => {
                this._flushOneBatch().then(() => {
                    if (this._finishedLogRecords.length > 0) this._clearTimer(), this._maybeStartTimer()
                }).catch((A) => {
                    jP.globalErrorHandler(A)
                })
            }, this._scheduledDelayMillis), jP.unrefTimer(this._timer)
        }
        _clearTimer() {
            if (this._timer !== void 0) clearTimeout(this._timer), this._timer = void 0
        }
        _export(A) {
            let B = () => jP.internal._export(this._exporter, A).then((Z) => {
                    if (Z.code !== jP.ExportResultCode.SUCCESS) jP.globalErrorHandler(Z.error ?? new Error(`BatchLogRecordProcessor: log record export failed (status ${Z})`))
                }).catch(jP.globalErrorHandler),
                Q = A.map((Z) => Z.resource).filter((Z) => Z.asyncAttributesPending);
            if (Q.length === 0) return B();
            else return Promise.all(Q.map((Z) => Z.waitForAsyncAttributes?.())).then(B, jP.globalErrorHandler)
        }
    }
    LAB.BatchLogRecordProcessorBase = NAB
});