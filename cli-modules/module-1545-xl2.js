var xl2 = E((kl2) => {
    Object.defineProperty(kl2, "__esModule", {
        value: !0
    });
    kl2.createOtlpNetworkExportDelegate = void 0;
    var VI6 = DW0(),
        KI6 = GW0();

    function CI6(A, B, Q) {
        return KI6.createOtlpExportDelegate({
            transport: Q,
            serializer: B,
            promiseHandler: VI6.createBoundedQueueExportPromiseHandler(A)
        }, {
            timeout: A.timeoutMillis
        })
    }
    kl2.createOtlpNetworkExportDelegate = CI6
});