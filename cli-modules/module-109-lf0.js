var lf0 = E((cf0) => {
    Object.defineProperty(cf0, "__esModule", {
        value: !0
    });
    var DV = EA(),
        uf0 = vG(),
        df0 = 30;

    function aF9(A, B, Q = DV.makePromiseBuffer(A.bufferSize || df0)) {
        let Z = {},
            D = (F) => Q.drain(F);

        function G(F) {
            let I = [];
            if (DV.forEachEnvelopeItem(F, (X, V) => {
                    let K = DV.envelopeItemTypeToDataCategory(V);
                    if (DV.isRateLimited(Z, K)) {
                        let C = mf0(X, V);
                        A.recordDroppedEvent("ratelimit_backoff", K, C)
                    } else I.push(X)
                }), I.length === 0) return DV.resolvedSyncPromise();
            let Y = DV.createEnvelope(F[0], I),
                W = (X) => {
                    DV.forEachEnvelopeItem(Y, (V, K) => {
                        let C = mf0(V, K);
                        A.recordDroppedEvent(X, DV.envelopeItemTypeToDataCategory(K), C)
                    })
                },
                J = () => B({
                    body: DV.serializeEnvelope(Y, A.textEncoder)
                }).then((X) => {
                    if (X.statusCode !== void 0 && (X.statusCode < 200 || X.statusCode >= 300)) uf0.DEBUG_BUILD && DV.logger.warn(`Sentry responded with status code ${X.statusCode} to sent event.`);
                    return Z = DV.updateRateLimits(Z, X), X
                }, (X) => {
                    throw W("network_error"), X
                });
            return Q.add(J).then((X) => X, (X) => {
                if (X instanceof DV.SentryError) return uf0.DEBUG_BUILD && DV.logger.error("Skipped sending event because buffer is full."), W("queue_overflow"), DV.resolvedSyncPromise();
                else throw X
            })
        }
        return G.__sentry__baseTransport__ = !0, {
            send: G,
            flush: D
        }
    }

    function mf0(A, B) {
        if (B !== "event" && B !== "transaction") return;
        return Array.isArray(A) ? A[1] : void 0
    }
    cf0.DEFAULT_TRANSPORT_BUFFER_SIZE = df0;
    cf0.createTransport = aF9
});