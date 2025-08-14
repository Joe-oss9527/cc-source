var dn = E((d45, CjA) => {
    var {
        extractBody: NkQ,
        mixinBody: LkQ,
        cloneBody: MkQ,
        bodyUnusable: AjA
    } = Ln(), {
        Headers: WjA,
        fill: RkQ,
        HeadersList: hU1,
        setHeadersGuard: bA0,
        getHeadersGuard: OkQ,
        setHeadersList: JjA,
        getHeadersList: BjA
    } = eh(), {
        FinalizationRegistry: TkQ
    } = eSA()(), bU1 = e4(), QjA = W1("node:util"), {
        isValidHTTPToken: PkQ,
        sameOrigin: ZjA,
        environmentSettingsObject: vU1
    } = tK(), {
        forbiddenMethodsSet: SkQ,
        corsSafeListedMethodsSet: jkQ,
        referrerPolicy: ykQ,
        requestRedirect: kkQ,
        requestMode: _kQ,
        requestCredentials: xkQ,
        requestCache: vkQ,
        requestDuplex: bkQ
    } = xQ1(), {
        kEnumerableProperty: nG,
        normalizedMethodRecordsBase: fkQ,
        normalizedMethodRecords: hkQ
    } = bU1, {
        kHeaders: ZC,
        kSignal: fU1,
        kState: T7,
        kDispatcher: vA0
    } = ay(), {
        webidl: YQ
    } = LY(), {
        URLSerializer: gkQ
    } = qV(), {
        kConstruct: gU1
    } = XZ(), ukQ = W1("node:assert"), {
        getMaxListeners: DjA,
        setMaxListeners: GjA,
        getEventListeners: mkQ,
        defaultMaxListeners: FjA
    } = W1("node:events"), dkQ = Symbol("abortController"), XjA = new TkQ(({
        signal: A,
        abort: B
    }) => {
        A.removeEventListener("abort", B)
    }), uU1 = new WeakMap;

    function IjA(A) {
        return B;

        function B() {
            let Q = A.deref();
            if (Q !== void 0) {
                XjA.unregister(B), this.removeEventListener("abort", B), Q.abort(this.reason);
                let Z = uU1.get(Q.signal);
                if (Z !== void 0) {
                    if (Z.size !== 0) {
                        for (let D of Z) {
                            let G = D.deref();
                            if (G !== void 0) G.abort(this.reason)
                        }
                        Z.clear()
                    }
                    uU1.delete(Q.signal)
                }
            }
        }
    }
    var YjA = !1;
    class x3 {
        constructor(A, B = {}) {
            if (YQ.util.markAsUncloneable(this), A === gU1) return;
            let Q = "Request constructor";
            YQ.argumentLengthCheck(arguments, 1, Q), A = YQ.converters.RequestInfo(A, Q, "input"), B = YQ.converters.RequestInit(B, Q, "init");
            let Z = null,
                D = null,
                G = vU1.settingsObject.baseUrl,
                F = null;
            if (typeof A === "string") {
                this[vA0] = B.dispatcher;
                let z;
                try {
                    z = new URL(A, G)
                } catch ($) {
                    throw new TypeError("Failed to parse URL from " + A, {
                        cause: $
                    })
                }
                if (z.username || z.password) throw new TypeError("Request cannot be constructed from a URL that includes credentials: " + A);
                Z = mU1({
                    urlList: [z]
                }), D = "cors"
            } else this[vA0] = B.dispatcher || A[vA0], ukQ(A instanceof x3), Z = A[T7], F = A[fU1];
            let I = vU1.settingsObject.origin,
                Y = "client";
            if (Z.window?.constructor?.name === "EnvironmentSettingsObject" && ZjA(Z.window, I)) Y = Z.window;
            if (B.window != null) throw new TypeError(`'window' option '${Y}' must be null`);
            if ("window" in B) Y = "no-window";
            Z = mU1({
                method: Z.method,
                headersList: Z.headersList,
                unsafeRequest: Z.unsafeRequest,
                client: vU1.settingsObject,
                window: Y,
                priority: Z.priority,
                origin: Z.origin,
                referrer: Z.referrer,
                referrerPolicy: Z.referrerPolicy,
                mode: Z.mode,
                credentials: Z.credentials,
                cache: Z.cache,
                redirect: Z.redirect,
                integrity: Z.integrity,
                keepalive: Z.keepalive,
                reloadNavigation: Z.reloadNavigation,
                historyNavigation: Z.historyNavigation,
                urlList: [...Z.urlList]
            });
            let W = Object.keys(B).length !== 0;
            if (W) {
                if (Z.mode === "navigate") Z.mode = "same-origin";
                Z.reloadNavigation = !1, Z.historyNavigation = !1, Z.origin = "client", Z.referrer = "client", Z.referrerPolicy = "", Z.url = Z.urlList[Z.urlList.length - 1], Z.urlList = [Z.url]
            }
            if (B.referrer !== void 0) {
                let z = B.referrer;
                if (z === "") Z.referrer = "no-referrer";
                else {
                    let $;
                    try {
                        $ = new URL(z, G)
                    } catch (L) {
                        throw new TypeError(`Referrer "${z}" is not a valid URL.`, {
                            cause: L
                        })
                    }
                    if ($.protocol === "about:" && $.hostname === "client" || I && !ZjA($, vU1.settingsObject.baseUrl)) Z.referrer = "client";
                    else Z.referrer = $
                }
            }
            if (B.referrerPolicy !== void 0) Z.referrerPolicy = B.referrerPolicy;
            let J;
            if (B.mode !== void 0) J = B.mode;
            else J = D;
            if (J === "navigate") throw YQ.errors.exception({
                header: "Request constructor",
                message: "invalid request mode navigate."
            });
            if (J != null) Z.mode = J;
            if (B.credentials !== void 0) Z.credentials = B.credentials;
            if (B.cache !== void 0) Z.cache = B.cache;
            if (Z.cache === "only-if-cached" && Z.mode !== "same-origin") throw new TypeError("'only-if-cached' can be set only with 'same-origin' mode");
            if (B.redirect !== void 0) Z.redirect = B.redirect;
            if (B.integrity != null) Z.integrity = String(B.integrity);
            if (B.keepalive !== void 0) Z.keepalive = Boolean(B.keepalive);
            if (B.method !== void 0) {
                let z = B.method,
                    $ = hkQ[z];
                if ($ !== void 0) Z.method = $;
                else {
                    if (!PkQ(z)) throw new TypeError(`'${z}' is not a valid HTTP method.`);
                    let L = z.toUpperCase();
                    if (SkQ.has(L)) throw new TypeError(`'${z}' HTTP method is unsupported.`);
                    z = fkQ[L] ?? z, Z.method = z
                }
                if (!YjA && Z.method === "patch") process.emitWarning("Using `patch` is highly likely to result in a `405 Method Not Allowed`. `PATCH` is much more likely to succeed.", {
                    code: "UNDICI-FETCH-patch"
                }), YjA = !0
            }
            if (B.signal !== void 0) F = B.signal;
            this[T7] = Z;
            let X = new AbortController;
            if (this[fU1] = X.signal, F != null) {
                if (!F || typeof F.aborted !== "boolean" || typeof F.addEventListener !== "function") throw new TypeError("Failed to construct 'Request': member signal is not of type AbortSignal.");
                if (F.aborted) X.abort(F.reason);
                else {
                    this[dkQ] = X;
                    let z = new WeakRef(X),
                        $ = IjA(z);
                    try {
                        if (typeof DjA === "function" && DjA(F) === FjA) GjA(1500, F);
                        else if (mkQ(F, "abort").length >= FjA) GjA(1500, F)
                    } catch {}
                    bU1.addAbortListener(F, $), XjA.register(X, {
                        signal: F,
                        abort: $
                    }, $)
                }
            }
            if (this[ZC] = new WjA(gU1), JjA(this[ZC], Z.headersList), bA0(this[ZC], "request"), J === "no-cors") {
                if (!jkQ.has(Z.method)) throw new TypeError(`'${Z.method} is unsupported in no-cors mode.`);
                bA0(this[ZC], "request-no-cors")
            }
            if (W) {
                let z = BjA(this[ZC]),
                    $ = B.headers !== void 0 ? B.headers : new hU1(z);
                if (z.clear(), $ instanceof hU1) {
                    for (let {
                            name: L,
                            value: N
                        }
                        of $.rawValues()) z.append(L, N, !1);
                    z.cookies = $.cookies
                } else RkQ(this[ZC], $)
            }
            let V = A instanceof x3 ? A[T7].body : null;
            if ((B.body != null || V != null) && (Z.method === "GET" || Z.method === "HEAD")) throw new TypeError("Request with GET/HEAD method cannot have body.");
            let K = null;
            if (B.body != null) {
                let [z, $] = NkQ(B.body, Z.keepalive);
                if (K = z, $ && !BjA(this[ZC]).contains("content-type", !0)) this[ZC].append("content-type", $)
            }
            let C = K ?? V;
            if (C != null && C.source == null) {
                if (K != null && B.duplex == null) throw new TypeError("RequestInit: duplex option is required when sending a body.");
                if (Z.mode !== "same-origin" && Z.mode !== "cors") throw new TypeError('If request is made from ReadableStream, mode should be "same-origin" or "cors"');
                Z.useCORSPreflightFlag = !0
            }
            let H = C;
            if (K == null && V != null) {
                if (AjA(A)) throw new TypeError("Cannot construct a Request with a Request object that has already been used.");
                let z = new TransformStream;
                V.stream.pipeThrough(z), H = {
                    source: V.source,
                    length: V.length,
                    stream: z.readable
                }
            }
            this[T7].body = H
        }
        get method() {
            return YQ.brandCheck(this, x3), this[T7].method
        }
        get url() {
            return YQ.brandCheck(this, x3), gkQ(this[T7].url)
        }
        get headers() {
            return YQ.brandCheck(this, x3), this[ZC]
        }
        get destination() {
            return YQ.brandCheck(this, x3), this[T7].destination
        }
        get referrer() {
            if (YQ.brandCheck(this, x3), this[T7].referrer === "no-referrer") return "";
            if (this[T7].referrer === "client") return "about:client";
            return this[T7].referrer.toString()
        }
        get referrerPolicy() {
            return YQ.brandCheck(this, x3), this[T7].referrerPolicy
        }
        get mode() {
            return YQ.brandCheck(this, x3), this[T7].mode
        }
        get credentials() {
            return this[T7].credentials
        }
        get cache() {
            return YQ.brandCheck(this, x3), this[T7].cache
        }
        get redirect() {
            return YQ.brandCheck(this, x3), this[T7].redirect
        }
        get integrity() {
            return YQ.brandCheck(this, x3), this[T7].integrity
        }
        get keepalive() {
            return YQ.brandCheck(this, x3), this[T7].keepalive
        }
        get isReloadNavigation() {
            return YQ.brandCheck(this, x3), this[T7].reloadNavigation
        }
        get isHistoryNavigation() {
            return YQ.brandCheck(this, x3), this[T7].historyNavigation
        }
        get signal() {
            return YQ.brandCheck(this, x3), this[fU1]
        }
        get body() {
            return YQ.brandCheck(this, x3), this[T7].body ? this[T7].body.stream : null
        }
        get bodyUsed() {
            return YQ.brandCheck(this, x3), !!this[T7].body && bU1.isDisturbed(this[T7].body.stream)
        }
        get duplex() {
            return YQ.brandCheck(this, x3), "half"
        }
        clone() {
            if (YQ.brandCheck(this, x3), AjA(this)) throw new TypeError("unusable");
            let A = VjA(this[T7]),
                B = new AbortController;
            if (this.signal.aborted) B.abort(this.signal.reason);
            else {
                let Q = uU1.get(this.signal);
                if (Q === void 0) Q = new Set, uU1.set(this.signal, Q);
                let Z = new WeakRef(B);
                Q.add(Z), bU1.addAbortListener(B.signal, IjA(Z))
            }
            return KjA(A, B.signal, OkQ(this[ZC]))
        } [QjA.inspect.custom](A, B) {
            if (B.depth === null) B.depth = 2;
            B.colors ??= !0;
            let Q = {
                method: this.method,
                url: this.url,
                headers: this.headers,
                destination: this.destination,
                referrer: this.referrer,
                referrerPolicy: this.referrerPolicy,
                mode: this.mode,
                credentials: this.credentials,
                cache: this.cache,
                redirect: this.redirect,
                integrity: this.integrity,
                keepalive: this.keepalive,
                isReloadNavigation: this.isReloadNavigation,
                isHistoryNavigation: this.isHistoryNavigation,
                signal: this.signal
            };
            return `Request ${QjA.formatWithOptions(B,Q)}`
        }
    }
    LkQ(x3);

    function mU1(A) {
        return {
            method: A.method ?? "GET",
            localURLsOnly: A.localURLsOnly ?? !1,
            unsafeRequest: A.unsafeRequest ?? !1,
            body: A.body ?? null,
            client: A.client ?? null,
            reservedClient: A.reservedClient ?? null,
            replacesClientId: A.replacesClientId ?? "",
            window: A.window ?? "client",
            keepalive: A.keepalive ?? !1,
            serviceWorkers: A.serviceWorkers ?? "all",
            initiator: A.initiator ?? "",
            destination: A.destination ?? "",
            priority: A.priority ?? null,
            origin: A.origin ?? "client",
            policyContainer: A.policyContainer ?? "client",
            referrer: A.referrer ?? "client",
            referrerPolicy: A.referrerPolicy ?? "",
            mode: A.mode ?? "no-cors",
            useCORSPreflightFlag: A.useCORSPreflightFlag ?? !1,
            credentials: A.credentials ?? "same-origin",
            useCredentials: A.useCredentials ?? !1,
            cache: A.cache ?? "default",
            redirect: A.redirect ?? "follow",
            integrity: A.integrity ?? "",
            cryptoGraphicsNonceMetadata: A.cryptoGraphicsNonceMetadata ?? "",
            parserMetadata: A.parserMetadata ?? "",
            reloadNavigation: A.reloadNavigation ?? !1,
            historyNavigation: A.historyNavigation ?? !1,
            userActivation: A.userActivation ?? !1,
            taintedOrigin: A.taintedOrigin ?? !1,
            redirectCount: A.redirectCount ?? 0,
            responseTainting: A.responseTainting ?? "basic",
            preventNoCacheCacheControlHeaderModification: A.preventNoCacheCacheControlHeaderModification ?? !1,
            done: A.done ?? !1,
            timingAllowFailed: A.timingAllowFailed ?? !1,
            urlList: A.urlList,
            url: A.urlList[0],
            headersList: A.headersList ? new hU1(A.headersList) : new hU1
        }
    }

    function VjA(A) {
        let B = mU1({
            ...A,
            body: null
        });
        if (A.body != null) B.body = MkQ(B, A.body);
        return B
    }

    function KjA(A, B, Q) {
        let Z = new x3(gU1);
        return Z[T7] = A, Z[fU1] = B, Z[ZC] = new WjA(gU1), JjA(Z[ZC], A.headersList), bA0(Z[ZC], Q), Z
    }
    Object.defineProperties(x3.prototype, {
        method: nG,
        url: nG,
        headers: nG,
        redirect: nG,
        clone: nG,
        signal: nG,
        duplex: nG,
        destination: nG,
        body: nG,
        bodyUsed: nG,
        isHistoryNavigation: nG,
        isReloadNavigation: nG,
        keepalive: nG,
        integrity: nG,
        cache: nG,
        credentials: nG,
        attribute: nG,
        referrerPolicy: nG,
        referrer: nG,
        mode: nG,
        [Symbol.toStringTag]: {
            value: "Request",
            configurable: !0
        }
    });
    YQ.converters.Request = YQ.interfaceConverter(x3);
    YQ.converters.RequestInfo = function(A, B, Q) {
        if (typeof A === "string") return YQ.converters.USVString(A, B, Q);
        if (A instanceof x3) return YQ.converters.Request(A, B, Q);
        return YQ.converters.USVString(A, B, Q)
    };
    YQ.converters.AbortSignal = YQ.interfaceConverter(AbortSignal);
    YQ.converters.RequestInit = YQ.dictionaryConverter([{
        key: "method",
        converter: YQ.converters.ByteString
    }, {
        key: "headers",
        converter: YQ.converters.HeadersInit
    }, {
        key: "body",
        converter: YQ.nullableConverter(YQ.converters.BodyInit)
    }, {
        key: "referrer",
        converter: YQ.converters.USVString
    }, {
        key: "referrerPolicy",
        converter: YQ.converters.DOMString,
        allowedValues: ykQ
    }, {
        key: "mode",
        converter: YQ.converters.DOMString,
        allowedValues: _kQ
    }, {
        key: "credentials",
        converter: YQ.converters.DOMString,
        allowedValues: xkQ
    }, {
        key: "cache",
        converter: YQ.converters.DOMString,
        allowedValues: vkQ
    }, {
        key: "redirect",
        converter: YQ.converters.DOMString,
        allowedValues: kkQ
    }, {
        key: "integrity",
        converter: YQ.converters.DOMString
    }, {
        key: "keepalive",
        converter: YQ.converters.boolean
    }, {
        key: "signal",
        converter: YQ.nullableConverter((A) => YQ.converters.AbortSignal(A, "RequestInit", "signal", {
            strict: !1
        }))
    }, {
        key: "window",
        converter: YQ.converters.any
    }, {
        key: "duplex",
        converter: YQ.converters.DOMString,
        allowedValues: bkQ
    }, {
        key: "dispatcher",
        converter: YQ.converters.any
    }]);
    CjA.exports = {
        Request: x3,
        makeRequest: mU1,
        fromInnerRequest: KjA,
        cloneRequest: VjA
    }
});