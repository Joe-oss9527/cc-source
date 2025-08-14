var Z2B = E((B2B) => {
    Object.defineProperty(B2B, "__esModule", {
        value: !0
    });
    B2B.OTLPLogExporter = void 0;
    var cN6 = Bm(),
        lN6 = Dm(),
        pN6 = tAB(),
        eAB = Ht();
    class A2B extends cN6.OTLPExporterBase {
        constructor(A = {}) {
            super(eAB.createOtlpHttpExportDelegate(eAB.convertLegacyHttpOptions(A, "LOGS", "v1/logs", {
                "User-Agent": `OTel-OTLP-Exporter-JavaScript/${pN6.VERSION}`,
                "Content-Type": "application/json"
            }), lN6.JsonLogsSerializer))
        }
    }
    B2B.OTLPLogExporter = A2B
});