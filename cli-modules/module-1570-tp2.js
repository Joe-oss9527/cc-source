var tp2 = E((rp2) => {
    Object.defineProperty(rp2, "__esModule", {
        value: !0
    });
    rp2.ProtobufLogsSerializer = void 0;
    var sp2 = pT1(),
        YY6 = yW0(),
        WY6 = sp2.opentelemetry.proto.collector.logs.v1.ExportLogsServiceResponse,
        JY6 = sp2.opentelemetry.proto.collector.logs.v1.ExportLogsServiceRequest;
    rp2.ProtobufLogsSerializer = {
        serializeRequest: (A) => {
            let B = YY6.createExportLogsServiceRequest(A);
            return JY6.encode(B).finish()
        },
        deserializeResponse: (A) => {
            return WY6.decode(A)
        }
    }
});