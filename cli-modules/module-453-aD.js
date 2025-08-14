var aD = E((X05, G5A) => {
    var {
        defineProperty: QH1,
        getOwnPropertyDescriptor: ze9,
        getOwnPropertyNames: Ee9
    } = Object, Ue9 = Object.prototype.hasOwnProperty, Kw = (A, B) => QH1(A, "name", {
        value: B,
        configurable: !0
    }), we9 = (A, B) => {
        for (var Q in B) QH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, $e9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Ee9(B))
                if (!Ue9.call(A, D) && D !== Q) QH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ze9(B, D)) || Z.enumerable
                })
        }
        return A
    }, qe9 = (A) => $e9(QH1({}, "__esModule", {
        value: !0
    }), A), t8A = {};
    we9(t8A, {
        AdaptiveRetryStrategy: () => Te9,
        ConfiguredRetryStrategy: () => Pe9,
        DEFAULT_MAX_ATTEMPTS: () => Js1,
        DEFAULT_RETRY_DELAY_BASE: () => P91,
        DEFAULT_RETRY_MODE: () => Ne9,
        DefaultRateLimiter: () => A5A,
        INITIAL_RETRY_TOKENS: () => Xs1,
        INVOCATION_ID_HEADER: () => Me9,
        MAXIMUM_RETRY_DELAY: () => Vs1,
        NO_RETRY_INCREMENT: () => D5A,
        REQUEST_HEADER: () => Re9,
        RETRY_COST: () => Q5A,
        RETRY_MODES: () => e8A,
        StandardRetryStrategy: () => Ks1,
        THROTTLING_RETRY_DELAY_BASE: () => B5A,
        TIMEOUT_RETRY_COST: () => Z5A
    });
    G5A.exports = qe9(t8A);
    var e8A = ((A) => {
            return A.STANDARD = "standard", A.ADAPTIVE = "adaptive", A
        })(e8A || {}),
        Js1 = 3,
        Ne9 = "standard",
        Le9 = Ws1(),
        A5A = class A {
            constructor(B) {
                this.currentCapacity = 0, this.enabled = !1, this.lastMaxRate = 0, this.measuredTxRate = 0, this.requestCount = 0, this.lastTimestamp = 0, this.timeWindow = 0, this.beta = B?.beta ?? 0.7, this.minCapacity = B?.minCapacity ?? 1, this.minFillRate = B?.minFillRate ?? 0.5, this.scaleConstant = B?.scaleConstant ?? 0.4, this.smooth = B?.smooth ?? 0.8;
                let Q = this.getCurrentTimeInSeconds();
                this.lastThrottleTime = Q, this.lastTxRateBucket = Math.floor(this.getCurrentTimeInSeconds()), this.fillRate = this.minFillRate, this.maxCapacity = this.minCapacity
            }
            static {
                Kw(this, "DefaultRateLimiter")
            }
            static {
                this.setTimeoutFn = setTimeout
            }
            getCurrentTimeInSeconds() {
                return Date.now() / 1000
            }
            async getSendToken() {
                return this.acquireTokenBucket(1)
            }
            async acquireTokenBucket(B) {
                if (!this.enabled) return;
                if (this.refillTokenBucket(), B > this.currentCapacity) {
                    let Q = (B - this.currentCapacity) / this.fillRate * 1000;
                    await new Promise((Z) => A.setTimeoutFn(Z, Q))
                }
                this.currentCapacity = this.currentCapacity - B
            }
            refillTokenBucket() {
                let B = this.getCurrentTimeInSeconds();
                if (!this.lastTimestamp) {
                    this.lastTimestamp = B;
                    return
                }
                let Q = (B - this.lastTimestamp) * this.fillRate;
                this.currentCapacity = Math.min(this.maxCapacity, this.currentCapacity + Q), this.lastTimestamp = B
            }
            updateClientSendingRate(B) {
                let Q;
                if (this.updateMeasuredRate(), Le9.isThrottlingError(B)) {
                    let D = !this.enabled ? this.measuredTxRate : Math.min(this.measuredTxRate, this.fillRate);
                    this.lastMaxRate = D, this.calculateTimeWindow(), this.lastThrottleTime = this.getCurrentTimeInSeconds(), Q = this.cubicThrottle(D), this.enableTokenBucket()
                } else this.calculateTimeWindow(), Q = this.cubicSuccess(this.getCurrentTimeInSeconds());
                let Z = Math.min(Q, 2 * this.measuredTxRate);
                this.updateTokenBucketRate(Z)
            }
            calculateTimeWindow() {
                this.timeWindow = this.getPrecise(Math.pow(this.lastMaxRate * (1 - this.beta) / this.scaleConstant, 0.3333333333333333))
            }
            cubicThrottle(B) {
                return this.getPrecise(B * this.beta)
            }
            cubicSuccess(B) {
                return this.getPrecise(this.scaleConstant * Math.pow(B - this.lastThrottleTime - this.timeWindow, 3) + this.lastMaxRate)
            }
            enableTokenBucket() {
                this.enabled = !0
            }
            updateTokenBucketRate(B) {
                this.refillTokenBucket(), this.fillRate = Math.max(B, this.minFillRate), this.maxCapacity = Math.max(B, this.minCapacity), this.currentCapacity = Math.min(this.currentCapacity, this.maxCapacity)
            }
            updateMeasuredRate() {
                let B = this.getCurrentTimeInSeconds(),
                    Q = Math.floor(B * 2) / 2;
                if (this.requestCount++, Q > this.lastTxRateBucket) {
                    let Z = this.requestCount / (Q - this.lastTxRateBucket);
                    this.measuredTxRate = this.getPrecise(Z * this.smooth + this.measuredTxRate * (1 - this.smooth)), this.requestCount = 0, this.lastTxRateBucket = Q
                }
            }
            getPrecise(B) {
                return parseFloat(B.toFixed(8))
            }
        },
        P91 = 100,
        Vs1 = 20000,
        B5A = 500,
        Xs1 = 500,
        Q5A = 5,
        Z5A = 10,
        D5A = 1,
        Me9 = "amz-sdk-invocation-id",
        Re9 = "amz-sdk-request",
        Oe9 = Kw(() => {
            let A = P91;
            return {
                computeNextBackoffDelay: Kw((Z) => {
                    return Math.floor(Math.min(Vs1, Math.random() * 2 ** Z * A))
                }, "computeNextBackoffDelay"),
                setDelayBase: Kw((Z) => {
                    A = Z
                }, "setDelayBase")
            }
        }, "getDefaultRetryBackoffStrategy"),
        o8A = Kw(({
            retryDelay: A,
            retryCount: B,
            retryCost: Q
        }) => {
            return {
                getRetryCount: Kw(() => B, "getRetryCount"),
                getRetryDelay: Kw(() => Math.min(Vs1, A), "getRetryDelay"),
                getRetryCost: Kw(() => Q, "getRetryCost")
            }
        }, "createDefaultRetryToken"),
        Ks1 = class {
            constructor(A) {
                this.maxAttempts = A, this.mode = "standard", this.capacity = Xs1, this.retryBackoffStrategy = Oe9(), this.maxAttemptsProvider = typeof A === "function" ? A : async () => A
            }
            static {
                Kw(this, "StandardRetryStrategy")
            }
            async acquireInitialRetryToken(A) {
                return o8A({
                    retryDelay: P91,
                    retryCount: 0
                })
            }
            async refreshRetryTokenForRetry(A, B) {
                let Q = await this.getMaxAttempts();
                if (this.shouldRetry(A, B, Q)) {
                    let Z = B.errorType;
                    this.retryBackoffStrategy.setDelayBase(Z === "THROTTLING" ? B5A : P91);
                    let D = this.retryBackoffStrategy.computeNextBackoffDelay(A.getRetryCount()),
                        G = B.retryAfterHint ? Math.max(B.retryAfterHint.getTime() - Date.now() || 0, D) : D,
                        F = this.getCapacityCost(Z);
                    return this.capacity -= F, o8A({
                        retryDelay: G,
                        retryCount: A.getRetryCount() + 1,
                        retryCost: F
                    })
                }
                throw new Error("No retry token available")
            }
            recordSuccess(A) {
                this.capacity = Math.max(Xs1, this.capacity + (A.getRetryCost() ?? D5A))
            }
            getCapacity() {
                return this.capacity
            }
            async getMaxAttempts() {
                try {
                    return await this.maxAttemptsProvider()
                } catch (A) {
                    return console.warn(`Max attempts provider could not resolve. Using default of ${Js1}`), Js1
                }
            }
            shouldRetry(A, B, Q) {
                return A.getRetryCount() + 1 < Q && this.capacity >= this.getCapacityCost(B.errorType) && this.isRetryableError(B.errorType)
            }
            getCapacityCost(A) {
                return A === "TRANSIENT" ? Z5A : Q5A
            }
            isRetryableError(A) {
                return A === "THROTTLING" || A === "TRANSIENT"
            }
        },
        Te9 = class {
            constructor(A, B) {
                this.maxAttemptsProvider = A, this.mode = "adaptive";
                let {
                    rateLimiter: Q
                } = B ?? {};
                this.rateLimiter = Q ?? new A5A, this.standardRetryStrategy = new Ks1(A)
            }
            static {
                Kw(this, "AdaptiveRetryStrategy")
            }
            async acquireInitialRetryToken(A) {
                return await this.rateLimiter.getSendToken(), this.standardRetryStrategy.acquireInitialRetryToken(A)
            }
            async refreshRetryTokenForRetry(A, B) {
                return this.rateLimiter.updateClientSendingRate(B), this.standardRetryStrategy.refreshRetryTokenForRetry(A, B)
            }
            recordSuccess(A) {
                this.rateLimiter.updateClientSendingRate({}), this.standardRetryStrategy.recordSuccess(A)
            }
        },
        Pe9 = class extends Ks1 {
            static {
                Kw(this, "ConfiguredRetryStrategy")
            }
            constructor(A, B = P91) {
                super(typeof A === "function" ? A : async () => A);
                if (typeof B === "number") this.computeNextBackoffDelay = () => B;
                else this.computeNextBackoffDelay = B
            }
            async refreshRetryTokenForRetry(A, B) {
                let Q = await super.refreshRetryTokenForRetry(A, B);
                return Q.getRetryDelay = () => this.computeNextBackoffDelay(Q.getRetryCount()), Q
            }
        }
});