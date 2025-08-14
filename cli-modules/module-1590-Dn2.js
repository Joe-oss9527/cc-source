var Dn2 = E((Qn2) => {
    Object.defineProperty(Qn2, "__esModule", {
        value: !0
    });
    Qn2.createOtlpHttpExportDelegate = void 0;
    var wW6 = GW0(),
        $W6 = ri2(),
        qW6 = DW0(),
        NW6 = Bn2();

    function LW6(A, B) {
        return wW6.createOtlpExportDelegate({
            transport: NW6.createRetryingTransport({
                transport: $W6.createHttpExporterTransport(A)
            }),
            serializer: B,
            promiseHandler: qW6.createBoundedQueueExportPromiseHandler(A)
        }, {
            timeout: A.timeoutMillis
        })
    }
    Qn2.createOtlpHttpExportDelegate = LW6
});