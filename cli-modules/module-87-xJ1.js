var xJ1 = E((mb0) => {
    Object.defineProperty(mb0, "__esModule", {
        value: !0
    });
    var m21 = EA(),
        _Z9 = vG(),
        sj = eq(),
        yJ1 = QV();
    SJ1();
    yl();
    var xZ9 = Pf(),
        kl = nH(),
        Oc1 = Rc1(),
        bb0 = jJ1();

    function vZ9(A, B, Q = () => {}, Z = () => {}) {
        let D = sj.getCurrentHub(),
            G = kl.getCurrentScope(),
            F = G.getSpan(),
            I = _J1(A),
            Y = kJ1(D, {
                parentSpan: F,
                spanContext: I,
                forceTransaction: !1,
                scope: G
            });
        return G.setSpan(Y), Oc1.handleCallbackErrors(() => B(Y), (W) => {
            Y && Y.setStatus("internal_error"), Q(W, Y)
        }, () => {
            Y && Y.end(), G.setSpan(F), Z()
        })
    }

    function fb0(A, B) {
        let Q = _J1(A);
        return sj.runWithAsyncContext(() => {
            return kl.withScope(A.scope, (Z) => {
                let D = sj.getCurrentHub(),
                    G = Z.getSpan(),
                    I = A.onlyIfParent && !G ? void 0 : kJ1(D, {
                        parentSpan: G,
                        spanContext: Q,
                        forceTransaction: A.forceTransaction,
                        scope: Z
                    });
                return Oc1.handleCallbackErrors(() => B(I), () => {
                    if (I) {
                        let {
                            status: Y
                        } = yJ1.spanToJSON(I);
                        if (!Y || Y === "ok") I.setStatus("internal_error")
                    }
                }, () => I && I.end())
            })
        })
    }
    var bZ9 = fb0;

    function fZ9(A, B) {
        let Q = _J1(A);
        return sj.runWithAsyncContext(() => {
            return kl.withScope(A.scope, (Z) => {
                let D = sj.getCurrentHub(),
                    G = Z.getSpan(),
                    I = A.onlyIfParent && !G ? void 0 : kJ1(D, {
                        parentSpan: G,
                        spanContext: Q,
                        forceTransaction: A.forceTransaction,
                        scope: Z
                    });

                function Y() {
                    I && I.end()
                }
                return Oc1.handleCallbackErrors(() => B(I, Y), () => {
                    if (I && I.isRecording()) {
                        let {
                            status: W
                        } = yJ1.spanToJSON(I);
                        if (!W || W === "ok") I.setStatus("internal_error")
                    }
                })
            })
        })
    }

    function hZ9(A) {
        if (!bb0.hasTracingEnabled()) return;
        let B = _J1(A),
            Q = sj.getCurrentHub(),
            Z = A.scope ? A.scope.getSpan() : hb0();
        if (A.onlyIfParent && !Z) return;
        let F = (A.scope || kl.getCurrentScope()).clone();
        return kJ1(Q, {
            parentSpan: Z,
            spanContext: B,
            forceTransaction: A.forceTransaction,
            scope: F
        })
    }

    function hb0() {
        return kl.getCurrentScope().getSpan()
    }
    var gZ9 = ({
        sentryTrace: A,
        baggage: B
    }, Q) => {
        let Z = kl.getCurrentScope(),
            {
                traceparentData: D,
                dynamicSamplingContext: G,
                propagationContext: F
            } = m21.tracingContextFromHeaders(A, B);
        if (Z.setPropagationContext(F), _Z9.DEBUG_BUILD && D) m21.logger.log(`[Tracing] Continuing trace ${D.traceId}.`);
        let I = {
            ...D,
            metadata: m21.dropUndefinedKeys({
                dynamicSamplingContext: G
            })
        };
        if (!Q) return I;
        return sj.runWithAsyncContext(() => {
            return Q(I)
        })
    };

    function kJ1(A, {
        parentSpan: B,
        spanContext: Q,
        forceTransaction: Z,
        scope: D
    }) {
        if (!bb0.hasTracingEnabled()) return;
        let G = sj.getIsolationScope(),
            F;
        if (B && !Z) F = B.startChild(Q);
        else if (B) {
            let I = xZ9.getDynamicSamplingContextFromSpan(B),
                {
                    traceId: Y,
                    spanId: W
                } = B.spanContext(),
                J = yJ1.spanIsSampled(B);
            F = A.startTransaction({
                traceId: Y,
                parentSpanId: W,
                parentSampled: J,
                ...Q,
                metadata: {
                    dynamicSamplingContext: I,
                    ...Q.metadata
                }
            })
        } else {
            let {
                traceId: I,
                dsc: Y,
                parentSpanId: W,
                sampled: J
            } = {
                ...G.getPropagationContext(),
                ...D.getPropagationContext()
            };
            F = A.startTransaction({
                traceId: I,
                parentSpanId: W,
                parentSampled: J,
                ...Q,
                metadata: {
                    dynamicSamplingContext: Y,
                    ...Q.metadata
                }
            })
        }
        return D.setSpan(F), uZ9(F, D, G), F
    }

    function _J1(A) {
        if (A.startTime) {
            let B = {
                ...A
            };
            return B.startTimestamp = yJ1.spanTimeInputToSeconds(A.startTime), delete B.startTime, B
        }
        return A
    }
    var gb0 = "_sentryScope",
        ub0 = "_sentryIsolationScope";

    function uZ9(A, B, Q) {
        if (A) m21.addNonEnumerableProperty(A, ub0, Q), m21.addNonEnumerableProperty(A, gb0, B)
    }

    function mZ9(A) {
        return {
            scope: A[gb0],
            isolationScope: A[ub0]
        }
    }
    mb0.continueTrace = gZ9;
    mb0.getActiveSpan = hb0;
    mb0.getCapturedScopesOnSpan = mZ9;
    mb0.startActiveSpan = bZ9;
    mb0.startInactiveSpan = hZ9;
    mb0.startSpan = fb0;
    mb0.startSpanManual = fZ9;
    mb0.trace = vZ9
});