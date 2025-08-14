var Pi2 = E((Oi2) => {
    Object.defineProperty(Oi2, "__esModule", {
        value: !0
    });
    Oi2.JsonMetricsSerializer = void 0;
    var dY6 = _W0();
    Oi2.JsonMetricsSerializer = {
        serializeRequest: (A) => {
            let B = dY6.createExportMetricsServiceRequest([A], {
                useLongBits: !1
            });
            return new TextEncoder().encode(JSON.stringify(B))
        },
        deserializeResponse: (A) => {
            return JSON.parse(new TextDecoder().decode(A))
        }
    }
});