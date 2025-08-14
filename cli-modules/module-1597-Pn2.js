var Pn2 = E((On2) => {
    Object.defineProperty(On2, "__esModule", {
        value: !0
    });
    On2.OTLPMetricExporter = void 0;
    var tW6 = YW0(),
        eW6 = Dm(),
        AJ6 = bi2(),
        Mn2 = Ht(),
        BJ6 = {
            "User-Agent": `OTel-OTLP-Exporter-JavaScript/${AJ6.VERSION}`
        };
    class Rn2 extends tW6.OTLPMetricExporterBase {
        constructor(A) {
            super(Mn2.createOtlpHttpExportDelegate(Mn2.convertLegacyHttpOptions(A ?? {}, "METRICS", "v1/metrics", {
                ...BJ6,
                "Content-Type": "application/json"
            }), eW6.JsonMetricsSerializer), A)
        }
    }
    On2.OTLPMetricExporter = Rn2
});