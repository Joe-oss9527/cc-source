var h4 = E((N05, k5A) => {
    var {
        defineProperty: DH1,
        getOwnPropertyDescriptor: Y1Q,
        getOwnPropertyNames: W1Q
    } = Object, J1Q = Object.prototype.hasOwnProperty, gG = (A, B) => DH1(A, "name", {
        value: B,
        configurable: !0
    }), X1Q = (A, B) => {
        for (var Q in B) DH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, V1Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of W1Q(B))
                if (!J1Q.call(A, D) && D !== Q) DH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Y1Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, K1Q = (A) => V1Q(DH1({}, "__esModule", {
        value: !0
    }), A), w5A = {};
    X1Q(w5A, {
        AdaptiveRetryStrategy: () => z1Q,
        CONFIG_MAX_ATTEMPTS: () => Ns1,
        CONFIG_RETRY_MODE: () => O5A,
        ENV_MAX_ATTEMPTS: () => qs1,
        ENV_RETRY_MODE: () => R5A,
        NODE_MAX_ATTEMPT_CONFIG_OPTIONS: () => E1Q,
        NODE_RETRY_MODE_CONFIG_OPTIONS: () => w1Q,
        StandardRetryStrategy: () => M5A,
        defaultDelayDecider: () => q5A,
        defaultRetryDecider: () => N5A,
        getOmitRetryHeadersPlugin: () => $1Q,
        getRetryAfterHint: () => y5A,
        getRetryPlugin: () => O1Q,
        omitRetryHeadersMiddleware: () => T5A,
        omitRetryHeadersMiddlewareOptions: () => P5A,
        resolveRetryConfig: () => U1Q,
        retryMiddleware: () => S5A,
        retryMiddlewareOptions: () => j5A
    });
    k5A.exports = K1Q(w5A);
    var tp = e6A(),
        $5A = T91(),
        cZ = aD(),
        C1Q = gG((A, B) => {
            let Q = A,
                Z = B?.noRetryIncrement ?? cZ.NO_RETRY_INCREMENT,
                D = B?.retryCost ?? cZ.RETRY_COST,
                G = B?.timeoutRetryCost ?? cZ.TIMEOUT_RETRY_COST,
                F = A,
                I = gG((X) => X.name === "TimeoutError" ? G : D, "getCapacityAmount"),
                Y = gG((X) => I(X) <= F, "hasRetryTokens");
            return Object.freeze({
                hasRetryTokens: Y,
                retrieveRetryTokens: gG((X) => {
                    if (!Y(X)) throw new Error("No retry token available");
                    let V = I(X);
                    return F -= V, V
                }, "retrieveRetryTokens"),
                releaseRetryTokens: gG((X) => {
                    F += X ?? Z, F = Math.min(F, Q)
                }, "releaseRetryTokens")
            })
        }, "getDefaultRetryQuota"),
        q5A = gG((A, B) => Math.floor(Math.min(cZ.MAXIMUM_RETRY_DELAY, Math.random() * 2 ** B * A)), "defaultDelayDecider"),
        Py = Ws1(),
        N5A = gG((A) => {
            if (!A) return !1;
            return Py.isRetryableByTrait(A) || Py.isClockSkewError(A) || Py.isThrottlingError(A) || Py.isTransientError(A)
        }, "defaultRetryDecider"),
        L5A = gG((A) => {
            if (A instanceof Error) return A;
            if (A instanceof Object) return Object.assign(new Error, A);
            if (typeof A === "string") return new Error(A);
            return new Error(`AWS SDK error wrapper for ${A}`)
        }, "asSdkError"),
        M5A = class {
            constructor(A, B) {
                this.maxAttemptsProvider = A, this.mode = cZ.RETRY_MODES.STANDARD, this.retryDecider = B?.retryDecider ?? N5A, this.delayDecider = B?.delayDecider ?? q5A, this.retryQuota = B?.retryQuota ?? C1Q(cZ.INITIAL_RETRY_TOKENS)
            }
            static {
                gG(this, "StandardRetryStrategy")
            }
            shouldRetry(A, B, Q) {
                return B < Q && this.retryDecider(A) && this.retryQuota.hasRetryTokens(A)
            }
            async getMaxAttempts() {
                let A;
                try {
                    A = await this.maxAttemptsProvider()
                } catch (B) {
                    A = cZ.DEFAULT_MAX_ATTEMPTS
                }
                return A
            }
            async retry(A, B, Q) {
                let Z, D = 0,
                    G = 0,
                    F = await this.getMaxAttempts(),
                    {
                        request: I
                    } = B;
                if (tp.HttpRequest.isInstance(I)) I.headers[cZ.INVOCATION_ID_HEADER] = $5A.v4();
                while (!0) try {
                    if (tp.HttpRequest.isInstance(I)) I.headers[cZ.REQUEST_HEADER] = `attempt=${D+1}; max=${F}`;
                    if (Q?.beforeRequest) await Q.beforeRequest();
                    let {
                        response: Y,
                        output: W
                    } = await A(B);
                    if (Q?.afterRequest) Q.afterRequest(Y);
                    return this.retryQuota.releaseRetryTokens(Z), W.$metadata.attempts = D + 1, W.$metadata.totalRetryDelay = G, {
                        response: Y,
                        output: W
                    }
                } catch (Y) {
                    let W = L5A(Y);
                    if (D++, this.shouldRetry(W, D, F)) {
                        Z = this.retryQuota.retrieveRetryTokens(W);
                        let J = this.delayDecider(Py.isThrottlingError(W) ? cZ.THROTTLING_RETRY_DELAY_BASE : cZ.DEFAULT_RETRY_DELAY_BASE, D),
                            X = H1Q(W.$response),
                            V = Math.max(X || 0, J);
                        G += V, await new Promise((K) => setTimeout(K, V));
                        continue
                    }
                    if (!W.$metadata) W.$metadata = {};
                    throw W.$metadata.attempts = D, W.$metadata.totalRetryDelay = G, W
                }
            }
        },
        H1Q = gG((A) => {
            if (!tp.HttpResponse.isInstance(A)) return;
            let B = Object.keys(A.headers).find((G) => G.toLowerCase() === "retry-after");
            if (!B) return;
            let Q = A.headers[B],
                Z = Number(Q);
            if (!Number.isNaN(Z)) return Z * 1000;
            return new Date(Q).getTime() - Date.now()
        }, "getDelayFromRetryAfterHeader"),
        z1Q = class extends M5A {
            static {
                gG(this, "AdaptiveRetryStrategy")
            }
            constructor(A, B) {
                let {
                    rateLimiter: Q,
                    ...Z
                } = B ?? {};
                super(A, Z);
                this.rateLimiter = Q ?? new cZ.DefaultRateLimiter, this.mode = cZ.RETRY_MODES.ADAPTIVE
            }
            async retry(A, B) {
                return super.retry(A, B, {
                    beforeRequest: async () => {
                        return this.rateLimiter.getSendToken()
                    },
                    afterRequest: (Q) => {
                        this.rateLimiter.updateClientSendingRate(Q)
                    }
                })
            }
        },
        U5A = C5(),
        qs1 = "AWS_MAX_ATTEMPTS",
        Ns1 = "max_attempts",
        E1Q = {
            environmentVariableSelector: (A) => {
                let B = A[qs1];
                if (!B) return;
                let Q = parseInt(B);
                if (Number.isNaN(Q)) throw new Error(`Environment variable ${qs1} mast be a number, got "${B}"`);
                return Q
            },
            configFileSelector: (A) => {
                let B = A[Ns1];
                if (!B) return;
                let Q = parseInt(B);
                if (Number.isNaN(Q)) throw new Error(`Shared config file entry ${Ns1} mast be a number, got "${B}"`);
                return Q
            },
            default: cZ.DEFAULT_MAX_ATTEMPTS
        },
        U1Q = gG((A) => {
            let {
                retryStrategy: B,
                retryMode: Q,
                maxAttempts: Z
            } = A, D = U5A.normalizeProvider(Z ?? cZ.DEFAULT_MAX_ATTEMPTS);
            return Object.assign(A, {
                maxAttempts: D,
                retryStrategy: async () => {
                    if (B) return B;
                    if (await U5A.normalizeProvider(Q)() === cZ.RETRY_MODES.ADAPTIVE) return new cZ.AdaptiveRetryStrategy(D);
                    return new cZ.StandardRetryStrategy(D)
                }
            })
        }, "resolveRetryConfig"),
        R5A = "AWS_RETRY_MODE",
        O5A = "retry_mode",
        w1Q = {
            environmentVariableSelector: (A) => A[R5A],
            configFileSelector: (A) => A[O5A],
            default: cZ.DEFAULT_RETRY_MODE
        },
        T5A = gG(() => (A) => async (B) => {
            let {
                request: Q
            } = B;
            if (tp.HttpRequest.isInstance(Q)) delete Q.headers[cZ.INVOCATION_ID_HEADER], delete Q.headers[cZ.REQUEST_HEADER];
            return A(B)
        }, "omitRetryHeadersMiddleware"),
        P5A = {
            name: "omitRetryHeadersMiddleware",
            tags: ["RETRY", "HEADERS", "OMIT_RETRY_HEADERS"],
            relation: "before",
            toMiddleware: "awsAuthMiddleware",
            override: !0
        },
        $1Q = gG((A) => ({
            applyToStack: (B) => {
                B.addRelativeTo(T5A(), P5A)
            }
        }), "getOmitRetryHeadersPlugin"),
        q1Q = C5A(),
        N1Q = E5A(),
        S5A = gG((A) => (B, Q) => async (Z) => {
            let D = await A.retryStrategy(),
                G = await A.maxAttempts();
            if (L1Q(D)) {
                D = D;
                let F = await D.acquireInitialRetryToken(Q.partition_id),
                    I = new Error,
                    Y = 0,
                    W = 0,
                    {
                        request: J
                    } = Z,
                    X = tp.HttpRequest.isInstance(J);
                if (X) J.headers[cZ.INVOCATION_ID_HEADER] = $5A.v4();
                while (!0) try {
                    if (X) J.headers[cZ.REQUEST_HEADER] = `attempt=${Y+1}; max=${G}`;
                    let {
                        response: V,
                        output: K
                    } = await B(Z);
                    return D.recordSuccess(F), K.$metadata.attempts = Y + 1, K.$metadata.totalRetryDelay = W, {
                        response: V,
                        output: K
                    }
                } catch (V) {
                    let K = M1Q(V);
                    if (I = L5A(V), X && N1Q.isStreamingPayload(J)) throw (Q.logger instanceof q1Q.NoOpLogger ? console : Q.logger)?.warn("An error was encountered in a non-retryable streaming request."), I;
                    try {
                        F = await D.refreshRetryTokenForRetry(F, K)
                    } catch (H) {
                        if (!I.$metadata) I.$metadata = {};
                        throw I.$metadata.attempts = Y + 1, I.$metadata.totalRetryDelay = W, I
                    }
                    Y = F.getRetryCount();
                    let C = F.getRetryDelay();
                    W += C, await new Promise((H) => setTimeout(H, C))
                }
            } else {
                if (D = D, D?.mode) Q.userAgent = [...Q.userAgent || [],
                    ["cfg/retry-mode", D.mode]
                ];
                return D.retry(B, Z)
            }
        }, "retryMiddleware"),
        L1Q = gG((A) => typeof A.acquireInitialRetryToken !== "undefined" && typeof A.refreshRetryTokenForRetry !== "undefined" && typeof A.recordSuccess !== "undefined", "isRetryStrategyV2"),
        M1Q = gG((A) => {
            let B = {
                    error: A,
                    errorType: R1Q(A)
                },
                Q = y5A(A.$response);
            if (Q) B.retryAfterHint = Q;
            return B
        }, "getRetryErrorInfo"),
        R1Q = gG((A) => {
            if (Py.isThrottlingError(A)) return "THROTTLING";
            if (Py.isTransientError(A)) return "TRANSIENT";
            if (Py.isServerError(A)) return "SERVER_ERROR";
            return "CLIENT_ERROR"
        }, "getRetryErrorType"),
        j5A = {
            name: "retryMiddleware",
            tags: ["RETRY"],
            step: "finalizeRequest",
            priority: "high",
            override: !0
        },
        O1Q = gG((A) => ({
            applyToStack: (B) => {
                B.add(S5A(A), j5A)
            }
        }), "getRetryPlugin"),
        y5A = gG((A) => {
            if (!tp.HttpResponse.isInstance(A)) return;
            let B = Object.keys(A.headers).find((G) => G.toLowerCase() === "retry-after");
            if (!B) return;
            let Q = A.headers[B],
                Z = Number(Q);
            if (!Number.isNaN(Z)) return new Date(Z * 1000);
            return new Date(Q)
        }, "getRetryAfterHint")
});