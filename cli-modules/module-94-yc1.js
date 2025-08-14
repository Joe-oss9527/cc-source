var yc1 = E((Df0) => {
    Object.defineProperty(Df0, "__esModule", {
        value: !0
    });
    var yD9 = EA(),
        kD9 = vG(),
        _D9 = eq(),
        xD9 = QV(),
        vD9 = SJ1(),
        bD9 = Sc1(),
        Zf0 = jc1(),
        fD9 = hJ1();

    function hD9() {
        let B = this.getScope().getSpan();
        return B ? {
            "sentry-trace": xD9.spanToTraceHeader(B)
        } : {}
    }

    function gD9(A, B) {
        let Q = this.getClient(),
            Z = Q && Q.getOptions() || {},
            D = Z.instrumenter || "sentry",
            G = A.instrumenter || "sentry";
        if (D !== G) kD9.DEBUG_BUILD && yD9.logger.error(`A transaction was started with instrumenter=\`${G}\`, but the SDK is configured with the \`${D}\` instrumenter.
The transaction will not be sampled. Please use the ${D} instrumentation to start transactions.`), A.sampled = !1;
        let F = new fD9.Transaction(A, this);
        if (F = Zf0.sampleTransaction(F, Z, {
                name: A.name,
                parentSampled: A.parentSampled,
                transactionContext: A,
                attributes: {
                    ...A.data,
                    ...A.attributes
                },
                ...B
            }), F.isRecording()) F.initSpanRecorder(Z._experiments && Z._experiments.maxSpans);
        if (Q && Q.emit) Q.emit("startTransaction", F);
        return F
    }

    function uD9(A, B, Q, Z, D, G, F, I = !1) {
        let Y = A.getClient(),
            W = Y && Y.getOptions() || {},
            J = new bD9.IdleTransaction(B, A, Q, Z, F, D, I);
        if (J = Zf0.sampleTransaction(J, W, {
                name: B.name,
                parentSampled: B.parentSampled,
                transactionContext: B,
                attributes: {
                    ...B.data,
                    ...B.attributes
                },
                ...G
            }), J.isRecording()) J.initSpanRecorder(W._experiments && W._experiments.maxSpans);
        if (Y && Y.emit) Y.emit("startTransaction", J);
        return J
    }

    function mD9() {
        let A = _D9.getMainCarrier();
        if (!A.__SENTRY__) return;
        if (A.__SENTRY__.extensions = A.__SENTRY__.extensions || {}, !A.__SENTRY__.extensions.startTransaction) A.__SENTRY__.extensions.startTransaction = gD9;
        if (!A.__SENTRY__.extensions.traceHeaders) A.__SENTRY__.extensions.traceHeaders = hD9;
        vD9.registerErrorInstrumentation()
    }
    Df0.addTracingExtensions = mD9;
    Df0.startIdleTransaction = uD9
});