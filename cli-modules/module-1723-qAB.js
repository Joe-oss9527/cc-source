var qAB = E((wAB) => {
    Object.defineProperty(wAB, "__esModule", {
        value: !0
    });
    wAB.InMemoryLogRecordExporter = void 0;
    var EAB = b3();
    class UAB {
        _finishedLogRecords = [];
        _stopped = !1;
        export (A, B) {
            if (this._stopped) return B({
                code: EAB.ExportResultCode.FAILED,
                error: new Error("Exporter has been stopped")
            });
            this._finishedLogRecords.push(...A), B({
                code: EAB.ExportResultCode.SUCCESS
            })
        }
        shutdown() {
            return this._stopped = !0, this.reset(), Promise.resolve()
        }
        getFinishedLogRecords() {
            return this._finishedLogRecords
        }
        reset() {
            this._finishedLogRecords = []
        }
    }
    wAB.InMemoryLogRecordExporter = UAB
});