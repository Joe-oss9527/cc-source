var fc1 = E((Mf0) => {
    Object.defineProperty(Mf0, "__esModule", {
        value: !0
    });
    var f8 = EA(),
        aG9 = dJ1(),
        BN = vG(),
        Uf0 = kc1(),
        sG9 = nH(),
        rG9 = eq(),
        lJ1 = KO(),
        oG9 = Ef0(),
        wf0 = Tl(),
        tG9 = Pf(),
        eG9 = $J1(),
        $f0 = "Not capturing exception because it's already been captured.";
    class qf0 {
        constructor(A) {
            if (this._options = A, this._integrations = {}, this._integrationsInitialized = !1, this._numProcessing = 0, this._outcomes = {}, this._hooks = {}, this._eventProcessors = [], A.dsn) this._dsn = f8.makeDsn(A.dsn);
            else BN.DEBUG_BUILD && f8.logger.warn("No DSN provided, client will not send events.");
            if (this._dsn) {
                let B = aG9.getEnvelopeEndpointWithUrlEncodedAuth(this._dsn, A);
                this._transport = A.transport({
                    tunnel: this._options.tunnel,
                    recordDroppedEvent: this.recordDroppedEvent.bind(this),
                    ...A.transportOptions,
                    url: B
                })
            }
        }
        captureException(A, B, Q) {
            if (f8.checkOrSetAlreadyCaught(A)) {
                BN.DEBUG_BUILD && f8.logger.log($f0);
                return
            }
            let Z = B && B.event_id;
            return this._process(this.eventFromException(A, B).then((D) => this._captureEvent(D, B, Q)).then((D) => {
                Z = D
            })), Z
        }
        captureMessage(A, B, Q, Z) {
            let D = Q && Q.event_id,
                G = f8.isParameterizedString(A) ? A : String(A),
                F = f8.isPrimitive(A) ? this.eventFromMessage(G, B, Q) : this.eventFromException(A, Q);
            return this._process(F.then((I) => this._captureEvent(I, Q, Z)).then((I) => {
                D = I
            })), D
        }
        captureEvent(A, B, Q) {
            if (B && B.originalException && f8.checkOrSetAlreadyCaught(B.originalException)) {
                BN.DEBUG_BUILD && f8.logger.log($f0);
                return
            }
            let Z = B && B.event_id,
                G = (A.sdkProcessingMetadata || {}).capturedSpanScope;
            return this._process(this._captureEvent(A, B, G || Q).then((F) => {
                Z = F
            })), Z
        }
        captureSession(A) {
            if (typeof A.release !== "string") BN.DEBUG_BUILD && f8.logger.warn("Discarded session because of missing or non-string release");
            else this.sendSession(A), wf0.updateSession(A, {
                init: !1
            })
        }
        getDsn() {
            return this._dsn
        }
        getOptions() {
            return this._options
        }
        getSdkMetadata() {
            return this._options._metadata
        }
        getTransport() {
            return this._transport
        }
        flush(A) {
            let B = this._transport;
            if (B) {
                if (this.metricsAggregator) this.metricsAggregator.flush();
                return this._isClientDoneProcessing(A).then((Q) => {
                    return B.flush(A).then((Z) => Q && Z)
                })
            } else return f8.resolvedSyncPromise(!0)
        }
        close(A) {
            return this.flush(A).then((B) => {
                if (this.getOptions().enabled = !1, this.metricsAggregator) this.metricsAggregator.close();
                return B
            })
        }
        getEventProcessors() {
            return this._eventProcessors
        }
        addEventProcessor(A) {
            this._eventProcessors.push(A)
        }
        setupIntegrations(A) {
            if (A && !this._integrationsInitialized || this._isEnabled() && !this._integrationsInitialized) this._setupIntegrations()
        }
        init() {
            if (this._isEnabled()) this._setupIntegrations()
        }
        getIntegrationById(A) {
            return this.getIntegrationByName(A)
        }
        getIntegrationByName(A) {
            return this._integrations[A]
        }
        getIntegration(A) {
            try {
                return this._integrations[A.id] || null
            } catch (B) {
                return BN.DEBUG_BUILD && f8.logger.warn(`Cannot retrieve integration ${A.id} from the current Client`), null
            }
        }
        addIntegration(A) {
            let B = this._integrations[A.name];
            if (lJ1.setupIntegration(this, A, this._integrations), !B) lJ1.afterSetupIntegrations(this, [A])
        }
        sendEvent(A, B = {}) {
            this.emit("beforeSendEvent", A, B);
            let Q = Uf0.createEventEnvelope(A, this._dsn, this._options._metadata, this._options.tunnel);
            for (let D of B.attachments || []) Q = f8.addItemToEnvelope(Q, f8.createAttachmentEnvelopeItem(D, this._options.transportOptions && this._options.transportOptions.textEncoder));
            let Z = this._sendEnvelope(Q);
            if (Z) Z.then((D) => this.emit("afterSendEvent", A, D), null)
        }
        sendSession(A) {
            let B = Uf0.createSessionEnvelope(A, this._dsn, this._options._metadata, this._options.tunnel);
            this._sendEnvelope(B)
        }
        recordDroppedEvent(A, B, Q) {
            if (this._options.sendClientReports) {
                let Z = typeof Q === "number" ? Q : 1,
                    D = `${A}:${B}`;
                BN.DEBUG_BUILD && f8.logger.log(`Recording outcome: "${D}"${Z>1?` (${Z} times)`:""}`), this._outcomes[D] = (this._outcomes[D] || 0) + Z
            }
        }
        captureAggregateMetrics(A) {
            BN.DEBUG_BUILD && f8.logger.log(`Flushing aggregated metrics, number of metrics: ${A.length}`);
            let B = oG9.createMetricEnvelope(A, this._dsn, this._options._metadata, this._options.tunnel);
            this._sendEnvelope(B)
        }
        on(A, B) {
            if (!this._hooks[A]) this._hooks[A] = [];
            this._hooks[A].push(B)
        }
        emit(A, ...B) {
            if (this._hooks[A]) this._hooks[A].forEach((Q) => Q(...B))
        }
        _setupIntegrations() {
            let {
                integrations: A
            } = this._options;
            this._integrations = lJ1.setupIntegrations(this, A), lJ1.afterSetupIntegrations(this, A), this._integrationsInitialized = !0
        }
        _updateSessionFromEvent(A, B) {
            let Q = !1,
                Z = !1,
                D = B.exception && B.exception.values;
            if (D) {
                Z = !0;
                for (let I of D) {
                    let Y = I.mechanism;
                    if (Y && Y.handled === !1) {
                        Q = !0;
                        break
                    }
                }
            }
            let G = A.status === "ok";
            if (G && A.errors === 0 || G && Q) wf0.updateSession(A, {
                ...Q && {
                    status: "crashed"
                },
                errors: A.errors || Number(Z || Q)
            }), this.captureSession(A)
        }
        _isClientDoneProcessing(A) {
            return new f8.SyncPromise((B) => {
                let Q = 0,
                    Z = 1,
                    D = setInterval(() => {
                        if (this._numProcessing == 0) clearInterval(D), B(!0);
                        else if (Q += Z, A && Q >= A) clearInterval(D), B(!1)
                    }, Z)
            })
        }
        _isEnabled() {
            return this.getOptions().enabled !== !1 && this._transport !== void 0
        }
        _prepareEvent(A, B, Q, Z = rG9.getIsolationScope()) {
            let D = this.getOptions(),
                G = Object.keys(this._integrations);
            if (!B.integrations && G.length > 0) B.integrations = G;
            return this.emit("preprocessEvent", A, B), eG9.prepareEvent(D, A, B, Q, this, Z).then((F) => {
                if (F === null) return F;
                let I = {
                    ...Z.getPropagationContext(),
                    ...Q ? Q.getPropagationContext() : void 0
                };
                if (!(F.contexts && F.contexts.trace) && I) {
                    let {
                        traceId: W,
                        spanId: J,
                        parentSpanId: X,
                        dsc: V
                    } = I;
                    F.contexts = {
                        trace: {
                            trace_id: W,
                            span_id: J,
                            parent_span_id: X
                        },
                        ...F.contexts
                    };
                    let K = V ? V : tG9.getDynamicSamplingContextFromClient(W, this, Q);
                    F.sdkProcessingMetadata = {
                        dynamicSamplingContext: K,
                        ...F.sdkProcessingMetadata
                    }
                }
                return F
            })
        }
        _captureEvent(A, B = {}, Q) {
            return this._processEvent(A, B, Q).then((Z) => {
                return Z.event_id
            }, (Z) => {
                if (BN.DEBUG_BUILD) {
                    let D = Z;
                    if (D.logLevel === "log") f8.logger.log(D.message);
                    else f8.logger.warn(D)
                }
                return
            })
        }
        _processEvent(A, B, Q) {
            let Z = this.getOptions(),
                {
                    sampleRate: D
                } = Z,
                G = Lf0(A),
                F = Nf0(A),
                I = A.type || "error",
                Y = `before send for type \`${I}\``;
            if (F && typeof D === "number" && Math.random() > D) return this.recordDroppedEvent("sample_rate", "error", A), f8.rejectedSyncPromise(new f8.SentryError(`Discarding event because it's not included in the random sample (sampling rate = ${D})`, "log"));
            let W = I === "replay_event" ? "replay" : I,
                X = (A.sdkProcessingMetadata || {}).capturedSpanIsolationScope;
            return this._prepareEvent(A, B, Q, X).then((V) => {
                if (V === null) throw this.recordDroppedEvent("event_processor", W, A), new f8.SentryError("An event processor returned `null`, will not send event.", "log");
                if (B.data && B.data.__sentry__ === !0) return V;
                let C = BF9(Z, V, B);
                return AF9(C, Y)
            }).then((V) => {
                if (V === null) {
                    if (this.recordDroppedEvent("before_send", W, A), G) {
                        let z = 1 + (A.spans || []).length;
                        this.recordDroppedEvent("before_send", "span", z)
                    }
                    throw new f8.SentryError(`${Y} returned \`null\`, will not send event.`, "log")
                }
                let K = Q && Q.getSession();
                if (!G && K) this._updateSessionFromEvent(K, V);
                if (G) {
                    let H = V.sdkProcessingMetadata && V.sdkProcessingMetadata.spanCountBeforeProcessing || 0,
                        z = V.spans ? V.spans.length : 0,
                        $ = H - z;
                    if ($ > 0) this.recordDroppedEvent("before_send", "span", $)
                }
                let C = V.transaction_info;
                if (G && C && V.transaction !== A.transaction) V.transaction_info = {
                    ...C,
                    source: "custom"
                };
                return this.sendEvent(V, B), V
            }).then(null, (V) => {
                if (V instanceof f8.SentryError) throw V;
                throw this.captureException(V, {
                    data: {
                        __sentry__: !0
                    },
                    originalException: V
                }), new f8.SentryError(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${V}`)
            })
        }
        _process(A) {
            this._numProcessing++, A.then((B) => {
                return this._numProcessing--, B
            }, (B) => {
                return this._numProcessing--, B
            })
        }
        _sendEnvelope(A) {
            if (this.emit("beforeEnvelope", A), this._isEnabled() && this._transport) return this._transport.send(A).then(null, (B) => {
                BN.DEBUG_BUILD && f8.logger.error("Error while sending event:", B)
            });
            else BN.DEBUG_BUILD && f8.logger.error("Transport disabled")
        }
        _clearOutcomes() {
            let A = this._outcomes;
            return this._outcomes = {}, Object.keys(A).map((B) => {
                let [Q, Z] = B.split(":");
                return {
                    reason: Q,
                    category: Z,
                    quantity: A[B]
                }
            })
        }
    }

    function AF9(A, B) {
        let Q = `${B} must return \`null\` or a valid event.`;
        if (f8.isThenable(A)) return A.then((Z) => {
            if (!f8.isPlainObject(Z) && Z !== null) throw new f8.SentryError(Q);
            return Z
        }, (Z) => {
            throw new f8.SentryError(`${B} rejected with ${Z}`)
        });
        else if (!f8.isPlainObject(A) && A !== null) throw new f8.SentryError(Q);
        return A
    }

    function BF9(A, B, Q) {
        let {
            beforeSend: Z,
            beforeSendTransaction: D
        } = A;
        if (Nf0(B) && Z) return Z(B, Q);
        if (Lf0(B) && D) {
            if (B.spans) {
                let G = B.spans.length;
                B.sdkProcessingMetadata = {
                    ...B.sdkProcessingMetadata,
                    spanCountBeforeProcessing: G
                }
            }
            return D(B, Q)
        }
        return B
    }

    function Nf0(A) {
        return A.type === void 0
    }

    function Lf0(A) {
        return A.type === "transaction"
    }

    function QF9(A) {
        let B = sG9.getClient();
        if (!B || !B.addEventProcessor) return;
        B.addEventProcessor(A)
    }
    Mf0.BaseClient = qf0;
    Mf0.addEventProcessor = QF9
});