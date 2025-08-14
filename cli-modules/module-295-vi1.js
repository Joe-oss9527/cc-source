var vi1 = E((Mp) => {
    var Np = Mp && Mp.__awaiter || function(A, B, Q, Z) {
        function D(G) {
            return G instanceof Q ? G : new Q(function(F) {
                F(G)
            })
        }
        return new(Q || (Q = Promise))(function(G, F) {
            function I(J) {
                try {
                    W(Z.next(J))
                } catch (X) {
                    F(X)
                }
            }

            function Y(J) {
                try {
                    W(Z.throw(J))
                } catch (X) {
                    F(X)
                }
            }

            function W(J) {
                J.done ? G(J.value) : D(J.value).then(I, Y)
            }
            W((Z = Z.apply(A, B || [])).next())
        })
    };
    Object.defineProperty(Mp, "__esModule", {
        value: !0
    });
    Mp.EventLogger = void 0;
    var Dk9 = cB1(),
        Gk9 = $p(),
        iB1 = hW(),
        Br0 = lB1(),
        xi1 = Ih(),
        Fk9 = Ti1(),
        Lp = MO(),
        Ik9 = ji1(),
        Qr0 = dV1(),
        Yk9 = 100,
        Wk9 = 1e4,
        Jk9 = 1000,
        Xk9 = 600000,
        Vk9 = 500,
        Zr0 = 200,
        nB1 = {},
        cV1 = {
            Startup: "startup",
            GainedFocus: "gained_focus"
        };
    class Yh {
        static _safeFlushAndForget(A) {
            var B;
            (B = nB1[A]) === null || B === void 0 || B.flush().catch(() => {})
        }
        static _safeRetryFailedLogs(A) {
            var B;
            (B = nB1[A]) === null || B === void 0 || B._retryFailedLogs(cV1.GainedFocus)
        }
        constructor(A, B, Q, Z) {
            var D;
            this._sdkKey = A, this._emitter = B, this._network = Q, this._options = Z, this._queue = [], this._lastExposureTimeMap = {}, this._nonExposedChecks = {}, this._hasRunQuickFlush = !1, this._creationTime = Date.now(), this._isLoggingDisabled = (Z === null || Z === void 0 ? void 0 : Z.disableLogging) === !0, this._maxQueueSize = (D = Z === null || Z === void 0 ? void 0 : Z.loggingBufferMaxSize) !== null && D !== void 0 ? D : Yk9;
            let G = Z === null || Z === void 0 ? void 0 : Z.networkConfig;
            this._logEventUrlConfig = new Ik9.UrlConfiguration(Br0.Endpoint._rgstr, G === null || G === void 0 ? void 0 : G.logEventUrl, G === null || G === void 0 ? void 0 : G.api, G === null || G === void 0 ? void 0 : G.logEventFallbackUrls)
        }
        setLoggingDisabled(A) {
            this._isLoggingDisabled = A
        }
        enqueue(A) {
            if (!this._shouldLogEvent(A)) return;
            if (this._normalizeAndAppendEvent(A), this._quickFlushIfNeeded(), this._queue.length > this._maxQueueSize) Yh._safeFlushAndForget(this._sdkKey)
        }
        incrementNonExposureCount(A) {
            var B;
            let Q = (B = this._nonExposedChecks[A]) !== null && B !== void 0 ? B : 0;
            this._nonExposedChecks[A] = Q + 1
        }
        reset() {
            this._lastExposureTimeMap = {}
        }
        start() {
            if (xi1._isServerEnv()) return;
            nB1[this._sdkKey] = this, Qr0._subscribeToVisiblityChanged((A) => {
                if (A === "background") Yh._safeFlushAndForget(this._sdkKey);
                else if (A === "foreground") Yh._safeRetryFailedLogs(this._sdkKey)
            }), this._retryFailedLogs(cV1.Startup), this._startBackgroundFlushInterval()
        }
        stop() {
            return Np(this, void 0, void 0, function*() {
                if (this._flushIntervalId) clearInterval(this._flushIntervalId), this._flushIntervalId = null;
                delete nB1[this._sdkKey], yield this.flush()
            })
        }
        flush() {
            return Np(this, void 0, void 0, function*() {
                if (this._appendAndResetNonExposedChecks(), this._queue.length === 0) return;
                let A = this._queue;
                this._queue = [], yield this._sendEvents(A)
            })
        }
        _quickFlushIfNeeded() {
            if (this._hasRunQuickFlush) return;
            if (this._hasRunQuickFlush = !0, Date.now() - this._creationTime > Zr0) return;
            setTimeout(() => Yh._safeFlushAndForget(this._sdkKey), Zr0)
        }
        _shouldLogEvent(A) {
            if (xi1._isServerEnv()) return !1;
            if (!Fk9._isExposureEvent(A)) return !0;
            let B = A.user ? A.user : {
                    statsigEnvironment: void 0
                },
                Q = Dk9._getUserStorageKey(this._sdkKey, B),
                Z = A.metadata ? A.metadata : {},
                D = [A.eventName, Q, Z.gate, Z.config, Z.ruleID, Z.allocatedExperiment, Z.parameterName, String(Z.isExplicitParameter), Z.reason].join("|"),
                G = this._lastExposureTimeMap[D],
                F = Date.now();
            if (G && F - G < Xk9) return !1;
            if (Object.keys(this._lastExposureTimeMap).length > Jk9) this._lastExposureTimeMap = {};
            return this._lastExposureTimeMap[D] = F, !0
        }
        _sendEvents(A) {
            var B, Q;
            return Np(this, void 0, void 0, function*() {
                if (this._isLoggingDisabled) return this._saveFailedLogsToStorage(A), !1;
                try {
                    let D = Qr0._isUnloading() && this._network.isBeaconSupported() && ((Q = (B = this._options) === null || B === void 0 ? void 0 : B.networkConfig) === null || Q === void 0 ? void 0 : Q.networkOverrideFunc) == null;
                    if (this._emitter({
                            name: "pre_logs_flushed",
                            events: A
                        }), (D ? yield this._sendEventsViaBeacon(A): yield this._sendEventsViaPost(A)).success) return this._emitter({
                        name: "logs_flushed",
                        events: A
                    }), !0;
                    else return iB1.Log.warn("Failed to flush events."), this._saveFailedLogsToStorage(A), !1
                } catch (Z) {
                    return iB1.Log.warn("Failed to flush events."), !1
                }
            })
        }
        _sendEventsViaPost(A) {
            var B;
            return Np(this, void 0, void 0, function*() {
                let Q = yield this._network.post(this._getRequestData(A)), Z = (B = Q === null || Q === void 0 ? void 0 : Q.code) !== null && B !== void 0 ? B : -1;
                return {
                    success: Z >= 200 && Z < 300
                }
            })
        }
        _sendEventsViaBeacon(A) {
            return Np(this, void 0, void 0, function*() {
                return {
                    success: yield this._network.beacon(this._getRequestData(A))
                }
            })
        }
        _getRequestData(A) {
            return {
                sdkKey: this._sdkKey,
                data: {
                    events: A
                },
                urlConfig: this._logEventUrlConfig,
                retries: 3,
                isCompressable: !0,
                params: {
                    [Br0.NetworkParam.EventCount]: String(A.length)
                }
            }
        }
        _saveFailedLogsToStorage(A) {
            while (A.length > Vk9) A.shift();
            let B = this._getStorageKey();
            try {
                Lp._setObjectInStorage(B, A)
            } catch (Q) {
                iB1.Log.warn("Unable to save failed logs to storage")
            }
        }
        _retryFailedLogs(A) {
            let B = this._getStorageKey();
            (() => Np(this, void 0, void 0, function*() {
                if (!Lp.Storage.isReady()) yield Lp.Storage.isReadyResolver();
                let Q = Lp._getObjectFromStorage(B);
                if (!Q) return;
                if (A === cV1.Startup) Lp.Storage.removeItem(B);
                if ((yield this._sendEvents(Q)) && A === cV1.GainedFocus) Lp.Storage.removeItem(B)
            }))().catch(() => {
                iB1.Log.warn("Failed to flush stored logs")
            })
        }
        _getStorageKey() {
            return `statsig.failed_logs.${Gk9._DJB2(this._sdkKey)}`
        }
        _normalizeAndAppendEvent(A) {
            if (A.user) A.user = Object.assign({}, A.user), delete A.user.privateAttributes;
            let B = {},
                Q = this._getCurrentPageUrl();
            if (Q) B.statsigMetadata = {
                currentPage: Q
            };
            let Z = Object.assign(Object.assign({}, A), B);
            iB1.Log.debug("Enqueued Event:", Z), this._queue.push(Z)
        }
        _appendAndResetNonExposedChecks() {
            if (Object.keys(this._nonExposedChecks).length === 0) return;
            this._normalizeAndAppendEvent({
                eventName: "statsig::non_exposed_checks",
                user: null,
                time: Date.now(),
                metadata: {
                    checks: Object.assign({}, this._nonExposedChecks)
                }
            }), this._nonExposedChecks = {}
        }
        _getCurrentPageUrl() {
            var A;
            if (((A = this._options) === null || A === void 0 ? void 0 : A.includeCurrentPageUrlWithEvents) === !1) return;
            return xi1._getCurrentPageUrlSafe()
        }
        _startBackgroundFlushInterval() {
            var A, B;
            let Q = (B = (A = this._options) === null || A === void 0 ? void 0 : A.loggingIntervalMs) !== null && B !== void 0 ? B : Wk9,
                Z = setInterval(() => {
                    let D = nB1[this._sdkKey];
                    if (!D || D._flushIntervalId !== Z) clearInterval(Z);
                    else Yh._safeFlushAndForget(this._sdkKey)
                }, Q);
            this._flushIntervalId = Z
        }
    }
    Mp.EventLogger = Yh
});