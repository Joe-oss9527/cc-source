var GW0 = E((jl2) => {
    Object.defineProperty(jl2, "__esModule", {
        value: !0
    });
    jl2.createOtlpExportDelegate = void 0;
    var Am = b3(),
        Pl2 = fT1(),
        WI6 = Tl2(),
        JI6 = JQ();
    class Sl2 {
        _transport;
        _serializer;
        _responseHandler;
        _promiseQueue;
        _timeout;
        _diagLogger;
        constructor(A, B, Q, Z, D) {
            this._transport = A, this._serializer = B, this._responseHandler = Q, this._promiseQueue = Z, this._timeout = D, this._diagLogger = JI6.diag.createComponentLogger({
                namespace: "OTLPExportDelegate"
            })
        }
        export (A, B) {
            if (this._diagLogger.debug("items to be sent", A), this._promiseQueue.hasReachedLimit()) {
                B({
                    code: Am.ExportResultCode.FAILED,
                    error: new Error("Concurrent export limit reached")
                });
                return
            }
            let Q = this._serializer.serializeRequest(A);
            if (Q == null) {
                B({
                    code: Am.ExportResultCode.FAILED,
                    error: new Error("Nothing to send")
                });
                return
            }
            this._promiseQueue.pushPromise(this._transport.send(Q, this._timeout).then((Z) => {
                if (Z.status === "success") {
                    if (Z.data != null) try {
                        this._responseHandler.handleResponse(this._serializer.deserializeResponse(Z.data))
                    } catch (D) {
                        this._diagLogger.warn("Export succeeded but could not deserialize response - is the response specification compliant?", D, Z.data)
                    }
                    B({
                        code: Am.ExportResultCode.SUCCESS
                    });
                    return
                } else if (Z.status === "failure" && Z.error) {
                    B({
                        code: Am.ExportResultCode.FAILED,
                        error: Z.error
                    });
                    return
                } else if (Z.status === "retryable") B({
                    code: Am.ExportResultCode.FAILED,
                    error: new Pl2.OTLPExporterError("Export failed with retryable status")
                });
                else B({
                    code: Am.ExportResultCode.FAILED,
                    error: new Pl2.OTLPExporterError("Export failed with unknown error")
                })
            }, (Z) => B({
                code: Am.ExportResultCode.FAILED,
                error: Z
            })))
        }
        forceFlush() {
            return this._promiseQueue.awaitAll()
        }
        async shutdown() {
            this._diagLogger.debug("shutdown started"), await this.forceFlush(), this._transport.shutdown()
        }
    }

    function XI6(A, B) {
        return new Sl2(A.transport, A.serializer, WI6.createLoggingPartialSuccessResponseHandler(), A.promiseHandler, B.timeout)
    }
    jl2.createOtlpExportDelegate = XI6
});