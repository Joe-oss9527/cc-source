var Ji2 = E((Yi2) => {
    Object.defineProperty(Yi2, "__esModule", {
        value: !0
    });
    Yi2.ProtobufMetricsSerializer = void 0;
    var Ii2 = pT1(),
        NY6 = _W0(),
        LY6 = Ii2.opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceResponse,
        MY6 = Ii2.opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceRequest;
    Yi2.ProtobufMetricsSerializer = {
        serializeRequest: (A) => {
            let B = NY6.createExportMetricsServiceRequest([A]);
            return MY6.encode(B).finish()
        },
        deserializeResponse: (A) => {
            return LY6.decode(A)
        }
    }
});