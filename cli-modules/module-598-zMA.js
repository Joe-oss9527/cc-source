var zMA = E((fQ5, HMA) => {
    var {
        InvalidArgumentError: lZ,
        NotSupportedError: DMQ
    } = E5(), nO = W1("node:assert"), {
        isValidHTTPToken: KMA,
        isValidHeaderValue: XMA,
        isStream: GMQ,
        destroy: FMQ,
        isBuffer: IMQ,
        isFormDataLike: YMQ,
        isIterable: WMQ,
        isBlobLike: JMQ,
        buildURL: XMQ,
        validateHandler: VMQ,
        getServerName: KMQ,
        normalizedMethodRecords: CMQ
    } = e4(), {
        channels: uN
    } = Jn(), {
        headerNameLowerCasedRecord: VMA
    } = kE1(), HMQ = /[^\u0021-\u00ff]/, wz = Symbol("handler");
    class CMA {
        constructor(A, {
            path: B,
            method: Q,
            body: Z,
            headers: D,
            query: G,
            idempotent: F,
            blocking: I,
            upgrade: Y,
            headersTimeout: W,
            bodyTimeout: J,
            reset: X,
            throwOnError: V,
            expectContinue: K,
            servername: C
        }, H) {
            if (typeof B !== "string") throw new lZ("path must be a string");
            else if (B[0] !== "/" && !(B.startsWith("http://") || B.startsWith("https://")) && Q !== "CONNECT") throw new lZ("path must be an absolute URL or start with a slash");
            else if (HMQ.test(B)) throw new lZ("invalid request path");
            if (typeof Q !== "string") throw new lZ("method must be a string");
            else if (CMQ[Q] === void 0 && !KMA(Q)) throw new lZ("invalid request method");
            if (Y && typeof Y !== "string") throw new lZ("upgrade must be a string");
            if (W != null && (!Number.isFinite(W) || W < 0)) throw new lZ("invalid headersTimeout");
            if (J != null && (!Number.isFinite(J) || J < 0)) throw new lZ("invalid bodyTimeout");
            if (X != null && typeof X !== "boolean") throw new lZ("invalid reset");
            if (K != null && typeof K !== "boolean") throw new lZ("invalid expectContinue");
            if (this.headersTimeout = W, this.bodyTimeout = J, this.throwOnError = V === !0, this.method = Q, this.abort = null, Z == null) this.body = null;
            else if (GMQ(Z)) {
                this.body = Z;
                let z = this.body._readableState;
                if (!z || !z.autoDestroy) this.endHandler = function $() {
                    FMQ(this)
                }, this.body.on("end", this.endHandler);
                this.errorHandler = ($) => {
                    if (this.abort) this.abort($);
                    else this.error = $
                }, this.body.on("error", this.errorHandler)
            } else if (IMQ(Z)) this.body = Z.byteLength ? Z : null;
            else if (ArrayBuffer.isView(Z)) this.body = Z.buffer.byteLength ? Buffer.from(Z.buffer, Z.byteOffset, Z.byteLength) : null;
            else if (Z instanceof ArrayBuffer) this.body = Z.byteLength ? Buffer.from(Z) : null;
            else if (typeof Z === "string") this.body = Z.length ? Buffer.from(Z) : null;
            else if (YMQ(Z) || WMQ(Z) || JMQ(Z)) this.body = Z;
            else throw new lZ("body must be a string, a Buffer, a Readable stream, an iterable, or an async iterable");
            if (this.completed = !1, this.aborted = !1, this.upgrade = Y || null, this.path = G ? XMQ(B, G) : B, this.origin = A, this.idempotent = F == null ? Q === "HEAD" || Q === "GET" : F, this.blocking = I == null ? !1 : I, this.reset = X == null ? null : X, this.host = null, this.contentLength = null, this.contentType = null, this.headers = [], this.expectContinue = K != null ? K : !1, Array.isArray(D)) {
                if (D.length % 2 !== 0) throw new lZ("headers array must be even");
                for (let z = 0; z < D.length; z += 2) fE1(this, D[z], D[z + 1])
            } else if (D && typeof D === "object")
                if (D[Symbol.iterator])
                    for (let z of D) {
                        if (!Array.isArray(z) || z.length !== 2) throw new lZ("headers must be in key-value pair format");
                        fE1(this, z[0], z[1])
                    } else {
                        let z = Object.keys(D);
                        for (let $ = 0; $ < z.length; ++$) fE1(this, z[$], D[z[$]])
                    } else if (D != null) throw new lZ("headers must be an object or an array");
            if (VMQ(H, Q, Y), this.servername = C || KMQ(this.host), this[wz] = H, uN.create.hasSubscribers) uN.create.publish({
                request: this
            })
        }
        onBodySent(A) {
            if (this[wz].onBodySent) try {
                return this[wz].onBodySent(A)
            } catch (B) {
                this.abort(B)
            }
        }
        onRequestSent() {
            if (uN.bodySent.hasSubscribers) uN.bodySent.publish({
                request: this
            });
            if (this[wz].onRequestSent) try {
                return this[wz].onRequestSent()
            } catch (A) {
                this.abort(A)
            }
        }
        onConnect(A) {
            if (nO(!this.aborted), nO(!this.completed), this.error) A(this.error);
            else return this.abort = A, this[wz].onConnect(A)
        }
        onResponseStarted() {
            return this[wz].onResponseStarted?.()
        }
        onHeaders(A, B, Q, Z) {
            if (nO(!this.aborted), nO(!this.completed), uN.headers.hasSubscribers) uN.headers.publish({
                request: this,
                response: {
                    statusCode: A,
                    headers: B,
                    statusText: Z
                }
            });
            try {
                return this[wz].onHeaders(A, B, Q, Z)
            } catch (D) {
                this.abort(D)
            }
        }
        onData(A) {
            nO(!this.aborted), nO(!this.completed);
            try {
                return this[wz].onData(A)
            } catch (B) {
                return this.abort(B), !1
            }
        }
        onUpgrade(A, B, Q) {
            return nO(!this.aborted), nO(!this.completed), this[wz].onUpgrade(A, B, Q)
        }
        onComplete(A) {
            if (this.onFinally(), nO(!this.aborted), this.completed = !0, uN.trailers.hasSubscribers) uN.trailers.publish({
                request: this,
                trailers: A
            });
            try {
                return this[wz].onComplete(A)
            } catch (B) {
                this.onError(B)
            }
        }
        onError(A) {
            if (this.onFinally(), uN.error.hasSubscribers) uN.error.publish({
                request: this,
                error: A
            });
            if (this.aborted) return;
            return this.aborted = !0, this[wz].onError(A)
        }
        onFinally() {
            if (this.errorHandler) this.body.off("error", this.errorHandler), this.errorHandler = null;
            if (this.endHandler) this.body.off("end", this.endHandler), this.endHandler = null
        }
        addHeader(A, B) {
            return fE1(this, A, B), this
        }
    }

    function fE1(A, B, Q) {
        if (Q && (typeof Q === "object" && !Array.isArray(Q))) throw new lZ(`invalid ${B} header`);
        else if (Q === void 0) return;
        let Z = VMA[B];
        if (Z === void 0) {
            if (Z = B.toLowerCase(), VMA[Z] === void 0 && !KMA(Z)) throw new lZ("invalid header key")
        }
        if (Array.isArray(Q)) {
            let D = [];
            for (let G = 0; G < Q.length; G++)
                if (typeof Q[G] === "string") {
                    if (!XMA(Q[G])) throw new lZ(`invalid ${B} header`);
                    D.push(Q[G])
                } else if (Q[G] === null) D.push("");
            else if (typeof Q[G] === "object") throw new lZ(`invalid ${B} header`);
            else D.push(`${Q[G]}`);
            Q = D
        } else if (typeof Q === "string") {
            if (!XMA(Q)) throw new lZ(`invalid ${B} header`)
        } else if (Q === null) Q = "";
        else Q = `${Q}`;
        if (A.host === null && Z === "host") {
            if (typeof Q !== "string") throw new lZ("invalid host header");
            A.host = Q
        } else if (A.contentLength === null && Z === "content-length") {
            if (A.contentLength = parseInt(Q, 10), !Number.isFinite(A.contentLength)) throw new lZ("invalid content-length header")
        } else if (A.contentType === null && Z === "content-type") A.contentType = Q, A.headers.push(B, Q);
        else if (Z === "transfer-encoding" || Z === "keep-alive" || Z === "upgrade") throw new lZ(`invalid ${Z} header`);
        else if (Z === "connection") {
            let D = typeof Q === "string" ? Q.toLowerCase() : null;
            if (D !== "close" && D !== "keep-alive") throw new lZ("invalid connection header");
            if (D === "close") A.reset = !0
        } else if (Z === "expect") throw new DMQ("expect header not supported");
        else A.headers.push(B, Q)
    }
    HMA.exports = CMA
});