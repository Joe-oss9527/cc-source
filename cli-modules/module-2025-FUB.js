var FUB = E((q$, GUB) => {
    Object.defineProperty(q$, "__esModule", {
        value: !0
    });

    function C11(A) {
        return A && typeof A === "object" && "default" in A ? A.default : A
    }
    var $$ = C11(W1("stream")),
        tEB = C11(W1("http")),
        Nx1 = C11(W1("url")),
        eEB = C11(aEB()),
        T08 = C11(W1("https")),
        um = C11(W1("zlib")),
        P08 = $$.Readable,
        DS = Symbol("buffer"),
        uU0 = Symbol("type");
    class V11 {
        constructor() {
            this[uU0] = "";
            let A = arguments[0],
                B = arguments[1],
                Q = [],
                Z = 0;
            if (A) {
                let G = A,
                    F = Number(G.length);
                for (let I = 0; I < F; I++) {
                    let Y = G[I],
                        W;
                    if (Y instanceof Buffer) W = Y;
                    else if (ArrayBuffer.isView(Y)) W = Buffer.from(Y.buffer, Y.byteOffset, Y.byteLength);
                    else if (Y instanceof ArrayBuffer) W = Buffer.from(Y);
                    else if (Y instanceof V11) W = Y[DS];
                    else W = Buffer.from(typeof Y === "string" ? Y : String(Y));
                    Z += W.length, Q.push(W)
                }
            }
            this[DS] = Buffer.concat(Q);
            let D = B && B.type !== void 0 && String(B.type).toLowerCase();
            if (D && !/[^\u0020-\u007E]/.test(D)) this[uU0] = D
        }
        get size() {
            return this[DS].length
        }
        get type() {
            return this[uU0]
        }
        text() {
            return Promise.resolve(this[DS].toString())
        }
        arrayBuffer() {
            let A = this[DS],
                B = A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength);
            return Promise.resolve(B)
        }
        stream() {
            let A = new P08;
            return A._read = function() {}, A.push(this[DS]), A.push(null), A
        }
        toString() {
            return "[object Blob]"
        }
        slice() {
            let A = this.size,
                B = arguments[0],
                Q = arguments[1],
                Z, D;
            if (B === void 0) Z = 0;
            else if (B < 0) Z = Math.max(A + B, 0);
            else Z = Math.min(B, A);
            if (Q === void 0) D = A;
            else if (Q < 0) D = Math.max(A + Q, 0);
            else D = Math.min(Q, A);
            let G = Math.max(D - Z, 0),
                I = this[DS].slice(Z, Z + G),
                Y = new V11([], {
                    type: arguments[2]
                });
            return Y[DS] = I, Y
        }
    }
    Object.defineProperties(V11.prototype, {
        size: {
            enumerable: !0
        },
        type: {
            enumerable: !0
        },
        slice: {
            enumerable: !0
        }
    });
    Object.defineProperty(V11.prototype, Symbol.toStringTag, {
        value: "Blob",
        writable: !1,
        enumerable: !1,
        configurable: !0
    });

    function eY(A, B, Q) {
        if (Error.call(this, A), this.message = A, this.type = B, Q) this.code = this.errno = Q.code;
        Error.captureStackTrace(this, this.constructor)
    }
    eY.prototype = Object.create(Error.prototype);
    eY.prototype.constructor = eY;
    eY.prototype.name = "FetchError";
    var lU0;
    try {
        lU0 = (() => {
            throw new Error("Cannot require module " + "encoding");
        })().convert
    } catch (A) {}
    var FS = Symbol("Body internals"),
        sEB = $$.PassThrough;

    function TI(A) {
        var B = this,
            Q = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
            Z = Q.size;
        let D = Z === void 0 ? 0 : Z;
        var G = Q.timeout;
        let F = G === void 0 ? 0 : G;
        if (A == null) A = null;
        else if (AUB(A)) A = Buffer.from(A.toString());
        else if (kD1(A));
        else if (Buffer.isBuffer(A));
        else if (Object.prototype.toString.call(A) === "[object ArrayBuffer]") A = Buffer.from(A);
        else if (ArrayBuffer.isView(A)) A = Buffer.from(A.buffer, A.byteOffset, A.byteLength);
        else if (A instanceof $$);
        else A = Buffer.from(String(A));
        if (this[FS] = {
                body: A,
                disturbed: !1,
                error: null
            }, this.size = D, this.timeout = F, A instanceof $$) A.on("error", function(I) {
            let Y = I.name === "AbortError" ? I : new eY(`Invalid response body while trying to fetch ${B.url}: ${I.message}`, "system", I);
            B[FS].error = Y
        })
    }
    TI.prototype = {
        get body() {
            return this[FS].body
        },
        get bodyUsed() {
            return this[FS].disturbed
        },
        arrayBuffer() {
            return J11.call(this).then(function(A) {
                return A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength)
            })
        },
        blob() {
            let A = this.headers && this.headers.get("content-type") || "";
            return J11.call(this).then(function(B) {
                return Object.assign(new V11([], {
                    type: A.toLowerCase()
                }), {
                    [DS]: B
                })
            })
        },
        json() {
            var A = this;
            return J11.call(this).then(function(B) {
                try {
                    return JSON.parse(B.toString())
                } catch (Q) {
                    return TI.Promise.reject(new eY(`invalid json response body at ${A.url} reason: ${Q.message}`, "invalid-json"))
                }
            })
        },
        text() {
            return J11.call(this).then(function(A) {
                return A.toString()
            })
        },
        buffer() {
            return J11.call(this)
        },
        textConverted() {
            var A = this;
            return J11.call(this).then(function(B) {
                return S08(B, A.headers)
            })
        }
    };
    Object.defineProperties(TI.prototype, {
        body: {
            enumerable: !0
        },
        bodyUsed: {
            enumerable: !0
        },
        arrayBuffer: {
            enumerable: !0
        },
        blob: {
            enumerable: !0
        },
        json: {
            enumerable: !0
        },
        text: {
            enumerable: !0
        }
    });
    TI.mixIn = function(A) {
        for (let B of Object.getOwnPropertyNames(TI.prototype))
            if (!(B in A)) {
                let Q = Object.getOwnPropertyDescriptor(TI.prototype, B);
                Object.defineProperty(A, B, Q)
            }
    };

    function J11() {
        var A = this;
        if (this[FS].disturbed) return TI.Promise.reject(new TypeError(`body used already for: ${this.url}`));
        if (this[FS].disturbed = !0, this[FS].error) return TI.Promise.reject(this[FS].error);
        let B = this.body;
        if (B === null) return TI.Promise.resolve(Buffer.alloc(0));
        if (kD1(B)) B = B.stream();
        if (Buffer.isBuffer(B)) return TI.Promise.resolve(B);
        if (!(B instanceof $$)) return TI.Promise.resolve(Buffer.alloc(0));
        let Q = [],
            Z = 0,
            D = !1;
        return new TI.Promise(function(G, F) {
            let I;
            if (A.timeout) I = setTimeout(function() {
                D = !0, F(new eY(`Response timeout while trying to fetch ${A.url} (over ${A.timeout}ms)`, "body-timeout"))
            }, A.timeout);
            B.on("error", function(Y) {
                if (Y.name === "AbortError") D = !0, F(Y);
                else F(new eY(`Invalid response body while trying to fetch ${A.url}: ${Y.message}`, "system", Y))
            }), B.on("data", function(Y) {
                if (D || Y === null) return;
                if (A.size && Z + Y.length > A.size) {
                    D = !0, F(new eY(`content size at ${A.url} over limit: ${A.size}`, "max-size"));
                    return
                }
                Z += Y.length, Q.push(Y)
            }), B.on("end", function() {
                if (D) return;
                clearTimeout(I);
                try {
                    G(Buffer.concat(Q, Z))
                } catch (Y) {
                    F(new eY(`Could not create Buffer from response body for ${A.url}: ${Y.message}`, "system", Y))
                }
            })
        })
    }

    function S08(A, B) {
        if (typeof lU0 !== "function") throw new Error("The package `encoding` must be installed to use the textConverted() function");
        let Q = B.get("content-type"),
            Z = "utf-8",
            D, G;
        if (Q) D = /charset=([^;]*)/i.exec(Q);
        if (G = A.slice(0, 1024).toString(), !D && G) D = /<meta.+?charset=(['"])(.+?)\1/i.exec(G);
        if (!D && G) {
            if (D = /<meta[\s]+?http-equiv=(['"])content-type\1[\s]+?content=(['"])(.+?)\2/i.exec(G), !D) {
                if (D = /<meta[\s]+?content=(['"])(.+?)\1[\s]+?http-equiv=(['"])content-type\3/i.exec(G), D) D.pop()
            }
            if (D) D = /charset=(.*)/i.exec(D.pop())
        }
        if (!D && G) D = /<\?xml.+?encoding=(['"])(.+?)\1/i.exec(G);
        if (D) {
            if (Z = D.pop(), Z === "gb2312" || Z === "gbk") Z = "gb18030"
        }
        return lU0(A, "UTF-8", Z).toString()
    }

    function AUB(A) {
        if (typeof A !== "object" || typeof A.append !== "function" || typeof A.delete !== "function" || typeof A.get !== "function" || typeof A.getAll !== "function" || typeof A.has !== "function" || typeof A.set !== "function") return !1;
        return A.constructor.name === "URLSearchParams" || Object.prototype.toString.call(A) === "[object URLSearchParams]" || typeof A.sort === "function"
    }

    function kD1(A) {
        return typeof A === "object" && typeof A.arrayBuffer === "function" && typeof A.type === "string" && typeof A.stream === "function" && typeof A.constructor === "function" && typeof A.constructor.name === "string" && /^(Blob|File)$/.test(A.constructor.name) && /^(Blob|File)$/.test(A[Symbol.toStringTag])
    }

    function BUB(A) {
        let B, Q, Z = A.body;
        if (A.bodyUsed) throw new Error("cannot clone body after it is used");
        if (Z instanceof $$ && typeof Z.getBoundary !== "function") B = new sEB, Q = new sEB, Z.pipe(B), Z.pipe(Q), A[FS].body = B, Z = Q;
        return Z
    }

    function QUB(A) {
        if (A === null) return null;
        else if (typeof A === "string") return "text/plain;charset=UTF-8";
        else if (AUB(A)) return "application/x-www-form-urlencoded;charset=UTF-8";
        else if (kD1(A)) return A.type || null;
        else if (Buffer.isBuffer(A)) return null;
        else if (Object.prototype.toString.call(A) === "[object ArrayBuffer]") return null;
        else if (ArrayBuffer.isView(A)) return null;
        else if (typeof A.getBoundary === "function") return `multipart/form-data;boundary=${A.getBoundary()}`;
        else if (A instanceof $$) return null;
        else return "text/plain;charset=UTF-8"
    }

    function ZUB(A) {
        let B = A.body;
        if (B === null) return 0;
        else if (kD1(B)) return B.size;
        else if (Buffer.isBuffer(B)) return B.length;
        else if (B && typeof B.getLengthSync === "function") {
            if (B._lengthRetrievers && B._lengthRetrievers.length == 0 || B.hasKnownLength && B.hasKnownLength()) return B.getLengthSync();
            return null
        } else return null
    }

    function j08(A, B) {
        let Q = B.body;
        if (Q === null) A.end();
        else if (kD1(Q)) Q.stream().pipe(A);
        else if (Buffer.isBuffer(Q)) A.write(Q), A.end();
        else Q.pipe(A)
    }
    TI.Promise = global.Promise;
    var DUB = /[^\^_`a-zA-Z\-0-9!#$%&'*+.|~]/,
        pU0 = /[^\t\x20-\x7e\x80-\xff]/;

    function jD1(A) {
        if (A = `${A}`, DUB.test(A) || A === "") throw new TypeError(`${A} is not a legal HTTP header name`)
    }

    function rEB(A) {
        if (A = `${A}`, pU0.test(A)) throw new TypeError(`${A} is not a legal HTTP header value`)
    }

    function X11(A, B) {
        B = B.toLowerCase();
        for (let Q in A)
            if (Q.toLowerCase() === B) return Q;
        return
    }
    var $G = Symbol("map");
    class cE {
        constructor() {
            let A = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : void 0;
            if (this[$G] = Object.create(null), A instanceof cE) {
                let B = A.raw(),
                    Q = Object.keys(B);
                for (let Z of Q)
                    for (let D of B[Z]) this.append(Z, D);
                return
            }
            if (A == null);
            else if (typeof A === "object") {
                let B = A[Symbol.iterator];
                if (B != null) {
                    if (typeof B !== "function") throw new TypeError("Header pairs must be iterable");
                    let Q = [];
                    for (let Z of A) {
                        if (typeof Z !== "object" || typeof Z[Symbol.iterator] !== "function") throw new TypeError("Each header pair must be iterable");
                        Q.push(Array.from(Z))
                    }
                    for (let Z of Q) {
                        if (Z.length !== 2) throw new TypeError("Each header pair must be a name/value tuple");
                        this.append(Z[0], Z[1])
                    }
                } else
                    for (let Q of Object.keys(A)) {
                        let Z = A[Q];
                        this.append(Q, Z)
                    }
            } else throw new TypeError("Provided initializer must be an object")
        }
        get(A) {
            A = `${A}`, jD1(A);
            let B = X11(this[$G], A);
            if (B === void 0) return null;
            return this[$G][B].join(", ")
        }
        forEach(A) {
            let B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : void 0,
                Q = iU0(this),
                Z = 0;
            while (Z < Q.length) {
                var D = Q[Z];
                let G = D[0],
                    F = D[1];
                A.call(B, F, G, this), Q = iU0(this), Z++
            }
        }
        set(A, B) {
            A = `${A}`, B = `${B}`, jD1(A), rEB(B);
            let Q = X11(this[$G], A);
            this[$G][Q !== void 0 ? Q : A] = [B]
        }
        append(A, B) {
            A = `${A}`, B = `${B}`, jD1(A), rEB(B);
            let Q = X11(this[$G], A);
            if (Q !== void 0) this[$G][Q].push(B);
            else this[$G][A] = [B]
        }
        has(A) {
            return A = `${A}`, jD1(A), X11(this[$G], A) !== void 0
        }
        delete(A) {
            A = `${A}`, jD1(A);
            let B = X11(this[$G], A);
            if (B !== void 0) delete this[$G][B]
        }
        raw() {
            return this[$G]
        }
        keys() {
            return mU0(this, "key")
        }
        values() {
            return mU0(this, "value")
        } [Symbol.iterator]() {
            return mU0(this, "key+value")
        }
    }
    cE.prototype.entries = cE.prototype[Symbol.iterator];
    Object.defineProperty(cE.prototype, Symbol.toStringTag, {
        value: "Headers",
        writable: !1,
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperties(cE.prototype, {
        get: {
            enumerable: !0
        },
        forEach: {
            enumerable: !0
        },
        set: {
            enumerable: !0
        },
        append: {
            enumerable: !0
        },
        has: {
            enumerable: !0
        },
        delete: {
            enumerable: !0
        },
        keys: {
            enumerable: !0
        },
        values: {
            enumerable: !0
        },
        entries: {
            enumerable: !0
        }
    });

    function iU0(A) {
        let B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "key+value";
        return Object.keys(A[$G]).sort().map(B === "key" ? function(Z) {
            return Z.toLowerCase()
        } : B === "value" ? function(Z) {
            return A[$G][Z].join(", ")
        } : function(Z) {
            return [Z.toLowerCase(), A[$G][Z].join(", ")]
        })
    }
    var nU0 = Symbol("internal");

    function mU0(A, B) {
        let Q = Object.create(aU0);
        return Q[nU0] = {
            target: A,
            kind: B,
            index: 0
        }, Q
    }
    var aU0 = Object.setPrototypeOf({
        next() {
            if (!this || Object.getPrototypeOf(this) !== aU0) throw new TypeError("Value of `this` is not a HeadersIterator");
            var A = this[nU0];
            let {
                target: B,
                kind: Q,
                index: Z
            } = A, D = iU0(B, Q), G = D.length;
            if (Z >= G) return {
                value: void 0,
                done: !0
            };
            return this[nU0].index = Z + 1, {
                value: D[Z],
                done: !1
            }
        }
    }, Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]())));
    Object.defineProperty(aU0, Symbol.toStringTag, {
        value: "HeadersIterator",
        writable: !1,
        enumerable: !1,
        configurable: !0
    });

    function y08(A) {
        let B = Object.assign({
                __proto__: null
            }, A[$G]),
            Q = X11(A[$G], "Host");
        if (Q !== void 0) B[Q] = B[Q][0];
        return B
    }

    function k08(A) {
        let B = new cE;
        for (let Q of Object.keys(A)) {
            if (DUB.test(Q)) continue;
            if (Array.isArray(A[Q]))
                for (let Z of A[Q]) {
                    if (pU0.test(Z)) continue;
                    if (B[$G][Q] === void 0) B[$G][Q] = [Z];
                    else B[$G][Q].push(Z)
                } else if (!pU0.test(A[Q])) B[$G][Q] = [A[Q]]
        }
        return B
    }
    var Dv = Symbol("Response internals"),
        _08 = tEB.STATUS_CODES;
    class dE {
        constructor() {
            let A = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : null,
                B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            TI.call(this, A, B);
            let Q = B.status || 200,
                Z = new cE(B.headers);
            if (A != null && !Z.has("Content-Type")) {
                let D = QUB(A);
                if (D) Z.append("Content-Type", D)
            }
            this[Dv] = {
                url: B.url,
                status: Q,
                statusText: B.statusText || _08[Q],
                headers: Z,
                counter: B.counter
            }
        }
        get url() {
            return this[Dv].url || ""
        }
        get status() {
            return this[Dv].status
        }
        get ok() {
            return this[Dv].status >= 200 && this[Dv].status < 300
        }
        get redirected() {
            return this[Dv].counter > 0
        }
        get statusText() {
            return this[Dv].statusText
        }
        get headers() {
            return this[Dv].headers
        }
        clone() {
            return new dE(BUB(this), {
                url: this.url,
                status: this.status,
                statusText: this.statusText,
                headers: this.headers,
                ok: this.ok,
                redirected: this.redirected
            })
        }
    }
    TI.mixIn(dE.prototype);
    Object.defineProperties(dE.prototype, {
        url: {
            enumerable: !0
        },
        status: {
            enumerable: !0
        },
        ok: {
            enumerable: !0
        },
        redirected: {
            enumerable: !0
        },
        statusText: {
            enumerable: !0
        },
        headers: {
            enumerable: !0
        },
        clone: {
            enumerable: !0
        }
    });
    Object.defineProperty(dE.prototype, Symbol.toStringTag, {
        value: "Response",
        writable: !1,
        enumerable: !1,
        configurable: !0
    });
    var GS = Symbol("Request internals"),
        x08 = Nx1.URL || eEB.URL,
        v08 = Nx1.parse,
        b08 = Nx1.format;

    function dU0(A) {
        if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.exec(A)) A = new x08(A).toString();
        return v08(A)
    }
    var f08 = "destroy" in $$.Readable.prototype;

    function qx1(A) {
        return typeof A === "object" && typeof A[GS] === "object"
    }

    function h08(A) {
        let B = A && typeof A === "object" && Object.getPrototypeOf(A);
        return !!(B && B.constructor.name === "AbortSignal")
    }
    class Fv {
        constructor(A) {
            let B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                Q;
            if (!qx1(A)) {
                if (A && A.href) Q = dU0(A.href);
                else Q = dU0(`${A}`);
                A = {}
            } else Q = dU0(A.url);
            let Z = B.method || A.method || "GET";
            if (Z = Z.toUpperCase(), (B.body != null || qx1(A) && A.body !== null) && (Z === "GET" || Z === "HEAD")) throw new TypeError("Request with GET/HEAD method cannot have body");
            let D = B.body != null ? B.body : qx1(A) && A.body !== null ? BUB(A) : null;
            TI.call(this, D, {
                timeout: B.timeout || A.timeout || 0,
                size: B.size || A.size || 0
            });
            let G = new cE(B.headers || A.headers || {});
            if (D != null && !G.has("Content-Type")) {
                let I = QUB(D);
                if (I) G.append("Content-Type", I)
            }
            let F = qx1(A) ? A.signal : null;
            if ("signal" in B) F = B.signal;
            if (F != null && !h08(F)) throw new TypeError("Expected signal to be an instanceof AbortSignal");
            this[GS] = {
                method: Z,
                redirect: B.redirect || A.redirect || "follow",
                headers: G,
                parsedURL: Q,
                signal: F
            }, this.follow = B.follow !== void 0 ? B.follow : A.follow !== void 0 ? A.follow : 20, this.compress = B.compress !== void 0 ? B.compress : A.compress !== void 0 ? A.compress : !0, this.counter = B.counter || A.counter || 0, this.agent = B.agent || A.agent
        }
        get method() {
            return this[GS].method
        }
        get url() {
            return b08(this[GS].parsedURL)
        }
        get headers() {
            return this[GS].headers
        }
        get redirect() {
            return this[GS].redirect
        }
        get signal() {
            return this[GS].signal
        }
        clone() {
            return new Fv(this)
        }
    }
    TI.mixIn(Fv.prototype);
    Object.defineProperty(Fv.prototype, Symbol.toStringTag, {
        value: "Request",
        writable: !1,
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperties(Fv.prototype, {
        method: {
            enumerable: !0
        },
        url: {
            enumerable: !0
        },
        headers: {
            enumerable: !0
        },
        redirect: {
            enumerable: !0
        },
        clone: {
            enumerable: !0
        },
        signal: {
            enumerable: !0
        }
    });

    function g08(A) {
        let B = A[GS].parsedURL,
            Q = new cE(A[GS].headers);
        if (!Q.has("Accept")) Q.set("Accept", "*/*");
        if (!B.protocol || !B.hostname) throw new TypeError("Only absolute URLs are supported");
        if (!/^https?:$/.test(B.protocol)) throw new TypeError("Only HTTP(S) protocols are supported");
        if (A.signal && A.body instanceof $$.Readable && !f08) throw new Error("Cancellation of streamed requests with AbortSignal is not supported in node < 8");
        let Z = null;
        if (A.body == null && /^(POST|PUT)$/i.test(A.method)) Z = "0";
        if (A.body != null) {
            let G = ZUB(A);
            if (typeof G === "number") Z = String(G)
        }
        if (Z) Q.set("Content-Length", Z);
        if (!Q.has("User-Agent")) Q.set("User-Agent", "node-fetch/1.0 (+https://github.com/bitinn/node-fetch)");
        if (A.compress && !Q.has("Accept-Encoding")) Q.set("Accept-Encoding", "gzip,deflate");
        let D = A.agent;
        if (typeof D === "function") D = D(B);
        return Object.assign({}, B, {
            method: A.method,
            headers: y08(Q),
            agent: D
        })
    }

    function K11(A) {
        Error.call(this, A), this.type = "aborted", this.message = A, Error.captureStackTrace(this, this.constructor)
    }
    K11.prototype = Object.create(Error.prototype);
    K11.prototype.constructor = K11;
    K11.prototype.name = "AbortError";
    var yD1 = Nx1.URL || eEB.URL,
        oEB = $$.PassThrough,
        u08 = function A(B, Q) {
            let Z = new yD1(Q).hostname,
                D = new yD1(B).hostname;
            return Z === D || Z[Z.length - D.length - 1] === "." && Z.endsWith(D)
        },
        m08 = function A(B, Q) {
            let Z = new yD1(Q).protocol,
                D = new yD1(B).protocol;
            return Z === D
        };

    function Gv(A, B) {
        if (!Gv.Promise) throw new Error("native promise missing, set fetch.Promise to your favorite alternative");
        return TI.Promise = Gv.Promise, new Gv.Promise(function(Q, Z) {
            let D = new Fv(A, B),
                G = g08(D),
                F = (G.protocol === "https:" ? T08 : tEB).request,
                I = D.signal,
                Y = null,
                W = function C() {
                    let H = new K11("The user aborted a request.");
                    if (Z(H), D.body && D.body instanceof $$.Readable) cU0(D.body, H);
                    if (!Y || !Y.body) return;
                    Y.body.emit("error", H)
                };
            if (I && I.aborted) {
                W();
                return
            }
            let J = function C() {
                    W(), K()
                },
                X = F(G),
                V;
            if (I) I.addEventListener("abort", J);

            function K() {
                if (X.abort(), I) I.removeEventListener("abort", J);
                clearTimeout(V)
            }
            if (D.timeout) X.once("socket", function(C) {
                V = setTimeout(function() {
                    Z(new eY(`network timeout at: ${D.url}`, "request-timeout")), K()
                }, D.timeout)
            });
            if (X.on("error", function(C) {
                    if (Z(new eY(`request to ${D.url} failed, reason: ${C.message}`, "system", C)), Y && Y.body) cU0(Y.body, C);
                    K()
                }), d08(X, function(C) {
                    if (I && I.aborted) return;
                    if (Y && Y.body) cU0(Y.body, C)
                }), parseInt(process.version.substring(1)) < 14) X.on("socket", function(C) {
                C.addListener("close", function(H) {
                    let z = C.listenerCount("data") > 0;
                    if (Y && z && !H && !(I && I.aborted)) {
                        let $ = new Error("Premature close");
                        $.code = "ERR_STREAM_PREMATURE_CLOSE", Y.body.emit("error", $)
                    }
                })
            });
            X.on("response", function(C) {
                clearTimeout(V);
                let H = k08(C.headers);
                if (Gv.isRedirect(C.statusCode)) {
                    let R = H.get("Location"),
                        O = null;
                    try {
                        O = R === null ? null : new yD1(R, D.url).toString()
                    } catch (P) {
                        if (D.redirect !== "manual") {
                            Z(new eY(`uri requested responds with an invalid redirect URL: ${R}`, "invalid-redirect")), K();
                            return
                        }
                    }
                    switch (D.redirect) {
                        case "error":
                            Z(new eY(`uri requested responds with a redirect, redirect mode is set to error: ${D.url}`, "no-redirect")), K();
                            return;
                        case "manual":
                            if (O !== null) try {
                                H.set("Location", O)
                            } catch (j) {
                                Z(j)
                            }
                            break;
                        case "follow":
                            if (O === null) break;
                            if (D.counter >= D.follow) {
                                Z(new eY(`maximum redirect reached at: ${D.url}`, "max-redirect")), K();
                                return
                            }
                            let P = {
                                headers: new cE(D.headers),
                                follow: D.follow,
                                counter: D.counter + 1,
                                agent: D.agent,
                                compress: D.compress,
                                method: D.method,
                                body: D.body,
                                signal: D.signal,
                                timeout: D.timeout,
                                size: D.size
                            };
                            if (!u08(D.url, O) || !m08(D.url, O))
                                for (let j of ["authorization", "www-authenticate", "cookie", "cookie2"]) P.headers.delete(j);
                            if (C.statusCode !== 303 && D.body && ZUB(D) === null) {
                                Z(new eY("Cannot follow redirect with body being a readable stream", "unsupported-redirect")), K();
                                return
                            }
                            if (C.statusCode === 303 || (C.statusCode === 301 || C.statusCode === 302) && D.method === "POST") P.method = "GET", P.body = void 0, P.headers.delete("content-length");
                            Q(Gv(new Fv(O, P))), K();
                            return
                    }
                }
                C.once("end", function() {
                    if (I) I.removeEventListener("abort", J)
                });
                let z = C.pipe(new oEB),
                    $ = {
                        url: D.url,
                        status: C.statusCode,
                        statusText: C.statusMessage,
                        headers: H,
                        size: D.size,
                        timeout: D.timeout,
                        counter: D.counter
                    },
                    L = H.get("Content-Encoding");
                if (!D.compress || D.method === "HEAD" || L === null || C.statusCode === 204 || C.statusCode === 304) {
                    Y = new dE(z, $), Q(Y);
                    return
                }
                let N = {
                    flush: um.Z_SYNC_FLUSH,
                    finishFlush: um.Z_SYNC_FLUSH
                };
                if (L == "gzip" || L == "x-gzip") {
                    z = z.pipe(um.createGunzip(N)), Y = new dE(z, $), Q(Y);
                    return
                }
                if (L == "deflate" || L == "x-deflate") {
                    let R = C.pipe(new oEB);
                    R.once("data", function(O) {
                        if ((O[0] & 15) === 8) z = z.pipe(um.createInflate());
                        else z = z.pipe(um.createInflateRaw());
                        Y = new dE(z, $), Q(Y)
                    }), R.on("end", function() {
                        if (!Y) Y = new dE(z, $), Q(Y)
                    });
                    return
                }
                if (L == "br" && typeof um.createBrotliDecompress === "function") {
                    z = z.pipe(um.createBrotliDecompress()), Y = new dE(z, $), Q(Y);
                    return
                }
                Y = new dE(z, $), Q(Y)
            }), j08(X, D)
        })
    }

    function d08(A, B) {
        let Q;
        A.on("socket", function(Z) {
            Q = Z
        }), A.on("response", function(Z) {
            let D = Z.headers;
            if (D["transfer-encoding"] === "chunked" && !D["content-length"]) Z.once("close", function(G) {
                if (Q && Q.listenerCount("data") > 0 && !G) {
                    let I = new Error("Premature close");
                    I.code = "ERR_STREAM_PREMATURE_CLOSE", B(I)
                }
            })
        })
    }

    function cU0(A, B) {
        if (A.destroy) A.destroy(B);
        else A.emit("error", B), A.end()
    }
    Gv.isRedirect = function(A) {
        return A === 301 || A === 302 || A === 303 || A === 307 || A === 308
    };
    Gv.Promise = global.Promise;
    GUB.exports = q$ = Gv;
    Object.defineProperty(q$, "__esModule", {
        value: !0
    });
    q$.default = q$;
    q$.Headers = cE;
    q$.Request = Fv;
    q$.Response = dE;
    q$.FetchError = eY;
    q$.AbortError = K11
});