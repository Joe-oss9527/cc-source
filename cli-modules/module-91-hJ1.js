var hJ1 = E((tb0) => {
    Object.defineProperty(tb0, "__esModule", {
        value: !0
    });
    var xl = EA(),
        bJ1 = vG(),
        zD9 = eq(),
        ED9 = c21(),
        p21 = l21(),
        fJ1 = QV(),
        sb0 = Pf(),
        rb0 = vJ1(),
        UD9 = xJ1();
    class ob0 extends rb0.Span {
        constructor(A, B) {
            super(A);
            this._contexts = {}, this._hub = B || zD9.getCurrentHub(), this._name = A.name || "", this._metadata = {
                ...A.metadata
            }, this._trimEnd = A.trimEnd, this.transaction = this;
            let Q = this._metadata.dynamicSamplingContext;
            if (Q) this._frozenDynamicSamplingContext = {
                ...Q
            }
        }
        get name() {
            return this._name
        }
        set name(A) {
            this.setName(A)
        }
        get metadata() {
            return {
                source: "custom",
                spanMetadata: {},
                ...this._metadata,
                ...this._attributes[p21.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE] && {
                    source: this._attributes[p21.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]
                },
                ...this._attributes[p21.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE] && {
                    sampleRate: this._attributes[p21.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE]
                }
            }
        }
        set metadata(A) {
            this._metadata = A
        }
        setName(A, B = "custom") {
            this._name = A, this.setAttribute(p21.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, B)
        }
        updateName(A) {
            return this._name = A, this
        }
        initSpanRecorder(A = 1000) {
            if (!this.spanRecorder) this.spanRecorder = new rb0.SpanRecorder(A);
            this.spanRecorder.add(this)
        }
        setContext(A, B) {
            if (B === null) delete this._contexts[A];
            else this._contexts[A] = B
        }
        setMeasurement(A, B, Q = "") {
            this._measurements[A] = {
                value: B,
                unit: Q
            }
        }
        setMetadata(A) {
            this._metadata = {
                ...this._metadata,
                ...A
            }
        }
        end(A) {
            let B = fJ1.spanTimeInputToSeconds(A),
                Q = this._finishTransaction(B);
            if (!Q) return;
            return this._hub.captureEvent(Q)
        }
        toContext() {
            let A = super.toContext();
            return xl.dropUndefinedKeys({
                ...A,
                name: this._name,
                trimEnd: this._trimEnd
            })
        }
        updateWithContext(A) {
            return super.updateWithContext(A), this._name = A.name || "", this._trimEnd = A.trimEnd, this
        }
        getDynamicSamplingContext() {
            return sb0.getDynamicSamplingContextFromSpan(this)
        }
        setHub(A) {
            this._hub = A
        }
        getProfileId() {
            if (this._contexts !== void 0 && this._contexts.profile !== void 0) return this._contexts.profile.profile_id;
            return
        }
        _finishTransaction(A) {
            if (this._endTime !== void 0) return;
            if (!this._name) bJ1.DEBUG_BUILD && xl.logger.warn("Transaction has no name, falling back to `<unlabeled transaction>`."), this._name = "<unlabeled transaction>";
            super.end(A);
            let B = this._hub.getClient();
            if (B && B.emit) B.emit("finishTransaction", this);
            if (this._sampled !== !0) {
                if (bJ1.DEBUG_BUILD && xl.logger.log("[Tracing] Discarding transaction because its trace was not chosen to be sampled."), B) B.recordDroppedEvent("sample_rate", "transaction");
                return
            }
            let Q = this.spanRecorder ? this.spanRecorder.spans.filter((W) => W !== this && fJ1.spanToJSON(W).timestamp) : [];
            if (this._trimEnd && Q.length > 0) {
                let W = Q.map((J) => fJ1.spanToJSON(J).timestamp).filter(Boolean);
                this._endTime = W.reduce((J, X) => {
                    return J > X ? J : X
                })
            }
            let {
                scope: Z,
                isolationScope: D
            } = UD9.getCapturedScopesOnSpan(this), {
                metadata: G
            } = this, {
                source: F
            } = G, I = {
                contexts: {
                    ...this._contexts,
                    trace: fJ1.spanToTraceContext(this)
                },
                spans: Q,
                start_timestamp: this._startTime,
                tags: this.tags,
                timestamp: this._endTime,
                transaction: this._name,
                type: "transaction",
                sdkProcessingMetadata: {
                    ...G,
                    capturedSpanScope: Z,
                    capturedSpanIsolationScope: D,
                    ...xl.dropUndefinedKeys({
                        dynamicSamplingContext: sb0.getDynamicSamplingContextFromSpan(this)
                    })
                },
                _metrics_summary: ED9.getMetricSummaryJsonForSpan(this),
                ...F && {
                    transaction_info: {
                        source: F
                    }
                }
            };
            if (Object.keys(this._measurements).length > 0) bJ1.DEBUG_BUILD && xl.logger.log("[Measurements] Adding measurements to transaction", JSON.stringify(this._measurements, void 0, 2)), I.measurements = this._measurements;
            return bJ1.DEBUG_BUILD && xl.logger.log(`[Tracing] Finishing ${this.op} transaction: ${this._name}.`), I
        }
    }
    tb0.Transaction = ob0
});