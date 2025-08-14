var w0B = E((E0B) => {
    Object.defineProperty(E0B, "__esModule", {
        value: !0
    });
    E0B.createOtlpGrpcExportDelegate = void 0;
    var kq6 = Bm(),
        _q6 = q71();

    function xq6(A, B, Q, Z) {
        return kq6.createOtlpNetworkExportDelegate(A, B, _q6.createOtlpGrpcExporterTransport({
            address: A.url,
            compression: A.compression,
            credentials: A.credentials,
            metadata: A.metadata,
            grpcName: Q,
            grpcPath: Z
        }))
    }
    E0B.createOtlpGrpcExportDelegate = xq6
});