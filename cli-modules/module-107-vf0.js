var vf0 = E((xf0) => {
    Object.defineProperty(xf0, "__esModule", {
        value: !0
    });
    var CO = EA(),
        kF9 = fc1(),
        _F9 = gc1(),
        nJ1 = vG(),
        xF9 = nH(),
        vF9 = yf0(),
        bF9 = _c1(),
        fF9 = yc1(),
        hF9 = QV(),
        gF9 = Pl();
    yl();
    var kf0 = Pf();
    class _f0 extends kF9.BaseClient {
        constructor(A) {
            fF9.addTracingExtensions();
            super(A);
            if (A._experiments && A._experiments.metricsAggregator) this.metricsAggregator = new vF9.MetricsAggregator(this)
        }
        eventFromException(A, B) {
            return CO.resolvedSyncPromise(CO.eventFromUnknownInput(xF9.getClient(), this._options.stackParser, A, B))
        }
        eventFromMessage(A, B = "info", Q) {
            return CO.resolvedSyncPromise(CO.eventFromMessage(this._options.stackParser, A, B, Q, this._options.attachStacktrace))
        }
        captureException(A, B, Q) {
            if (this._options.autoSessionTracking && this._sessionFlusher && Q) {
                let Z = Q.getRequestSession();
                if (Z && Z.status === "ok") Z.status = "errored"
            }
            return super.captureException(A, B, Q)
        }
        captureEvent(A, B, Q) {
            if (this._options.autoSessionTracking && this._sessionFlusher && Q) {
                if ((A.type || "exception") === "exception" && A.exception && A.exception.values && A.exception.values.length > 0) {
                    let G = Q.getRequestSession();
                    if (G && G.status === "ok") G.status = "errored"
                }
            }
            return super.captureEvent(A, B, Q)
        }
        close(A) {
            if (this._sessionFlusher) this._sessionFlusher.close();
            return super.close(A)
        }
        initSessionFlusher() {
            let {
                release: A,
                environment: B
            } = this._options;
            if (!A) nJ1.DEBUG_BUILD && CO.logger.warn("Cannot initialise an instance of SessionFlusher if no release is provided!");
            else this._sessionFlusher = new bF9.SessionFlusher(this, {
                release: A,
                environment: B
            })
        }
        captureCheckIn(A, B, Q) {
            let Z = "checkInId" in A && A.checkInId ? A.checkInId : CO.uuid4();
            if (!this._isEnabled()) return nJ1.DEBUG_BUILD && CO.logger.warn("SDK not enabled, will not capture checkin."), Z;
            let D = this.getOptions(),
                {
                    release: G,
                    environment: F,
                    tunnel: I
                } = D,
                Y = {
                    check_in_id: Z,
                    monitor_slug: A.monitorSlug,
                    status: A.status,
                    release: G,
                    environment: F
                };
            if ("duration" in A) Y.duration = A.duration;
            if (B) Y.monitor_config = {
                schedule: B.schedule,
                checkin_margin: B.checkinMargin,
                max_runtime: B.maxRuntime,
                timezone: B.timezone
            };
            let [W, J] = this._getTraceInfoFromScope(Q);
            if (J) Y.contexts = {
                trace: J
            };
            let X = _F9.createCheckInEnvelope(Y, W, this.getSdkMetadata(), I, this.getDsn());
            return nJ1.DEBUG_BUILD && CO.logger.info("Sending checkin:", A.monitorSlug, A.status), this._sendEnvelope(X), Z
        }
        _captureRequestSession() {
            if (!this._sessionFlusher) nJ1.DEBUG_BUILD && CO.logger.warn("Discarded request mode session because autoSessionTracking option was disabled");
            else this._sessionFlusher.incrementSessionStatusCount()
        }
        _prepareEvent(A, B, Q, Z) {
            if (this._options.platform) A.platform = A.platform || this._options.platform;
            if (this._options.runtime) A.contexts = {
                ...A.contexts,
                runtime: (A.contexts || {}).runtime || this._options.runtime
            };
            if (this._options.serverName) A.server_name = A.server_name || this._options.serverName;
            return super._prepareEvent(A, B, Q, Z)
        }
        _getTraceInfoFromScope(A) {
            if (!A) return [void 0, void 0];
            let B = A.getSpan();
            if (B) return [gF9.getRootSpan(B) ? kf0.getDynamicSamplingContextFromSpan(B) : void 0, hF9.spanToTraceContext(B)];
            let {
                traceId: Q,
                spanId: Z,
                parentSpanId: D,
                dsc: G
            } = A.getPropagationContext(), F = {
                trace_id: Q,
                span_id: Z,
                parent_span_id: D
            };
            if (G) return [G, F];
            return [kf0.getDynamicSamplingContextFromClient(Q, this, A), F]
        }
    }
    xf0.ServerRuntimeClient = _f0
});