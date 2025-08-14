var zAB = E((CAB) => {
    Object.defineProperty(CAB, "__esModule", {
        value: !0
    });
    CAB.SimpleLogRecordProcessor = void 0;
    var nt = b3();
    class KAB {
        _exporter;
        _shutdownOnce;
        _unresolvedExports;
        constructor(A) {
            this._exporter = A, this._shutdownOnce = new nt.BindOnceFuture(this._shutdown, this), this._unresolvedExports = new Set
        }
        onEmit(A) {
            if (this._shutdownOnce.isCalled) return;
            let B = () => nt.internal._export(this._exporter, [A]).then((Q) => {
                if (Q.code !== nt.ExportResultCode.SUCCESS) nt.globalErrorHandler(Q.error ?? new Error(`SimpleLogRecordProcessor: log record export failed (status ${Q})`))
            }).catch(nt.globalErrorHandler);
            if (A.resource.asyncAttributesPending) {
                let Q = A.resource.waitForAsyncAttributes?.().then(() => {
                    return this._unresolvedExports.delete(Q), B()
                }, nt.globalErrorHandler);
                if (Q != null) this._unresolvedExports.add(Q)
            } else B()
        }
        async forceFlush() {
            await Promise.all(Array.from(this._unresolvedExports))
        }
        shutdown() {
            return this._shutdownOnce.call()
        }
        _shutdown() {
            return this._exporter.shutdown()
        }
    }
    CAB.SimpleLogRecordProcessor = KAB
});