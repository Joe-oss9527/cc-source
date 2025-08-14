var Ws1 = E((J05, r8A) => {
    var {
        defineProperty: BH1,
        getOwnPropertyDescriptor: Ae9,
        getOwnPropertyNames: Be9
    } = Object, Qe9 = Object.prototype.hasOwnProperty, Rh = (A, B) => BH1(A, "name", {
        value: B,
        configurable: !0
    }), Ze9 = (A, B) => {
        for (var Q in B) BH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, De9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Be9(B))
                if (!Qe9.call(A, D) && D !== Q) BH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Ae9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Ge9 = (A) => De9(BH1({}, "__esModule", {
        value: !0
    }), A), n8A = {};
    Ze9(n8A, {
        isBrowserNetworkError: () => s8A,
        isClockSkewCorrectedError: () => a8A,
        isClockSkewError: () => Ke9,
        isRetryableByTrait: () => Ve9,
        isServerError: () => He9,
        isThrottlingError: () => Ce9,
        isTransientError: () => Ys1
    });
    r8A.exports = Ge9(n8A);
    var Fe9 = ["AuthFailure", "InvalidSignatureException", "RequestExpired", "RequestInTheFuture", "RequestTimeTooSkewed", "SignatureDoesNotMatch"],
        Ie9 = ["BandwidthLimitExceeded", "EC2ThrottledException", "LimitExceededException", "PriorRequestNotComplete", "ProvisionedThroughputExceededException", "RequestLimitExceeded", "RequestThrottled", "RequestThrottledException", "SlowDown", "ThrottledException", "Throttling", "ThrottlingException", "TooManyRequestsException", "TransactionInProgressException"],
        Ye9 = ["TimeoutError", "RequestTimeout", "RequestTimeoutException"],
        We9 = [500, 502, 503, 504],
        Je9 = ["ECONNRESET", "ECONNREFUSED", "EPIPE", "ETIMEDOUT"],
        Xe9 = ["EHOSTUNREACH", "ENETUNREACH", "ENOTFOUND"],
        Ve9 = Rh((A) => A.$retryable !== void 0, "isRetryableByTrait"),
        Ke9 = Rh((A) => Fe9.includes(A.name), "isClockSkewError"),
        a8A = Rh((A) => A.$metadata?.clockSkewCorrected, "isClockSkewCorrectedError"),
        s8A = Rh((A) => {
            let B = new Set(["Failed to fetch", "NetworkError when attempting to fetch resource", "The Internet connection appears to be offline", "Load failed", "Network request failed"]);
            if (!(A && A instanceof TypeError)) return !1;
            return B.has(A.message)
        }, "isBrowserNetworkError"),
        Ce9 = Rh((A) => A.$metadata?.httpStatusCode === 429 || Ie9.includes(A.name) || A.$retryable?.throttling == !0, "isThrottlingError"),
        Ys1 = Rh((A, B = 0) => a8A(A) || Ye9.includes(A.name) || Je9.includes(A?.code || "") || Xe9.includes(A?.code || "") || We9.includes(A.$metadata?.httpStatusCode || 0) || s8A(A) || A.cause !== void 0 && B <= 10 && Ys1(A.cause, B + 1), "isTransientError"),
        He9 = Rh((A) => {
            if (A.$metadata?.httpStatusCode !== void 0) {
                let B = A.$metadata.httpStatusCode;
                if (500 <= B && B <= 599 && !Ys1(A)) return !0;
                return !1
            }
            return !1
        }, "isServerError")
});