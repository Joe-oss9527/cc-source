var hn2 = E((bn2) => {
    Object.defineProperty(bn2, "__esModule", {
        value: !0
    });
    bn2.OTLPMetricExporter = void 0;
    var WJ6 = oT1(),
        JJ6 = Dm(),
        XJ6 = _n2(),
        xn2 = Ht();
    class vn2 extends WJ6.OTLPMetricExporterBase {
        constructor(A) {
            super(xn2.createOtlpHttpExportDelegate(xn2.convertLegacyHttpOptions(A ?? {}, "METRICS", "v1/metrics", {
                "User-Agent": `OTel-OTLP-Exporter-JavaScript/${XJ6.VERSION}`,
                "Content-Type": "application/x-protobuf"
            }), JJ6.ProtobufMetricsSerializer), A)
        }
    }
    bn2.OTLPMetricExporter = vn2
});