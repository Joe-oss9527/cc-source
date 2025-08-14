var la0 = E((Vn8, Gi1) => {
    var vB1 = W1("url"),
        xB1 = vB1.URL,
        Xj9 = W1("http"),
        Vj9 = W1("https"),
        tp1 = W1("stream").Writable,
        ep1 = W1("assert"),
        ua0 = ga0();
    (function A() {
        var B = typeof process !== "undefined",
            Q = typeof window !== "undefined" && typeof document !== "undefined",
            Z = Zh(Error.captureStackTrace);
        if (!B && (Q || !Z)) console.warn("The follow-redirects package should be excluded from browser builds.")
    })();
    var Ai1 = !1;
    try {
        ep1(new xB1(""))
    } catch (A) {
        Ai1 = A.code === "ERR_INVALID_URL"
    }
    var Kj9 = ["auth", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "hash"],
        Bi1 = ["abort", "aborted", "connect", "error", "socket", "timeout"],
        Qi1 = Object.create(null);
    Bi1.forEach(function(A) {
        Qi1[A] = function(B, Q, Z) {
            this._redirectable.emit(A, B, Q, Z)
        }
    });
    var sp1 = bB1("ERR_INVALID_URL", "Invalid URL", TypeError),
        rp1 = bB1("ERR_FR_REDIRECTION_FAILURE", "Redirected request failed"),
        Cj9 = bB1("ERR_FR_TOO_MANY_REDIRECTS", "Maximum number of redirects exceeded", rp1),
        Hj9 = bB1("ERR_FR_MAX_BODY_LENGTH_EXCEEDED", "Request body larger than maxBodyLength limit"),
        zj9 = bB1("ERR_STREAM_WRITE_AFTER_END", "write after end"),
        Ej9 = tp1.prototype.destroy || da0;

    function WV(A, B) {
        if (tp1.call(this), this._sanitizeOptions(A), this._options = A, this._ended = !1, this._ending = !1, this._redirectCount = 0, this._redirects = [], this._requestBodyLength = 0, this._requestBodyBuffers = [], B) this.on("response", B);
        var Q = this;
        this._onNativeResponse = function(Z) {
            try {
                Q._processResponse(Z)
            } catch (D) {
                Q.emit("error", D instanceof rp1 ? D : new rp1({
                    cause: D
                }))
            }
        }, this._performRequest()
    }
    WV.prototype = Object.create(tp1.prototype);
    WV.prototype.abort = function() {
        Di1(this._currentRequest), this._currentRequest.abort(), this.emit("abort")
    };
    WV.prototype.destroy = function(A) {
        return Di1(this._currentRequest, A), Ej9.call(this, A), this
    };
    WV.prototype.write = function(A, B, Q) {
        if (this._ending) throw new zj9;
        if (!Qh(A) && !$j9(A)) throw new TypeError("data should be a string, Buffer or Uint8Array");
        if (Zh(B)) Q = B, B = null;
        if (A.length === 0) {
            if (Q) Q();
            return
        }
        if (this._requestBodyLength + A.length <= this._options.maxBodyLength) this._requestBodyLength += A.length, this._requestBodyBuffers.push({
            data: A,
            encoding: B
        }), this._currentRequest.write(A, B, Q);
        else this.emit("error", new Hj9), this.abort()
    };
    WV.prototype.end = function(A, B, Q) {
        if (Zh(A)) Q = A, A = B = null;
        else if (Zh(B)) Q = B, B = null;
        if (!A) this._ended = this._ending = !0, this._currentRequest.end(null, null, Q);
        else {
            var Z = this,
                D = this._currentRequest;
            this.write(A, B, function() {
                Z._ended = !0, D.end(null, null, Q)
            }), this._ending = !0
        }
    };
    WV.prototype.setHeader = function(A, B) {
        this._options.headers[A] = B, this._currentRequest.setHeader(A, B)
    };
    WV.prototype.removeHeader = function(A) {
        delete this._options.headers[A], this._currentRequest.removeHeader(A)
    };
    WV.prototype.setTimeout = function(A, B) {
        var Q = this;

        function Z(F) {
            F.setTimeout(A), F.removeListener("timeout", F.destroy), F.addListener("timeout", F.destroy)
        }

        function D(F) {
            if (Q._timeout) clearTimeout(Q._timeout);
            Q._timeout = setTimeout(function() {
                Q.emit("timeout"), G()
            }, A), Z(F)
        }

        function G() {
            if (Q._timeout) clearTimeout(Q._timeout), Q._timeout = null;
            if (Q.removeListener("abort", G), Q.removeListener("error", G), Q.removeListener("response", G), Q.removeListener("close", G), B) Q.removeListener("timeout", B);
            if (!Q.socket) Q._currentRequest.removeListener("socket", D)
        }
        if (B) this.on("timeout", B);
        if (this.socket) D(this.socket);
        else this._currentRequest.once("socket", D);
        return this.on("socket", Z), this.on("abort", G), this.on("error", G), this.on("response", G), this.on("close", G), this
    };
    ["flushHeaders", "getHeader", "setNoDelay", "setSocketKeepAlive"].forEach(function(A) {
        WV.prototype[A] = function(B, Q) {
            return this._currentRequest[A](B, Q)
        }
    });
    ["aborted", "connection", "socket"].forEach(function(A) {
        Object.defineProperty(WV.prototype, A, {
            get: function() {
                return this._currentRequest[A]
            }
        })
    });
    WV.prototype._sanitizeOptions = function(A) {
        if (!A.headers) A.headers = {};
        if (A.host) {
            if (!A.hostname) A.hostname = A.host;
            delete A.host
        }
        if (!A.pathname && A.path) {
            var B = A.path.indexOf("?");
            if (B < 0) A.pathname = A.path;
            else A.pathname = A.path.substring(0, B), A.search = A.path.substring(B)
        }
    };
    WV.prototype._performRequest = function() {
        var A = this._options.protocol,
            B = this._options.nativeProtocols[A];
        if (!B) throw new TypeError("Unsupported protocol " + A);
        if (this._options.agents) {
            var Q = A.slice(0, -1);
            this._options.agent = this._options.agents[Q]
        }
        var Z = this._currentRequest = B.request(this._options, this._onNativeResponse);
        Z._redirectable = this;
        for (var D of Bi1) Z.on(D, Qi1[D]);
        if (this._currentUrl = /^\//.test(this._options.path) ? vB1.format(this._options) : this._options.path, this._isRedirect) {
            var G = 0,
                F = this,
                I = this._requestBodyBuffers;
            (function Y(W) {
                if (Z === F._currentRequest) {
                    if (W) F.emit("error", W);
                    else if (G < I.length) {
                        var J = I[G++];
                        if (!Z.finished) Z.write(J.data, J.encoding, Y)
                    } else if (F._ended) Z.end()
                }
            })()
        }
    };
    WV.prototype._processResponse = function(A) {
        var B = A.statusCode;
        if (this._options.trackRedirects) this._redirects.push({
            url: this._currentUrl,
            headers: A.headers,
            statusCode: B
        });
        var Q = A.headers.location;
        if (!Q || this._options.followRedirects === !1 || B < 300 || B >= 400) {
            A.responseUrl = this._currentUrl, A.redirects = this._redirects, this.emit("response", A), this._requestBodyBuffers = [];
            return
        }
        if (Di1(this._currentRequest), A.destroy(), ++this._redirectCount > this._options.maxRedirects) throw new Cj9;
        var Z, D = this._options.beforeRedirect;
        if (D) Z = Object.assign({
            Host: A.req.getHeader("host")
        }, this._options.headers);
        var G = this._options.method;
        if ((B === 301 || B === 302) && this._options.method === "POST" || B === 303 && !/^(?:GET|HEAD)$/.test(this._options.method)) this._options.method = "GET", this._requestBodyBuffers = [], ap1(/^content-/i, this._options.headers);
        var F = ap1(/^host$/i, this._options.headers),
            I = Zi1(this._currentUrl),
            Y = F || I.host,
            W = /^\w+:/.test(Q) ? this._currentUrl : vB1.format(Object.assign(I, {
                host: Y
            })),
            J = Uj9(Q, W);
        if (ua0("redirecting to", J.href), this._isRedirect = !0, op1(J, this._options), J.protocol !== I.protocol && J.protocol !== "https:" || J.host !== Y && !wj9(J.host, Y)) ap1(/^(?:(?:proxy-)?authorization|cookie)$/i, this._options.headers);
        if (Zh(D)) {
            var X = {
                    headers: A.headers,
                    statusCode: B
                },
                V = {
                    url: W,
                    method: G,
                    headers: Z
                };
            D(this._options, X, V), this._sanitizeOptions(this._options)
        }
        this._performRequest()
    };

    function ma0(A) {
        var B = {
                maxRedirects: 21,
                maxBodyLength: 10485760
            },
            Q = {};
        return Object.keys(A).forEach(function(Z) {
            var D = Z + ":",
                G = Q[D] = A[Z],
                F = B[Z] = Object.create(G);

            function I(W, J, X) {
                if (qj9(W)) W = op1(W);
                else if (Qh(W)) W = op1(Zi1(W));
                else X = J, J = ca0(W), W = {
                    protocol: D
                };
                if (Zh(J)) X = J, J = null;
                if (J = Object.assign({
                        maxRedirects: B.maxRedirects,
                        maxBodyLength: B.maxBodyLength
                    }, W, J), J.nativeProtocols = Q, !Qh(J.host) && !Qh(J.hostname)) J.hostname = "::1";
                return ep1.equal(J.protocol, D, "protocol mismatch"), ua0("options", J), new WV(J, X)
            }

            function Y(W, J, X) {
                var V = F.request(W, J, X);
                return V.end(), V
            }
            Object.defineProperties(F, {
                request: {
                    value: I,
                    configurable: !0,
                    enumerable: !0,
                    writable: !0
                },
                get: {
                    value: Y,
                    configurable: !0,
                    enumerable: !0,
                    writable: !0
                }
            })
        }), B
    }

    function da0() {}

    function Zi1(A) {
        var B;
        if (Ai1) B = new xB1(A);
        else if (B = ca0(vB1.parse(A)), !Qh(B.protocol)) throw new sp1({
            input: A
        });
        return B
    }

    function Uj9(A, B) {
        return Ai1 ? new xB1(A, B) : Zi1(vB1.resolve(B, A))
    }

    function ca0(A) {
        if (/^\[/.test(A.hostname) && !/^\[[:0-9a-f]+\]$/i.test(A.hostname)) throw new sp1({
            input: A.href || A
        });
        if (/^\[/.test(A.host) && !/^\[[:0-9a-f]+\](:\d+)?$/i.test(A.host)) throw new sp1({
            input: A.href || A
        });
        return A
    }

    function op1(A, B) {
        var Q = B || {};
        for (var Z of Kj9) Q[Z] = A[Z];
        if (Q.hostname.startsWith("[")) Q.hostname = Q.hostname.slice(1, -1);
        if (Q.port !== "") Q.port = Number(Q.port);
        return Q.path = Q.search ? Q.pathname + Q.search : Q.pathname, Q
    }

    function ap1(A, B) {
        var Q;
        for (var Z in B)
            if (A.test(Z)) Q = B[Z], delete B[Z];
        return Q === null || typeof Q === "undefined" ? void 0 : String(Q).trim()
    }

    function bB1(A, B, Q) {
        function Z(D) {
            if (Zh(Error.captureStackTrace)) Error.captureStackTrace(this, this.constructor);
            Object.assign(this, D || {}), this.code = A, this.message = this.cause ? B + ": " + this.cause.message : B
        }
        return Z.prototype = new(Q || Error), Object.defineProperties(Z.prototype, {
            constructor: {
                value: Z,
                enumerable: !1
            },
            name: {
                value: "Error [" + A + "]",
                enumerable: !1
            }
        }), Z
    }

    function Di1(A, B) {
        for (var Q of Bi1) A.removeListener(Q, Qi1[Q]);
        A.on("error", da0), A.destroy(B)
    }

    function wj9(A, B) {
        ep1(Qh(A) && Qh(B));
        var Q = A.length - B.length - 1;
        return Q > 0 && A[Q] === "." && A.endsWith(B)
    }

    function Qh(A) {
        return typeof A === "string" || A instanceof String
    }

    function Zh(A) {
        return typeof A === "function"
    }

    function $j9(A) {
        return typeof A === "object" && "length" in A
    }

    function qj9(A) {
        return xB1 && A instanceof xB1
    }
    Gi1.exports = ma0({
        http: Xj9,
        https: Vj9
    });
    Gi1.exports.wrap = ma0
});