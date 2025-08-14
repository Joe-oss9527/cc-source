var aAB = E((iAB) => {
    Object.defineProperty(iAB, "__esModule", {
        value: !0
    });
    iAB.OTLPLogExporter = void 0;
    var lAB = NV0(),
        gN6 = Dm(),
        uN6 = Bm();
    class pAB extends uN6.OTLPExporterBase {
        constructor(A = {}) {
            super(lAB.createOtlpGrpcExportDelegate(lAB.convertLegacyOtlpGrpcOptions(A, "LOGS"), gN6.ProtobufLogsSerializer, "LogsExportService", "/opentelemetry.proto.collector.logs.v1.LogsService/Export"))
        }
    }
    iAB.OTLPLogExporter = pAB
});