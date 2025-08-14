var u1B = E((h1B) => {
    var JV0;
    Object.defineProperty(h1B, "__esModule", {
        value: !0
    });
    h1B.OutlierDetectionLoadBalancer = h1B.OutlierDetectionLoadBalancingConfig = void 0;
    h1B.setup = U$6;
    var Y$6 = NE(),
        _1B = b6(),
        Em = tX0(),
        x1B = QV0(),
        W$6 = Fm(),
        J$6 = XP1(),
        X$6 = Yx(),
        XV0 = LE(),
        V$6 = AS1(),
        K$6 = G7(),
        C$6 = "outlier_detection";

    function NI(A) {
        K$6.trace(_1B.LogVerbosity.DEBUG, C$6, A)
    }
    var CV0 = "outlier_detection",
        H$6 = ((JV0 = process.env.GRPC_EXPERIMENTAL_ENABLE_OUTLIER_DETECTION) !== null && JV0 !== void 0 ? JV0 : "true") === "true",
        z$6 = {
            stdev_factor: 1900,
            enforcement_percentage: 100,
            minimum_hosts: 5,
            request_volume: 100
        },
        E$6 = {
            threshold: 85,
            enforcement_percentage: 100,
            minimum_hosts: 5,
            request_volume: 50
        };

    function lt(A, B, Q, Z) {
        if (B in A && A[B] !== void 0 && typeof A[B] !== Q) {
            let D = Z ? `${Z}.${B}` : B;
            throw new Error(`outlier detection config ${D} parse error: expected ${Q}, got ${typeof A[B]}`)
        }
    }

    function VV0(A, B, Q) {
        let Z = Q ? `${Q}.${B}` : B;
        if (B in A && A[B] !== void 0) {
            if (!Em.isDuration(A[B])) throw new Error(`outlier detection config ${Z} parse error: expected Duration, got ${typeof A[B]}`);
            if (!(A[B].seconds >= 0 && A[B].seconds <= 315576000000 && A[B].nanos >= 0 && A[B].nanos <= 999999999)) throw new Error(`outlier detection config ${Z} parse error: values out of range for non-negative Duaration`)
        }
    }

    function KS1(A, B, Q) {
        let Z = Q ? `${Q}.${B}` : B;
        if (lt(A, B, "number", Q), B in A && A[B] !== void 0 && !(A[B] >= 0 && A[B] <= 100)) throw new Error(`outlier detection config ${Z} parse error: value out of range for percentage (0-100)`)
    }
    class w71 {
        constructor(A, B, Q, Z, D, G, F) {
            if (this.childPolicy = F, F.getLoadBalancerName() === "pick_first") throw new Error("outlier_detection LB policy cannot have a pick_first child policy");
            this.intervalMs = A !== null && A !== void 0 ? A : 1e4, this.baseEjectionTimeMs = B !== null && B !== void 0 ? B : 30000, this.maxEjectionTimeMs = Q !== null && Q !== void 0 ? Q : 300000, this.maxEjectionPercent = Z !== null && Z !== void 0 ? Z : 10, this.successRateEjection = D ? Object.assign(Object.assign({}, z$6), D) : null, this.failurePercentageEjection = G ? Object.assign(Object.assign({}, E$6), G) : null
        }
        getLoadBalancerName() {
            return CV0
        }
        toJsonObject() {
            var A, B;
            return {
                outlier_detection: {
                    interval: Em.msToDuration(this.intervalMs),
                    base_ejection_time: Em.msToDuration(this.baseEjectionTimeMs),
                    max_ejection_time: Em.msToDuration(this.maxEjectionTimeMs),
                    max_ejection_percent: this.maxEjectionPercent,
                    success_rate_ejection: (A = this.successRateEjection) !== null && A !== void 0 ? A : void 0,
                    failure_percentage_ejection: (B = this.failurePercentageEjection) !== null && B !== void 0 ? B : void 0,
                    child_policy: [this.childPolicy.toJsonObject()]
                }
            }
        }
        getIntervalMs() {
            return this.intervalMs
        }
        getBaseEjectionTimeMs() {
            return this.baseEjectionTimeMs
        }
        getMaxEjectionTimeMs() {
            return this.maxEjectionTimeMs
        }
        getMaxEjectionPercent() {
            return this.maxEjectionPercent
        }
        getSuccessRateEjectionConfig() {
            return this.successRateEjection
        }
        getFailurePercentageEjectionConfig() {
            return this.failurePercentageEjection
        }
        getChildPolicy() {
            return this.childPolicy
        }
        static createFromJson(A) {
            var B;
            if (VV0(A, "interval"), VV0(A, "base_ejection_time"), VV0(A, "max_ejection_time"), KS1(A, "max_ejection_percent"), "success_rate_ejection" in A && A.success_rate_ejection !== void 0) {
                if (typeof A.success_rate_ejection !== "object") throw new Error("outlier detection config success_rate_ejection must be an object");
                lt(A.success_rate_ejection, "stdev_factor", "number", "success_rate_ejection"), KS1(A.success_rate_ejection, "enforcement_percentage", "success_rate_ejection"), lt(A.success_rate_ejection, "minimum_hosts", "number", "success_rate_ejection"), lt(A.success_rate_ejection, "request_volume", "number", "success_rate_ejection")
            }
            if ("failure_percentage_ejection" in A && A.failure_percentage_ejection !== void 0) {
                if (typeof A.failure_percentage_ejection !== "object") throw new Error("outlier detection config failure_percentage_ejection must be an object");
                KS1(A.failure_percentage_ejection, "threshold", "failure_percentage_ejection"), KS1(A.failure_percentage_ejection, "enforcement_percentage", "failure_percentage_ejection"), lt(A.failure_percentage_ejection, "minimum_hosts", "number", "failure_percentage_ejection"), lt(A.failure_percentage_ejection, "request_volume", "number", "failure_percentage_ejection")
            }
            if (!("child_policy" in A) || !Array.isArray(A.child_policy)) throw new Error("outlier detection config child_policy must be an array");
            let Q = W$6.selectLbConfigFromList(A.child_policy);
            if (!Q) throw new Error("outlier detection config child_policy: no valid recognized policy found");
            return new w71(A.interval ? Em.durationToMs(A.interval) : null, A.base_ejection_time ? Em.durationToMs(A.base_ejection_time) : null, A.max_ejection_time ? Em.durationToMs(A.max_ejection_time) : null, (B = A.max_ejection_percent) !== null && B !== void 0 ? B : null, A.success_rate_ejection, A.failure_percentage_ejection, Q)
        }
    }
    h1B.OutlierDetectionLoadBalancingConfig = w71;
    class v1B extends V$6.BaseSubchannelWrapper {
        constructor(A, B) {
            super(A);
            this.mapEntry = B, this.refCount = 0
        }
        ref() {
            this.child.ref(), this.refCount += 1
        }
        unref() {
            if (this.child.unref(), this.refCount -= 1, this.refCount <= 0) {
                if (this.mapEntry) {
                    let A = this.mapEntry.subchannelWrappers.indexOf(this);
                    if (A >= 0) this.mapEntry.subchannelWrappers.splice(A, 1)
                }
            }
        }
        eject() {
            this.setHealthy(!1)
        }
        uneject() {
            this.setHealthy(!0)
        }
        getMapEntry() {
            return this.mapEntry
        }
        getWrappedSubchannel() {
            return this.child
        }
    }

    function KV0() {
        return {
            success: 0,
            failure: 0
        }
    }
    class b1B {
        constructor() {
            this.activeBucket = KV0(), this.inactiveBucket = KV0()
        }
        addSuccess() {
            this.activeBucket.success += 1
        }
        addFailure() {
            this.activeBucket.failure += 1
        }
        switchBuckets() {
            this.inactiveBucket = this.activeBucket, this.activeBucket = KV0()
        }
        getLastSuccesses() {
            return this.inactiveBucket.success
        }
        getLastFailures() {
            return this.inactiveBucket.failure
        }
    }
    class f1B {
        constructor(A, B) {
            this.wrappedPicker = A, this.countCalls = B
        }
        pick(A) {
            let B = this.wrappedPicker.pick(A);
            if (B.pickResultType === X$6.PickResultType.COMPLETE) {
                let Q = B.subchannel,
                    Z = Q.getMapEntry();
                if (Z) {
                    let D = B.onCallEnded;
                    if (this.countCalls) D = (G) => {
                        var F;
                        if (G === _1B.Status.OK) Z.counter.addSuccess();
                        else Z.counter.addFailure();
                        (F = B.onCallEnded) === null || F === void 0 || F.call(B, G)
                    };
                    return Object.assign(Object.assign({}, B), {
                        subchannel: Q.getWrappedSubchannel(),
                        onCallEnded: D
                    })
                } else return Object.assign(Object.assign({}, B), {
                    subchannel: Q.getWrappedSubchannel()
                })
            } else return B
        }
    }
    class HV0 {
        constructor(A) {
            this.entryMap = new XV0.EndpointMap, this.latestConfig = null, this.timerStartTime = null, this.childBalancer = new J$6.ChildLoadBalancerHandler(x1B.createChildChannelControlHelper(A, {
                createSubchannel: (B, Q) => {
                    let Z = A.createSubchannel(B, Q),
                        D = this.entryMap.getForSubchannelAddress(B),
                        G = new v1B(Z, D);
                    if ((D === null || D === void 0 ? void 0 : D.currentEjectionTimestamp) !== null) G.eject();
                    return D === null || D === void 0 || D.subchannelWrappers.push(G), G
                },
                updateState: (B, Q, Z) => {
                    if (B === Y$6.ConnectivityState.READY) A.updateState(B, new f1B(Q, this.isCountingEnabled()), Z);
                    else A.updateState(B, Q, Z)
                }
            })), this.ejectionTimer = setInterval(() => {}, 0), clearInterval(this.ejectionTimer)
        }
        isCountingEnabled() {
            return this.latestConfig !== null && (this.latestConfig.getSuccessRateEjectionConfig() !== null || this.latestConfig.getFailurePercentageEjectionConfig() !== null)
        }
        getCurrentEjectionPercent() {
            let A = 0;
            for (let B of this.entryMap.values())
                if (B.currentEjectionTimestamp !== null) A += 1;
            return A * 100 / this.entryMap.size
        }
        runSuccessRateCheck(A) {
            if (!this.latestConfig) return;
            let B = this.latestConfig.getSuccessRateEjectionConfig();
            if (!B) return;
            NI("Running success rate check");
            let Q = B.request_volume,
                Z = 0,
                D = [];
            for (let [J, X] of this.entryMap.entries()) {
                let V = X.counter.getLastSuccesses(),
                    K = X.counter.getLastFailures();
                if (NI("Stats for " + XV0.endpointToString(J) + ": successes=" + V + " failures=" + K + " targetRequestVolume=" + Q), V + K >= Q) Z += 1, D.push(V / (V + K))
            }
            if (NI("Found " + Z + " success rate candidates; currentEjectionPercent=" + this.getCurrentEjectionPercent() + " successRates=[" + D + "]"), Z < B.minimum_hosts) return;
            let G = D.reduce((J, X) => J + X) / D.length,
                F = 0;
            for (let J of D) {
                let X = J - G;
                F += X * X
            }
            let I = F / D.length,
                Y = Math.sqrt(I),
                W = G - Y * (B.stdev_factor / 1000);
            NI("stdev=" + Y + " ejectionThreshold=" + W);
            for (let [J, X] of this.entryMap.entries()) {
                if (this.getCurrentEjectionPercent() >= this.latestConfig.getMaxEjectionPercent()) break;
                let V = X.counter.getLastSuccesses(),
                    K = X.counter.getLastFailures();
                if (V + K < Q) continue;
                let C = V / (V + K);
                if (NI("Checking candidate " + J + " successRate=" + C), C < W) {
                    let H = Math.random() * 100;
                    if (NI("Candidate " + J + " randomNumber=" + H + " enforcement_percentage=" + B.enforcement_percentage), H < B.enforcement_percentage) NI("Ejecting candidate " + J), this.eject(X, A)
                }
            }
        }
        runFailurePercentageCheck(A) {
            if (!this.latestConfig) return;
            let B = this.latestConfig.getFailurePercentageEjectionConfig();
            if (!B) return;
            NI("Running failure percentage check. threshold=" + B.threshold + " request volume threshold=" + B.request_volume);
            let Q = 0;
            for (let Z of this.entryMap.values()) {
                let D = Z.counter.getLastSuccesses(),
                    G = Z.counter.getLastFailures();
                if (D + G >= B.request_volume) Q += 1
            }
            if (Q < B.minimum_hosts) return;
            for (let [Z, D] of this.entryMap.entries()) {
                if (this.getCurrentEjectionPercent() >= this.latestConfig.getMaxEjectionPercent()) break;
                let G = D.counter.getLastSuccesses(),
                    F = D.counter.getLastFailures();
                if (NI("Candidate successes=" + G + " failures=" + F), G + F < B.request_volume) continue;
                if (F * 100 / (F + G) > B.threshold) {
                    let Y = Math.random() * 100;
                    if (NI("Candidate " + Z + " randomNumber=" + Y + " enforcement_percentage=" + B.enforcement_percentage), Y < B.enforcement_percentage) NI("Ejecting candidate " + Z), this.eject(D, A)
                }
            }
        }
        eject(A, B) {
            A.currentEjectionTimestamp = new Date, A.ejectionTimeMultiplier += 1;
            for (let Q of A.subchannelWrappers) Q.eject()
        }
        uneject(A) {
            A.currentEjectionTimestamp = null;
            for (let B of A.subchannelWrappers) B.uneject()
        }
        switchAllBuckets() {
            for (let A of this.entryMap.values()) A.counter.switchBuckets()
        }
        startTimer(A) {
            var B, Q;
            this.ejectionTimer = setTimeout(() => this.runChecks(), A), (Q = (B = this.ejectionTimer).unref) === null || Q === void 0 || Q.call(B)
        }
        runChecks() {
            let A = new Date;
            if (NI("Ejection timer running"), this.switchAllBuckets(), !this.latestConfig) return;
            this.timerStartTime = A, this.startTimer(this.latestConfig.getIntervalMs()), this.runSuccessRateCheck(A), this.runFailurePercentageCheck(A);
            for (let [B, Q] of this.entryMap.entries())
                if (Q.currentEjectionTimestamp === null) {
                    if (Q.ejectionTimeMultiplier > 0) Q.ejectionTimeMultiplier -= 1
                } else {
                    let Z = this.latestConfig.getBaseEjectionTimeMs(),
                        D = this.latestConfig.getMaxEjectionTimeMs(),
                        G = new Date(Q.currentEjectionTimestamp.getTime());
                    if (G.setMilliseconds(G.getMilliseconds() + Math.min(Z * Q.ejectionTimeMultiplier, Math.max(Z, D))), G < new Date) NI("Unejecting " + B), this.uneject(Q)
                }
        }
        updateAddressList(A, B, Q) {
            if (!(B instanceof w71)) return;
            NI("Received update with config: " + JSON.stringify(B.toJsonObject(), void 0, 2));
            for (let D of A)
                if (!this.entryMap.has(D)) NI("Adding map entry for " + XV0.endpointToString(D)), this.entryMap.set(D, {
                    counter: new b1B,
                    currentEjectionTimestamp: null,
                    ejectionTimeMultiplier: 0,
                    subchannelWrappers: []
                });
            this.entryMap.deleteMissing(A);
            let Z = B.getChildPolicy();
            if (this.childBalancer.updateAddressList(A, Z, Q), B.getSuccessRateEjectionConfig() || B.getFailurePercentageEjectionConfig())
                if (this.timerStartTime) {
                    NI("Previous timer existed. Replacing timer"), clearTimeout(this.ejectionTimer);
                    let D = B.getIntervalMs() - (new Date().getTime() - this.timerStartTime.getTime());
                    this.startTimer(D)
                } else NI("Starting new timer"), this.timerStartTime = new Date, this.startTimer(B.getIntervalMs()), this.switchAllBuckets();
            else {
                NI("Counting disabled. Cancelling timer."), this.timerStartTime = null, clearTimeout(this.ejectionTimer);
                for (let D of this.entryMap.values()) this.uneject(D), D.ejectionTimeMultiplier = 0
            }
            this.latestConfig = B
        }
        exitIdle() {
            this.childBalancer.exitIdle()
        }
        resetBackoff() {
            this.childBalancer.resetBackoff()
        }
        destroy() {
            clearTimeout(this.ejectionTimer), this.childBalancer.destroy()
        }
        getTypeName() {
            return CV0
        }
    }
    h1B.OutlierDetectionLoadBalancer = HV0;

    function U$6() {
        if (H$6) x1B.registerLoadBalancerType(CV0, HV0, w71)
    }
});