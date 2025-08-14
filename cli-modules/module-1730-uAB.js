var uAB = E((hAB) => {
    Object.defineProperty(hAB, "__esModule", {
        value: !0
    });
    hAB.OTLPLogExporter = void 0;
    var jN6 = Bm(),
        yN6 = Dm(),
        bAB = Ht(),
        kN6 = vAB();
    class fAB extends jN6.OTLPExporterBase {
        constructor(A = {}) {
            super(bAB.createOtlpHttpExportDelegate(bAB.convertLegacyHttpOptions(A, "LOGS", "v1/logs", {
                "User-Agent": `OTel-OTLP-Exporter-JavaScript/${kN6.VERSION}`,
                "Content-Type": "application/x-protobuf"
            }), yN6.ProtobufLogsSerializer))
        }
    }
    hAB.OTLPLogExporter = fAB
});