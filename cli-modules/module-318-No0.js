var No0 = E((Sp) => {
    var q_9 = Sp && Sp.__awaiter || function(A, B, Q, Z) {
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
    Object.defineProperty(Sp, "__esModule", {
        value: !0
    });
    Sp.StatsigClientBase = void 0;
    Fh();
    var N_9 = Fh(),
        L_9 = ui1(),
        M_9 = vi1(),
        ai1 = hW(),
        R_9 = mi1(),
        O_9 = Ih(),
        T_9 = tV1(),
        eV1 = MO(),
        P_9 = 3000;
    class qo0 {
        constructor(A, B, Q, Z) {
            var D;
            this.loadingStatus = "Uninitialized", this._initializePromise = null, this._listeners = {};
            let G = this.$emt.bind(this);
            (Z === null || Z === void 0 ? void 0 : Z.logLevel) != null && (ai1.Log.level = Z.logLevel), (Z === null || Z === void 0 ? void 0 : Z.disableStorage) && eV1.Storage._setDisabled(!0), (Z === null || Z === void 0 ? void 0 : Z.initialSessionID) && T_9.StatsigSession.overrideInitialSessionID(Z.initialSessionID, A), (Z === null || Z === void 0 ? void 0 : Z.storageProvider) && eV1.Storage._setProvider(Z.storageProvider), this._sdkKey = A, this._options = Z !== null && Z !== void 0 ? Z : {}, this._memoCache = {}, this.overrideAdapter = (D = Z === null || Z === void 0 ? void 0 : Z.overrideAdapter) !== null && D !== void 0 ? D : null, this._logger = new M_9.EventLogger(A, G, Q, Z), this._errorBoundary = new L_9.ErrorBoundary(A, Z, G), this._errorBoundary.wrap(this), this._errorBoundary.wrap(B), this._errorBoundary.wrap(this._logger), Q.setErrorBoundary(this._errorBoundary), this.dataAdapter = B, this.dataAdapter.attach(A, Z), this.storageProvider = eV1.Storage, this._primeReadyRipcord(), S_9(A, this)
        }
        updateRuntimeOptions(A) {
            if (A.disableLogging != null) this._options.disableLogging = A.disableLogging, this._logger.setLoggingDisabled(A.disableLogging);
            if (A.disableStorage != null) this._options.disableStorage = A.disableStorage, eV1.Storage._setDisabled(A.disableStorage)
        }
        flush() {
            return this._logger.flush()
        }
        shutdown() {
            return q_9(this, void 0, void 0, function*() {
                this.$emt({
                    name: "pre_shutdown"
                }), this._setStatus("Uninitialized", null), this._initializePromise = null, yield this._logger.stop()
            })
        }
        on(A, B) {
            if (!this._listeners[A]) this._listeners[A] = [];
            this._listeners[A].push(B)
        }
        off(A, B) {
            if (this._listeners[A]) {
                let Q = this._listeners[A].indexOf(B);
                if (Q !== -1) this._listeners[A].splice(Q, 1)
            }
        }
        $on(A, B) {
            B.__isInternal = !0, this.on(A, B)
        }
        $emt(A) {
            var B;
            let Q = (Z) => {
                try {
                    Z(A)
                } catch (D) {
                    if (Z.__isInternal === !0) {
                        this._errorBoundary.logError(`__emit:${A.name}`, D);
                        return
                    }
                    ai1.Log.error("An error occurred in a StatsigClientEvent listener. This is not an issue with Statsig.", A)
                }
            };
            if (this._listeners[A.name]) this._listeners[A.name].forEach((Z) => Q(Z));
            (B = this._listeners["*"]) === null || B === void 0 || B.forEach(Q)
        }
        _setStatus(A, B) {
            this.loadingStatus = A, this._memoCache = {}, this.$emt({
                name: "values_updated",
                status: A,
                values: B
            })
        }
        _enqueueExposure(A, B, Q) {
            if ((Q === null || Q === void 0 ? void 0 : Q.disableExposureLog) === !0) {
                this._logger.incrementNonExposureCount(A);
                return
            }
            this._logger.enqueue(B)
        }
        _memoize(A, B) {
            return (Q, Z) => {
                if (this._options.disableEvaluationMemoization) return B(Q, Z);
                let D = R_9.createMemoKey(A, Q, Z);
                if (!D) return B(Q, Z);
                if (!(D in this._memoCache)) {
                    if (Object.keys(this._memoCache).length >= P_9) this._memoCache = {};
                    this._memoCache[D] = B(Q, Z)
                }
                return this._memoCache[D]
            }
        }
    }
    Sp.StatsigClientBase = qo0;

    function S_9(A, B) {
        var Q;
        if (O_9._isServerEnv()) return;
        let Z = N_9._getStatsigGlobal(),
            D = (Q = Z.instances) !== null && Q !== void 0 ? Q : {},
            G = B;
        if (D[A] != null) ai1.Log.warn("Creating multiple Statsig clients with the same SDK key can lead to unexpected behavior. Multi-instance support requires different SDK keys.");
        if (D[A] = G, !Z.firstInstance) Z.firstInstance = G;
        Z.instances = D, __STATSIG__ = Z
    }
});