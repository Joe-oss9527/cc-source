var Qt0 = E((rB1) => {
    var ei1 = rB1 && rB1.__awaiter || function(A, B, Q, Z) {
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
    Object.defineProperty(rB1, "__esModule", {
        value: !0
    });
    var r4 = Jy(),
        Wx9 = do0(),
        Jx9 = oi1(),
        Bt0 = to0(),
        Xx9 = At0();
    class DK1 extends r4.StatsigClientBase {
        static instance(A) {
            let B = r4._getStatsigGlobal().instance(A);
            if (B instanceof DK1) return B;
            return r4.Log.warn(r4._isServerEnv() ? "StatsigClient.instance is not supported in server environments" : "Unable to find StatsigClient instance"), new DK1(A !== null && A !== void 0 ? A : "", {})
        }
        constructor(A, B, Q = null) {
            var Z, D;
            r4.SDKType._setClientType(A, "javascript-client");
            let G = new Jx9.default(Q, (I) => {
                this.$emt(I)
            });
            super(A, (Z = Q === null || Q === void 0 ? void 0 : Q.dataAdapter) !== null && Z !== void 0 ? Z : new Xx9.StatsigEvaluationsDataAdapter, G, Q);
            this.getFeatureGate = this._memoize(r4.MemoPrefix._gate, this._getFeatureGateImpl.bind(this)), this.getDynamicConfig = this._memoize(r4.MemoPrefix._dynamicConfig, this._getDynamicConfigImpl.bind(this)), this.getExperiment = this._memoize(r4.MemoPrefix._experiment, this._getExperimentImpl.bind(this)), this.getLayer = this._memoize(r4.MemoPrefix._layer, this._getLayerImpl.bind(this)), this.getParameterStore = this._memoize(r4.MemoPrefix._paramStore, this._getParameterStoreImpl.bind(this)), this._store = new Wx9.default(A), this._network = G, this._user = this._configureUser(B, Q);
            let F = (D = Q === null || Q === void 0 ? void 0 : Q.plugins) !== null && D !== void 0 ? D : [];
            for (let I of F) I.bind(this)
        }
        initializeSync(A) {
            var B;
            if (this.loadingStatus !== "Uninitialized") return r4.createUpdateDetails(!0, this._store.getSource(), -1, null, null, ["MultipleInitializations", ...(B = this._store.getWarnings()) !== null && B !== void 0 ? B : []]);
            return this._logger.start(), this.updateUserSync(this._user, A)
        }
        initializeAsync(A) {
            return ei1(this, void 0, void 0, function*() {
                if (this._initializePromise) return this._initializePromise;
                return this._initializePromise = this._initializeAsyncImpl(A), this._initializePromise
            })
        }
        updateUserSync(A, B) {
            var Q;
            let Z = performance.now(),
                D = [...(Q = this._store.getWarnings()) !== null && Q !== void 0 ? Q : []];
            this._resetForUser(A);
            let G = this.dataAdapter.getDataSync(this._user);
            if (G == null) D.push("NoCachedValues");
            this._store.setValues(G, this._user), this._finalizeUpdate(G);
            let F = B === null || B === void 0 ? void 0 : B.disableBackgroundCacheRefresh;
            if (F === !0 || F == null && (G === null || G === void 0 ? void 0 : G.source) === "Bootstrap") return r4.createUpdateDetails(!0, this._store.getSource(), performance.now() - Z, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), D);
            return this._runPostUpdate(G !== null && G !== void 0 ? G : null, this._user), r4.createUpdateDetails(!0, this._store.getSource(), performance.now() - Z, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), D)
        }
        updateUserAsync(A, B) {
            return ei1(this, void 0, void 0, function*() {
                this._resetForUser(A);
                let Q = this._user;
                r4.Diagnostics._markInitOverallStart(this._sdkKey);
                let Z = this.dataAdapter.getDataSync(Q);
                if (this._store.setValues(Z, this._user), this._setStatus("Loading", Z), Z = yield this.dataAdapter.getDataAsync(Z, Q, B), Q !== this._user) return r4.createUpdateDetails(!1, this._store.getSource(), -1, new Error("User changed during update"), this._network.getLastUsedInitUrlAndReset());
                let D = !1;
                if (Z != null) r4.Diagnostics._markInitProcessStart(this._sdkKey), D = this._store.setValues(Z, this._user), r4.Diagnostics._markInitProcessEnd(this._sdkKey, {
                    success: D
                });
                if (this._finalizeUpdate(Z), !D) this._errorBoundary.attachErrorIfNoneExists(r4.UPDATE_DETAIL_ERROR_MESSAGES.NO_NETWORK_DATA), this.$emt({
                    name: "initialization_failure"
                });
                r4.Diagnostics._markInitOverallEnd(this._sdkKey, D, this._store.getCurrentSourceDetails());
                let G = r4.Diagnostics._enqueueDiagnosticsEvent(this._user, this._logger, this._sdkKey, this._options);
                return r4.createUpdateDetails(D, this._store.getSource(), G, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), this._store.getWarnings())
            })
        }
        getContext() {
            return {
                sdkKey: this._sdkKey,
                options: this._options,
                values: this._store.getValues(),
                user: JSON.parse(JSON.stringify(this._user)),
                errorBoundary: this._errorBoundary,
                session: r4.StatsigSession.get(this._sdkKey),
                stableID: r4.StableID.get(this._sdkKey)
            }
        }
        checkGate(A, B) {
            return this.getFeatureGate(A, B).value
        }
        logEvent(A, B, Q) {
            let Z = typeof A === "string" ? {
                eventName: A,
                value: B,
                metadata: Q
            } : A;
            this._logger.enqueue(Object.assign(Object.assign({}, Z), {
                user: this._user,
                time: Date.now()
            }))
        }
        _primeReadyRipcord() {
            this.$on("error", () => {
                this.loadingStatus === "Loading" && this._finalizeUpdate(null)
            })
        }
        _initializeAsyncImpl(A) {
            return ei1(this, void 0, void 0, function*() {
                if (!r4.Storage.isReady()) yield r4.Storage.isReadyResolver();
                return this._logger.start(), this.updateUserAsync(this._user, A)
            })
        }
        _finalizeUpdate(A) {
            this._store.finalize(), this._setStatus("Ready", A)
        }
        _runPostUpdate(A, B) {
            this.dataAdapter.getDataAsync(A, B, {
                priority: "low"
            }).catch((Q) => {
                r4.Log.error("An error occurred after update.", Q)
            })
        }
        _resetForUser(A) {
            this._logger.reset(), this._store.reset(), this._user = this._configureUser(A, this._options)
        }
        _configureUser(A, B) {
            var Q;
            let Z = r4._normalizeUser(A, B),
                D = (Q = Z.customIDs) === null || Q === void 0 ? void 0 : Q.stableID;
            if (D) r4.StableID.setOverride(D, this._sdkKey);
            return Z
        }
        _getFeatureGateImpl(A, B) {
            var Q, Z;
            let {
                result: D,
                details: G
            } = this._store.getGate(A), F = r4._makeFeatureGate(A, G, D), I = (Z = (Q = this.overrideAdapter) === null || Q === void 0 ? void 0 : Q.getGateOverride) === null || Z === void 0 ? void 0 : Z.call(Q, F, this._user, B), Y = I !== null && I !== void 0 ? I : F;
            return this._enqueueExposure(A, r4._createGateExposure(this._user, Y, this._store.getExposureMapping()), B), this.$emt({
                name: "gate_evaluation",
                gate: Y
            }), Y
        }
        _getDynamicConfigImpl(A, B) {
            var Q, Z;
            let {
                result: D,
                details: G
            } = this._store.getConfig(A), F = r4._makeDynamicConfig(A, G, D), I = (Z = (Q = this.overrideAdapter) === null || Q === void 0 ? void 0 : Q.getDynamicConfigOverride) === null || Z === void 0 ? void 0 : Z.call(Q, F, this._user, B), Y = I !== null && I !== void 0 ? I : F;
            return this._enqueueExposure(A, r4._createConfigExposure(this._user, Y, this._store.getExposureMapping()), B), this.$emt({
                name: "dynamic_config_evaluation",
                dynamicConfig: Y
            }), Y
        }
        _getExperimentImpl(A, B) {
            var Q, Z, D, G;
            let {
                result: F,
                details: I
            } = this._store.getConfig(A), Y = r4._makeExperiment(A, I, F);
            if (Y.__evaluation != null) Y.__evaluation.secondary_exposures = r4._mapExposures((Z = (Q = Y.__evaluation) === null || Q === void 0 ? void 0 : Q.secondary_exposures) !== null && Z !== void 0 ? Z : [], this._store.getExposureMapping());
            let W = (G = (D = this.overrideAdapter) === null || D === void 0 ? void 0 : D.getExperimentOverride) === null || G === void 0 ? void 0 : G.call(D, Y, this._user, B),
                J = W !== null && W !== void 0 ? W : Y;
            return this._enqueueExposure(A, r4._createConfigExposure(this._user, J, this._store.getExposureMapping()), B), this.$emt({
                name: "experiment_evaluation",
                experiment: J
            }), J
        }
        _getLayerImpl(A, B) {
            var Q, Z, D;
            let {
                result: G,
                details: F
            } = this._store.getLayer(A), I = r4._makeLayer(A, F, G), Y = (Z = (Q = this.overrideAdapter) === null || Q === void 0 ? void 0 : Q.getLayerOverride) === null || Z === void 0 ? void 0 : Z.call(Q, I, this._user, B);
            if (B === null || B === void 0 ? void 0 : B.disableExposureLog) this._logger.incrementNonExposureCount(A);
            let W = r4._mergeOverride(I, Y, (D = Y === null || Y === void 0 ? void 0 : Y.__value) !== null && D !== void 0 ? D : I.__value, (J) => {
                if (B === null || B === void 0 ? void 0 : B.disableExposureLog) return;
                this._enqueueExposure(A, r4._createLayerParameterExposure(this._user, W, J, this._store.getExposureMapping()), B)
            });
            return this.$emt({
                name: "layer_evaluation",
                layer: W
            }), W
        }
        _getParameterStoreImpl(A, B) {
            var Q, Z;
            let {
                result: D,
                details: G
            } = this._store.getParamStore(A);
            this._logger.incrementNonExposureCount(A);
            let F = {
                    name: A,
                    details: G,
                    __configuration: D,
                    get: Bt0._makeParamStoreGetter(this, D, B)
                },
                I = (Z = (Q = this.overrideAdapter) === null || Q === void 0 ? void 0 : Q.getParamStoreOverride) === null || Z === void 0 ? void 0 : Z.call(Q, F, B);
            if (I != null) F.__configuration = I.config, F.details = I.details, F.get = Bt0._makeParamStoreGetter(this, I.config, B);
            return F
        }
    }
    rB1.default = DK1
});