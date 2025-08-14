var q71 = E((a1B) => {
    Object.defineProperty(a1B, "__esModule", {
        value: !0
    });
    a1B.createOtlpGrpcExporterTransport = a1B.GrpcExporterTransport = a1B.createEmptyMetadata = a1B.createSslCredentials = a1B.createInsecureCredentials = void 0;
    var Aq6 = 0,
        Bq6 = 2;

    function Qq6(A) {
        return A === "gzip" ? Bq6 : Aq6
    }

    function Zq6() {
        let {
            credentials: A
        } = $71();
        return A.createInsecure()
    }
    a1B.createInsecureCredentials = Zq6;

    function Dq6(A, B, Q) {
        let {
            credentials: Z
        } = $71();
        return Z.createSsl(A, B, Q)
    }
    a1B.createSslCredentials = Dq6;

    function Gq6() {
        let {
            Metadata: A
        } = $71();
        return new A
    }
    a1B.createEmptyMetadata = Gq6;
    class wV0 {
        _parameters;
        _client;
        _metadata;
        constructor(A) {
            this._parameters = A
        }
        shutdown() {
            this._client?.close()
        }
        send(A, B) {
            let Q = Buffer.from(A);
            if (this._client == null) {
                let {
                    createServiceClientConstructor: Z
                } = n1B();
                try {
                    this._metadata = this._parameters.metadata()
                } catch (G) {
                    return Promise.resolve({
                        status: "failure",
                        error: G
                    })
                }
                let D = Z(this._parameters.grpcPath, this._parameters.grpcName);
                try {
                    this._client = new D(this._parameters.address, this._parameters.credentials(), {
                        "grpc.default_compression_algorithm": Qq6(this._parameters.compression)
                    })
                } catch (G) {
                    return Promise.resolve({
                        status: "failure",
                        error: G
                    })
                }
            }
            return new Promise((Z) => {
                let D = Date.now() + B;
                if (this._metadata == null) return Z({
                    error: new Error("metadata was null"),
                    status: "failure"
                });
                this._client.export(Q, this._metadata, {
                    deadline: D
                }, (G, F) => {
                    if (G) Z({
                        status: "failure",
                        error: G
                    });
                    else Z({
                        data: F,
                        status: "success"
                    })
                })
            })
        }
    }
    a1B.GrpcExporterTransport = wV0;

    function Fq6(A) {
        return new wV0(A)
    }
    a1B.createOtlpGrpcExporterTransport = Fq6
});