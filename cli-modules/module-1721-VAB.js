var VAB = E((JAB) => {
    Object.defineProperty(JAB, "__esModule", {
        value: !0
    });
    JAB.ConsoleLogRecordExporter = void 0;
    var CN6 = b3(),
        HN6 = b3();
    class WAB {
        export (A, B) {
            this._sendLogRecords(A, B)
        }
        shutdown() {
            return Promise.resolve()
        }
        _exportInfo(A) {
            return {
                resource: {
                    attributes: A.resource.attributes
                },
                instrumentationScope: A.instrumentationScope,
                timestamp: CN6.hrTimeToMicroseconds(A.hrTime),
                traceId: A.spanContext?.traceId,
                spanId: A.spanContext?.spanId,
                traceFlags: A.spanContext?.traceFlags,
                severityText: A.severityText,
                severityNumber: A.severityNumber,
                body: A.body,
                attributes: A.attributes
            }
        }
        _sendLogRecords(A, B) {
            for (let Q of A) console.dir(this._exportInfo(Q), {
                depth: 3
            });
            B?.({
                code: HN6.ExportResultCode.SUCCESS
            })
        }
    }
    JAB.ConsoleLogRecordExporter = WAB
});