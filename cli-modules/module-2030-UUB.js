var UUB = E((EUB) => {
    Object.defineProperty(EUB, "__esModule", {
        value: !0
    });
    EUB.getRetryConfig = n08;
    async function n08(A) {
        let B = zUB(A);
        if (!A || !A.config || !B && !A.config.retry) return {
            shouldRetry: !1
        };
        B = B || {}, B.currentRetryAttempt = B.currentRetryAttempt || 0, B.retry = B.retry === void 0 || B.retry === null ? 3 : B.retry, B.httpMethodsToRetry = B.httpMethodsToRetry || ["GET", "HEAD", "PUT", "OPTIONS", "DELETE"], B.noResponseRetries = B.noResponseRetries === void 0 || B.noResponseRetries === null ? 2 : B.noResponseRetries, B.retryDelayMultiplier = B.retryDelayMultiplier ? B.retryDelayMultiplier : 2, B.timeOfFirstRequest = B.timeOfFirstRequest ? B.timeOfFirstRequest : Date.now(), B.totalTimeout = B.totalTimeout ? B.totalTimeout : Number.MAX_SAFE_INTEGER, B.maxRetryDelay = B.maxRetryDelay ? B.maxRetryDelay : Number.MAX_SAFE_INTEGER;
        let Q = [
            [100, 199],
            [408, 408],
            [429, 429],
            [500, 599]
        ];
        if (B.statusCodesToRetry = B.statusCodesToRetry || Q, A.config.retryConfig = B, !await (B.shouldRetry || a08)(A)) return {
            shouldRetry: !1,
            config: A.config
        };
        let D = s08(B);
        A.config.retryConfig.currentRetryAttempt += 1;
        let G = B.retryBackoff ? B.retryBackoff(A, D) : new Promise((F) => {
            setTimeout(F, D)
        });
        if (B.onRetryAttempt) B.onRetryAttempt(A);
        return await G, {
            shouldRetry: !0,
            config: A.config
        }
    }

    function a08(A) {
        var B;
        let Q = zUB(A);
        if (A.name === "AbortError" || ((B = A.error) === null || B === void 0 ? void 0 : B.name) === "AbortError") return !1;
        if (!Q || Q.retry === 0) return !1;
        if (!A.response && (Q.currentRetryAttempt || 0) >= Q.noResponseRetries) return !1;
        if (!A.config.method || Q.httpMethodsToRetry.indexOf(A.config.method.toUpperCase()) < 0) return !1;
        if (A.response && A.response.status) {
            let Z = !1;
            for (let [D, G] of Q.statusCodesToRetry) {
                let F = A.response.status;
                if (F >= D && F <= G) {
                    Z = !0;
                    break
                }
            }
            if (!Z) return !1
        }
        if (Q.currentRetryAttempt = Q.currentRetryAttempt || 0, Q.currentRetryAttempt >= Q.retry) return !1;
        return !0
    }

    function zUB(A) {
        if (A && A.config && A.config.retryConfig) return A.config.retryConfig;
        return
    }

    function s08(A) {
        var B;
        let Z = (A.currentRetryAttempt ? 0 : (B = A.retryDelay) !== null && B !== void 0 ? B : 100) + (Math.pow(A.retryDelayMultiplier, A.currentRetryAttempt) - 1) / 2 * 1000,
            D = A.totalTimeout - (Date.now() - A.timeOfFirstRequest);
        return Math.min(Z, D, A.maxRetryDelay)
    }
});