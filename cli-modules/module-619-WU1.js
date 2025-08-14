var WU1 = E((D45, LOA) => {
    var aN = e4(),
        {
            kBodyUsed: pQ1
        } = XZ(),
        b00 = W1("node:assert"),
        {
            InvalidArgumentError: QPQ
        } = E5(),
        ZPQ = W1("node:events"),
        DPQ = [300, 301, 302, 303, 307, 308],
        $OA = Symbol("body");
    class v00 {
        constructor(A) {
            this[$OA] = A, this[pQ1] = !1
        }
        async * [Symbol.asyncIterator]() {
            b00(!this[pQ1], "disturbed"), this[pQ1] = !0, yield* this[$OA]
        }
    }
    class NOA {
        constructor(A, B, Q, Z) {
            if (B != null && (!Number.isInteger(B) || B < 0)) throw new QPQ("maxRedirections must be a positive number");
            if (aN.validateHandler(Z, Q.method, Q.upgrade), this.dispatch = A, this.location = null, this.abort = null, this.opts = {
                    ...Q,
                    maxRedirections: 0
                }, this.maxRedirections = B, this.handler = Z, this.history = [], this.redirectionLimitReached = !1, aN.isStream(this.opts.body)) {
                if (aN.bodyLength(this.opts.body) === 0) this.opts.body.on("data", function() {
                    b00(!1)
                });
                if (typeof this.opts.body.readableDidRead !== "boolean") this.opts.body[pQ1] = !1, ZPQ.prototype.on.call(this.opts.body, "data", function() {
                    this[pQ1] = !0
                })
            } else if (this.opts.body && typeof this.opts.body.pipeTo === "function") this.opts.body = new v00(this.opts.body);
            else if (this.opts.body && typeof this.opts.body !== "string" && !ArrayBuffer.isView(this.opts.body) && aN.isIterable(this.opts.body)) this.opts.body = new v00(this.opts.body)
        }
        onConnect(A) {
            this.abort = A, this.handler.onConnect(A, {
                history: this.history
            })
        }
        onUpgrade(A, B, Q) {
            this.handler.onUpgrade(A, B, Q)
        }
        onError(A) {
            this.handler.onError(A)
        }
        onHeaders(A, B, Q, Z) {
            if (this.location = this.history.length >= this.maxRedirections || aN.isDisturbed(this.opts.body) ? null : GPQ(A, B), this.opts.throwOnMaxRedirect && this.history.length >= this.maxRedirections) {
                if (this.request) this.request.abort(new Error("max redirects"));
                this.redirectionLimitReached = !0, this.abort(new Error("max redirects"));
                return
            }
            if (this.opts.origin) this.history.push(new URL(this.opts.path, this.opts.origin));
            if (!this.location) return this.handler.onHeaders(A, B, Q, Z);
            let {
                origin: D,
                pathname: G,
                search: F
            } = aN.parseURL(new URL(this.location, this.opts.origin && new URL(this.opts.path, this.opts.origin))), I = F ? `${G}${F}` : G;
            if (this.opts.headers = FPQ(this.opts.headers, A === 303, this.opts.origin !== D), this.opts.path = I, this.opts.origin = D, this.opts.maxRedirections = 0, this.opts.query = null, A === 303 && this.opts.method !== "HEAD") this.opts.method = "GET", this.opts.body = null
        }
        onData(A) {
            if (this.location);
            else return this.handler.onData(A)
        }
        onComplete(A) {
            if (this.location) this.location = null, this.abort = null, this.dispatch(this.opts, this);
            else this.handler.onComplete(A)
        }
        onBodySent(A) {
            if (this.handler.onBodySent) this.handler.onBodySent(A)
        }
    }

    function GPQ(A, B) {
        if (DPQ.indexOf(A) === -1) return null;
        for (let Q = 0; Q < B.length; Q += 2)
            if (B[Q].length === 8 && aN.headerNameToString(B[Q]) === "location") return B[Q + 1]
    }

    function qOA(A, B, Q) {
        if (A.length === 4) return aN.headerNameToString(A) === "host";
        if (B && aN.headerNameToString(A).startsWith("content-")) return !0;
        if (Q && (A.length === 13 || A.length === 6 || A.length === 19)) {
            let Z = aN.headerNameToString(A);
            return Z === "authorization" || Z === "cookie" || Z === "proxy-authorization"
        }
        return !1
    }

    function FPQ(A, B, Q) {
        let Z = [];
        if (Array.isArray(A)) {
            for (let D = 0; D < A.length; D += 2)
                if (!qOA(A[D], B, Q)) Z.push(A[D], A[D + 1])
        } else if (A && typeof A === "object") {
            for (let D of Object.keys(A))
                if (!qOA(D, B, Q)) Z.push(D, A[D])
        } else b00(A == null, "headers must be an object or an array");
        return Z
    }
    LOA.exports = NOA
});