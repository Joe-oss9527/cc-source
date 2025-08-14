var $i2 = E((Ui2) => {
    Object.defineProperty(Ui2, "__esModule", {
        value: !0
    });
    Ui2.ProtobufTraceSerializer = void 0;
    var Ei2 = pT1(),
        xY6 = vW0(),
        vY6 = Ei2.opentelemetry.proto.collector.trace.v1.ExportTraceServiceResponse,
        bY6 = Ei2.opentelemetry.proto.collector.trace.v1.ExportTraceServiceRequest;
    Ui2.ProtobufTraceSerializer = {
        serializeRequest: (A) => {
            let B = xY6.createExportTraceServiceRequest(A);
            return bY6.encode(B).finish()
        },
        deserializeResponse: (A) => {
            return vY6.decode(A)
        }
    }
});