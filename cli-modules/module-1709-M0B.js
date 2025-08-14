var M0B = E((N0B) => {
    Object.defineProperty(N0B, "__esModule", {
        value: !0
    });
    N0B.OTLPMetricExporter = void 0;
    var hq6 = oT1(),
        $0B = NV0(),
        gq6 = Dm();
    class q0B extends hq6.OTLPMetricExporterBase {
        constructor(A) {
            super($0B.createOtlpGrpcExportDelegate($0B.convertLegacyOtlpGrpcOptions(A ?? {}, "METRICS"), gq6.ProtobufMetricsSerializer, "MetricsExportService", "/opentelemetry.proto.collector.metrics.v1.MetricsService/Export"), A)
        }
    }
    N0B.OTLPMetricExporter = q0B
});