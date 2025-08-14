var wU1 = E((H45, kTA) => {
    var kn = W1("node:assert"),
        {
            kRetryHandlerDefaultRetry: STA
        } = XZ(),
        {
            RequestRetryError: G41
        } = E5(),
        {
            isDisturbed: jTA,
            parseHeaders: sSQ,
            parseRangeHeader: yTA,
            wrapRequestBody: rSQ
        } = e4();

    function oSQ(A) {
        let B = Date.now();
        return new Date(A).getTime() - B
    }
    class AA0 {
        constructor(A, B) {
            let {
                retryOptions: Q,
                ...Z
            } = A, {
                retry: D,
                maxRetries: G,
                maxTimeout: F,
                minTimeout: I,
                timeoutFactor: Y,
                methods: W,
                errorCodes: J,
                retryAfter: X,
                statusCodes: V
            } = Q ?? {};
            this.dispatch = B.dispatch, this.handler = B.handler, this.opts = {
                ...Z,
                body: rSQ(A.body)
            }, this.abort = null, this.aborted = !1, this.retryOpts = {
                retry: D ?? AA0[STA],
                retryAfter: X ?? !0,
                maxTimeout: F ?? 30000,
                minTimeout: I ?? 500,
                timeoutFactor: Y ?? 2,
                maxRetries: G ?? 5,
                methods: W ?? ["GET", "HEAD", "OPTIONS", "PUT", "DELETE", "TRACE"],
                statusCodes: V ?? [500, 502, 503, 504, 429],
                errorCodes: J ?? ["ECONNRESET", "ECONNREFUSED", "ENOTFOUND", "ENETDOWN", "ENETUNREACH", "EHOSTDOWN", "EHOSTUNREACH", "EPIPE", "UND_ERR_SOCKET"]
            }, this.retryCount = 0, this.retryCountCheckpoint = 0, this.start = 0, this.end = null, this.etag = null, this.resume = null, this.handler.onConnect((K) => {
                if (this.aborted = !0, this.abort) this.abort(K);
                else this.reason = K
            })
        }
        onRequestSent() {
            if (this.handler.onRequestSent) this.handler.onRequestSent()
        }
        onUpgrade(A, B, Q) {
            if (this.handler.onUpgrade) this.handler.onUpgrade(A, B, Q)
        }
        onConnect(A) {
            if (this.aborted) A(this.reason);
            else this.abort = A
        }
        onBodySent(A) {
            if (this.handler.onBodySent) return this.handler.onBodySent(A)
        }
        static[STA](A, {
            state: B,
            opts: Q
        }, Z) {
            let {
                statusCode: D,
                code: G,
                headers: F
            } = A, {
                method: I,
                retryOptions: Y
            } = Q, {
                maxRetries: W,
                minTimeout: J,
                maxTimeout: X,
                timeoutFactor: V,
                statusCodes: K,
                errorCodes: C,
                methods: H
            } = Y, {
                counter: z
            } = B;
            if (G && G !== "UND_ERR_REQ_RETRY" && !C.includes(G)) {
                Z(A);
                return
            }
            if (Array.isArray(H) && !H.includes(I)) {
                Z(A);
                return
            }
            if (D != null && Array.isArray(K) && !K.includes(D)) {
                Z(A);
                return
            }
            if (z > W) {
                Z(A);
                return
            }
            let $ = F?.["retry-after"];
            if ($) $ = Number($), $ = Number.isNaN($) ? oSQ($) : $ * 1000;
            let L = $ > 0 ? Math.min($, X) : Math.min(J * V ** (z - 1), X);
            setTimeout(() => Z(null), L)
        }
        onHeaders(A, B, Q, Z) {
            let D = sSQ(B);
            if (this.retryCount += 1, A >= 300)
                if (this.retryOpts.statusCodes.includes(A) === !1) return this.handler.onHeaders(A, B, Q, Z);
                else return this.abort(new G41("Request failed", A, {
                    headers: D,
                    data: {
                        count: this.retryCount
                    }
                })), !1;
            if (this.resume != null) {
                if (this.resume = null, A !== 206 && (this.start > 0 || A !== 200)) return this.abort(new G41("server does not support the range header and the payload was partially consumed", A, {
                    headers: D,
                    data: {
                        count: this.retryCount
                    }
                })), !1;
                let F = yTA(D["content-range"]);
                if (!F) return this.abort(new G41("Content-Range mismatch", A, {
                    headers: D,
                    data: {
                        count: this.retryCount
                    }
                })), !1;
                if (this.etag != null && this.etag !== D.etag) return this.abort(new G41("ETag mismatch", A, {
                    headers: D,
                    data: {
                        count: this.retryCount
                    }
                })), !1;
                let {
                    start: I,
                    size: Y,
                    end: W = Y - 1
                } = F;
                return kn(this.start === I, "content-range mismatch"), kn(this.end == null || this.end === W, "content-range mismatch"), this.resume = Q, !0
            }
            if (this.end == null) {
                if (A === 206) {
                    let F = yTA(D["content-range"]);
                    if (F == null) return this.handler.onHeaders(A, B, Q, Z);
                    let {
                        start: I,
                        size: Y,
                        end: W = Y - 1
                    } = F;
                    kn(I != null && Number.isFinite(I), "content-range mismatch"), kn(W != null && Number.isFinite(W), "invalid content-length"), this.start = I, this.end = W
                }
                if (this.end == null) {
                    let F = D["content-length"];
                    this.end = F != null ? Number(F) - 1 : null
                }
                if (kn(Number.isFinite(this.start)), kn(this.end == null || Number.isFinite(this.end), "invalid content-length"), this.resume = Q, this.etag = D.etag != null ? D.etag : null, this.etag != null && this.etag.startsWith("W/")) this.etag = null;
                return this.handler.onHeaders(A, B, Q, Z)
            }
            let G = new G41("Request failed", A, {
                headers: D,
                data: {
                    count: this.retryCount
                }
            });
            return this.abort(G), !1
        }
        onData(A) {
            return this.start += A.length, this.handler.onData(A)
        }
        onComplete(A) {
            return this.retryCount = 0, this.handler.onComplete(A)
        }
        onError(A) {
            if (this.aborted || jTA(this.opts.body)) return this.handler.onError(A);
            if (this.retryCount - this.retryCountCheckpoint > 0) this.retryCount = this.retryCountCheckpoint + (this.retryCount - this.retryCountCheckpoint);
            else this.retryCount += 1;
            this.retryOpts.retry(A, {
                state: {
                    counter: this.retryCount
                },
                opts: {
                    retryOptions: this.retryOpts,
                    ...this.opts
                }
            }, B.bind(this));

            function B(Q) {
                if (Q != null || this.aborted || jTA(this.opts.body)) return this.handler.onError(Q);
                if (this.start !== 0) {
                    let Z = {
                        range: `bytes=${this.start}-${this.end??""}`
                    };
                    if (this.etag != null) Z["if-match"] = this.etag;
                    this.opts = {
                        ...this.opts,
                        headers: {
                            ...this.opts.headers,
                            ...Z
                        }
                    }
                }
                try {
                    this.retryCountCheckpoint = this.retryCount, this.dispatch(this.opts, this)
                } catch (Z) {
                    this.handler.onError(Z)
                }
            }
        }
    }
    kTA.exports = AA0
});