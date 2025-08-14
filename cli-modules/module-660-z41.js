var z41 = E((c45, SjA) => {
    var {
        makeNetworkError: d5,
        makeAppropriateNetworkError: dU1,
        filterResponse: fA0,
        makeResponse: cU1,
        fromInnerResponse: ckQ
    } = C41(), {
        HeadersList: HjA
    } = eh(), {
        Request: lkQ,
        cloneRequest: pkQ
    } = dn(), Gk = W1("node:zlib"), {
        bytesMatch: ikQ,
        makePolicyContainer: nkQ,
        clonePolicyContainer: akQ,
        requestBadPort: skQ,
        TAOCheck: rkQ,
        appendRequestOriginHeader: okQ,
        responseLocationURL: tkQ,
        requestCurrentURL: tN,
        setRequestReferrerPolicyOnRedirect: ekQ,
        tryUpgradeRequestToAPotentiallyTrustworthyURL: A_Q,
        createOpaqueTimingInfo: dA0,
        appendFetchMetadata: B_Q,
        corsCheck: Q_Q,
        crossOriginResourcePolicyCheck: Z_Q,
        determineRequestsReferrer: D_Q,
        coarsenedSharedCurrentTime: H41,
        createDeferredPromise: G_Q,
        isBlobLike: F_Q,
        sameOrigin: mA0,
        isCancelled: Ag,
        isAborted: zjA,
        isErrorLike: I_Q,
        fullyReadBody: Y_Q,
        readableStreamClose: W_Q,
        isomorphicEncode: lU1,
        urlIsLocal: J_Q,
        urlIsHttpHttpsScheme: cA0,
        urlHasHttpsScheme: X_Q,
        clampAndCoarsenConnectionTimingInfo: V_Q,
        simpleRangeHeaderValue: K_Q,
        buildContentRange: C_Q,
        createInflate: H_Q,
        extractMimeType: z_Q
    } = tK(), {
        kState: $jA,
        kDispatcher: E_Q
    } = ay(), Bg = W1("node:assert"), {
        safelyExtractBody: lA0,
        extractBody: EjA
    } = Ln(), {
        redirectStatusSet: qjA,
        nullBodyStatus: NjA,
        safeMethodsSet: U_Q,
        requestBodyHeader: w_Q,
        subresourceSet: $_Q
    } = xQ1(), q_Q = W1("node:events"), {
        Readable: N_Q,
        pipeline: L_Q,
        finished: M_Q
    } = W1("node:stream"), {
        addAbortListener: R_Q,
        isErrored: O_Q,
        isReadable: pU1,
        bufferToLowerCasedHeaderName: UjA
    } = e4(), {
        dataURLProcessor: T_Q,
        serializeAMimeType: P_Q,
        minimizeSupportedMimeType: S_Q
    } = qV(), {
        getGlobalDispatcher: j_Q
    } = PU1(), {
        webidl: y_Q
    } = LY(), {
        STATUS_CODES: k_Q
    } = W1("node:http"), __Q = ["GET", "HEAD"], x_Q = typeof __UNDICI_IS_NODE__ !== "undefined" || typeof esbuildDetection !== "undefined" ? "node" : "undici", hA0;
    class pA0 extends q_Q {
        constructor(A) {
            super();
            this.dispatcher = A, this.connection = null, this.dump = !1, this.state = "ongoing"
        }
        terminate(A) {
            if (this.state !== "ongoing") return;
            this.state = "terminated", this.connection?.destroy(A), this.emit("terminated", A)
        }
        abort(A) {
            if (this.state !== "ongoing") return;
            if (this.state = "aborted", !A) A = new DOMException("The operation was aborted.", "AbortError");
            this.serializedAbortReason = A, this.connection?.destroy(A), this.emit("terminated", A)
        }
    }

    function v_Q(A) {
        LjA(A, "fetch")
    }

    function b_Q(A, B = void 0) {
        y_Q.argumentLengthCheck(arguments, 1, "globalThis.fetch");
        let Q = G_Q(),
            Z;
        try {
            Z = new lkQ(A, B)
        } catch (J) {
            return Q.reject(J), Q.promise
        }
        let D = Z[$jA];
        if (Z.signal.aborted) return gA0(Q, D, null, Z.signal.reason), Q.promise;
        if (D.client.globalObject?.constructor?.name === "ServiceWorkerGlobalScope") D.serviceWorkers = "none";
        let F = null,
            I = !1,
            Y = null;
        return R_Q(Z.signal, () => {
            I = !0, Bg(Y != null), Y.abort(Z.signal.reason);
            let J = F?.deref();
            gA0(Q, D, J, Z.signal.reason)
        }), Y = RjA({
            request: D,
            processResponseEndOfBody: v_Q,
            processResponse: (J) => {
                if (I) return;
                if (J.aborted) {
                    gA0(Q, D, F, Y.serializedAbortReason);
                    return
                }
                if (J.type === "error") {
                    Q.reject(new TypeError("fetch failed", {
                        cause: J.error
                    }));
                    return
                }
                F = new WeakRef(ckQ(J, "immutable")), Q.resolve(F.deref()), Q = null
            },
            dispatcher: Z[E_Q]
        }), Q.promise
    }

    function LjA(A, B = "other") {
        if (A.type === "error" && A.aborted) return;
        if (!A.urlList?.length) return;
        let Q = A.urlList[0],
            Z = A.timingInfo,
            D = A.cacheState;
        if (!cA0(Q)) return;
        if (Z === null) return;
        if (!A.timingAllowPassed) Z = dA0({
            startTime: Z.startTime
        }), D = "";
        Z.endTime = H41(), A.timingInfo = Z, MjA(Z, Q.href, B, globalThis, D)
    }
    var MjA = performance.markResourceTiming;

    function gA0(A, B, Q, Z) {
        if (A) A.reject(Z);
        if (B.body != null && pU1(B.body?.stream)) B.body.stream.cancel(Z).catch((G) => {
            if (G.code === "ERR_INVALID_STATE") return;
            throw G
        });
        if (Q == null) return;
        let D = Q[$jA];
        if (D.body != null && pU1(D.body?.stream)) D.body.stream.cancel(Z).catch((G) => {
            if (G.code === "ERR_INVALID_STATE") return;
            throw G
        })
    }

    function RjA({
        request: A,
        processRequestBodyChunkLength: B,
        processRequestEndOfBody: Q,
        processResponse: Z,
        processResponseEndOfBody: D,
        processResponseConsumeBody: G,
        useParallelQueue: F = !1,
        dispatcher: I = j_Q()
    }) {
        Bg(I);
        let Y = null,
            W = !1;
        if (A.client != null) Y = A.client.globalObject, W = A.client.crossOriginIsolatedCapability;
        let J = H41(W),
            X = dA0({
                startTime: J
            }),
            V = {
                controller: new pA0(I),
                request: A,
                timingInfo: X,
                processRequestBodyChunkLength: B,
                processRequestEndOfBody: Q,
                processResponse: Z,
                processResponseConsumeBody: G,
                processResponseEndOfBody: D,
                taskDestination: Y,
                crossOriginIsolatedCapability: W
            };
        if (Bg(!A.body || A.body.stream), A.window === "client") A.window = A.client?.globalObject?.constructor?.name === "Window" ? A.client : "no-window";
        if (A.origin === "client") A.origin = A.client.origin;
        if (A.policyContainer === "client")
            if (A.client != null) A.policyContainer = akQ(A.client.policyContainer);
            else A.policyContainer = nkQ();
        if (!A.headersList.contains("accept", !0)) A.headersList.append("accept", "*/*", !0);
        if (!A.headersList.contains("accept-language", !0)) A.headersList.append("accept-language", "*", !0);
        if (A.priority === null);
        if ($_Q.has(A.destination));
        return OjA(V).catch((K) => {
            V.controller.terminate(K)
        }), V.controller
    }
    async function OjA(A, B = !1) {
        let Q = A.request,
            Z = null;
        if (Q.localURLsOnly && !J_Q(tN(Q))) Z = d5("local URLs only");
        if (A_Q(Q), skQ(Q) === "blocked") Z = d5("bad port");
        if (Q.referrerPolicy === "") Q.referrerPolicy = Q.policyContainer.referrerPolicy;
        if (Q.referrer !== "no-referrer") Q.referrer = D_Q(Q);
        if (Z === null) Z = await (async () => {
            let G = tN(Q);
            if (mA0(G, Q.url) && Q.responseTainting === "basic" || G.protocol === "data:" || (Q.mode === "navigate" || Q.mode === "websocket")) return Q.responseTainting = "basic", await wjA(A);
            if (Q.mode === "same-origin") return d5('request mode cannot be "same-origin"');
            if (Q.mode === "no-cors") {
                if (Q.redirect !== "follow") return d5('redirect mode cannot be "follow" for "no-cors" request');
                return Q.responseTainting = "opaque", await wjA(A)
            }
            if (!cA0(tN(Q))) return d5("URL scheme must be a HTTP(S) scheme");
            return Q.responseTainting = "cors", await TjA(A)
        })();
        if (B) return Z;
        if (Z.status !== 0 && !Z.internalResponse) {
            if (Q.responseTainting === "cors");
            if (Q.responseTainting === "basic") Z = fA0(Z, "basic");
            else if (Q.responseTainting === "cors") Z = fA0(Z, "cors");
            else if (Q.responseTainting === "opaque") Z = fA0(Z, "opaque");
            else Bg(!1)
        }
        let D = Z.status === 0 ? Z : Z.internalResponse;
        if (D.urlList.length === 0) D.urlList.push(...Q.urlList);
        if (!Q.timingAllowFailed) Z.timingAllowPassed = !0;
        if (Z.type === "opaque" && D.status === 206 && D.rangeRequested && !Q.headers.contains("range", !0)) Z = D = d5();
        if (Z.status !== 0 && (Q.method === "HEAD" || Q.method === "CONNECT" || NjA.includes(D.status))) D.body = null, A.controller.dump = !0;
        if (Q.integrity) {
            let G = (I) => uA0(A, d5(I));
            if (Q.responseTainting === "opaque" || Z.body == null) {
                G(Z.error);
                return
            }
            let F = (I) => {
                if (!ikQ(I, Q.integrity)) {
                    G("integrity mismatch");
                    return
                }
                Z.body = lA0(I)[0], uA0(A, Z)
            };
            await Y_Q(Z.body, F, G)
        } else uA0(A, Z)
    }

    function wjA(A) {
        if (Ag(A) && A.request.redirectCount === 0) return Promise.resolve(dU1(A));
        let {
            request: B
        } = A, {
            protocol: Q
        } = tN(B);
        switch (Q) {
            case "about:":
                return Promise.resolve(d5("about scheme is not supported"));
            case "blob:": {
                if (!hA0) hA0 = W1("node:buffer").resolveObjectURL;
                let Z = tN(B);
                if (Z.search.length !== 0) return Promise.resolve(d5("NetworkError when attempting to fetch resource."));
                let D = hA0(Z.toString());
                if (B.method !== "GET" || !F_Q(D)) return Promise.resolve(d5("invalid method"));
                let G = cU1(),
                    F = D.size,
                    I = lU1(`${F}`),
                    Y = D.type;
                if (!B.headersList.contains("range", !0)) {
                    let W = EjA(D);
                    G.statusText = "OK", G.body = W[0], G.headersList.set("content-length", I, !0), G.headersList.set("content-type", Y, !0)
                } else {
                    G.rangeRequested = !0;
                    let W = B.headersList.get("range", !0),
                        J = K_Q(W, !0);
                    if (J === "failure") return Promise.resolve(d5("failed to fetch the data URL"));
                    let {
                        rangeStartValue: X,
                        rangeEndValue: V
                    } = J;
                    if (X === null) X = F - V, V = X + V - 1;
                    else {
                        if (X >= F) return Promise.resolve(d5("Range start is greater than the blob's size."));
                        if (V === null || V >= F) V = F - 1
                    }
                    let K = D.slice(X, V, Y),
                        C = EjA(K);
                    G.body = C[0];
                    let H = lU1(`${K.size}`),
                        z = C_Q(X, V, F);
                    G.status = 206, G.statusText = "Partial Content", G.headersList.set("content-length", H, !0), G.headersList.set("content-type", Y, !0), G.headersList.set("content-range", z, !0)
                }
                return Promise.resolve(G)
            }
            case "data:": {
                let Z = tN(B),
                    D = T_Q(Z);
                if (D === "failure") return Promise.resolve(d5("failed to fetch the data URL"));
                let G = P_Q(D.mimeType);
                return Promise.resolve(cU1({
                    statusText: "OK",
                    headersList: [
                        ["content-type", {
                            name: "Content-Type",
                            value: G
                        }]
                    ],
                    body: lA0(D.body)[0]
                }))
            }
            case "file:":
                return Promise.resolve(d5("not implemented... yet..."));
            case "http:":
            case "https:":
                return TjA(A).catch((Z) => d5(Z));
            default:
                return Promise.resolve(d5("unknown scheme"))
        }
    }

    function f_Q(A, B) {
        if (A.request.done = !0, A.processResponseDone != null) queueMicrotask(() => A.processResponseDone(B))
    }

    function uA0(A, B) {
        let Q = A.timingInfo,
            Z = () => {
                let G = Date.now();
                if (A.request.destination === "document") A.controller.fullTimingInfo = Q;
                A.controller.reportTimingSteps = () => {
                    if (A.request.url.protocol !== "https:") return;
                    Q.endTime = G;
                    let {
                        cacheState: I,
                        bodyInfo: Y
                    } = B;
                    if (!B.timingAllowPassed) Q = dA0(Q), I = "";
                    let W = 0;
                    if (A.request.mode !== "navigator" || !B.hasCrossOriginRedirects) {
                        W = B.status;
                        let J = z_Q(B.headersList);
                        if (J !== "failure") Y.contentType = S_Q(J)
                    }
                    if (A.request.initiatorType != null) MjA(Q, A.request.url.href, A.request.initiatorType, globalThis, I, Y, W)
                };
                let F = () => {
                    if (A.request.done = !0, A.processResponseEndOfBody != null) queueMicrotask(() => A.processResponseEndOfBody(B));
                    if (A.request.initiatorType != null) A.controller.reportTimingSteps()
                };
                queueMicrotask(() => F())
            };
        if (A.processResponse != null) queueMicrotask(() => {
            A.processResponse(B), A.processResponse = null
        });
        let D = B.type === "error" ? B : B.internalResponse ?? B;
        if (D.body == null) Z();
        else M_Q(D.body.stream, () => {
            Z()
        })
    }
    async function TjA(A) {
        let B = A.request,
            Q = null,
            Z = null,
            D = A.timingInfo;
        if (B.serviceWorkers === "all");
        if (Q === null) {
            if (B.redirect === "follow") B.serviceWorkers = "none";
            if (Z = Q = await PjA(A), B.responseTainting === "cors" && Q_Q(B, Q) === "failure") return d5("cors failure");
            if (rkQ(B, Q) === "failure") B.timingAllowFailed = !0
        }
        if ((B.responseTainting === "opaque" || Q.type === "opaque") && Z_Q(B.origin, B.client, B.destination, Z) === "blocked") return d5("blocked");
        if (qjA.has(Z.status)) {
            if (B.redirect !== "manual") A.controller.connection.destroy(void 0, !1);
            if (B.redirect === "error") Q = d5("unexpected redirect");
            else if (B.redirect === "manual") Q = Z;
            else if (B.redirect === "follow") Q = await h_Q(A, Q);
            else Bg(!1)
        }
        return Q.timingInfo = D, Q
    }

    function h_Q(A, B) {
        let Q = A.request,
            Z = B.internalResponse ? B.internalResponse : B,
            D;
        try {
            if (D = tkQ(Z, tN(Q).hash), D == null) return B
        } catch (F) {
            return Promise.resolve(d5(F))
        }
        if (!cA0(D)) return Promise.resolve(d5("URL scheme must be a HTTP(S) scheme"));
        if (Q.redirectCount === 20) return Promise.resolve(d5("redirect count exceeded"));
        if (Q.redirectCount += 1, Q.mode === "cors" && (D.username || D.password) && !mA0(Q, D)) return Promise.resolve(d5('cross origin not allowed for request mode "cors"'));
        if (Q.responseTainting === "cors" && (D.username || D.password)) return Promise.resolve(d5('URL cannot contain credentials for request mode "cors"'));
        if (Z.status !== 303 && Q.body != null && Q.body.source == null) return Promise.resolve(d5());
        if ([301, 302].includes(Z.status) && Q.method === "POST" || Z.status === 303 && !__Q.includes(Q.method)) {
            Q.method = "GET", Q.body = null;
            for (let F of w_Q) Q.headersList.delete(F)
        }
        if (!mA0(tN(Q), D)) Q.headersList.delete("authorization", !0), Q.headersList.delete("proxy-authorization", !0), Q.headersList.delete("cookie", !0), Q.headersList.delete("host", !0);
        if (Q.body != null) Bg(Q.body.source != null), Q.body = lA0(Q.body.source)[0];
        let G = A.timingInfo;
        if (G.redirectEndTime = G.postRedirectStartTime = H41(A.crossOriginIsolatedCapability), G.redirectStartTime === 0) G.redirectStartTime = G.startTime;
        return Q.urlList.push(D), ekQ(Q, Z), OjA(A, !0)
    }
    async function PjA(A, B = !1, Q = !1) {
        let Z = A.request,
            D = null,
            G = null,
            F = null,
            I = null,
            Y = !1;
        if (Z.window === "no-window" && Z.redirect === "error") D = A, G = Z;
        else G = pkQ(Z), D = {
            ...A
        }, D.request = G;
        let W = Z.credentials === "include" || Z.credentials === "same-origin" && Z.responseTainting === "basic",
            J = G.body ? G.body.length : null,
            X = null;
        if (G.body == null && ["POST", "PUT"].includes(G.method)) X = "0";
        if (J != null) X = lU1(`${J}`);
        if (X != null) G.headersList.append("content-length", X, !0);
        if (J != null && G.keepalive);
        if (G.referrer instanceof URL) G.headersList.append("referer", lU1(G.referrer.href), !0);
        if (okQ(G), B_Q(G), !G.headersList.contains("user-agent", !0)) G.headersList.append("user-agent", x_Q);
        if (G.cache === "default" && (G.headersList.contains("if-modified-since", !0) || G.headersList.contains("if-none-match", !0) || G.headersList.contains("if-unmodified-since", !0) || G.headersList.contains("if-match", !0) || G.headersList.contains("if-range", !0))) G.cache = "no-store";
        if (G.cache === "no-cache" && !G.preventNoCacheCacheControlHeaderModification && !G.headersList.contains("cache-control", !0)) G.headersList.append("cache-control", "max-age=0", !0);
        if (G.cache === "no-store" || G.cache === "reload") {
            if (!G.headersList.contains("pragma", !0)) G.headersList.append("pragma", "no-cache", !0);
            if (!G.headersList.contains("cache-control", !0)) G.headersList.append("cache-control", "no-cache", !0)
        }
        if (G.headersList.contains("range", !0)) G.headersList.append("accept-encoding", "identity", !0);
        if (!G.headersList.contains("accept-encoding", !0))
            if (X_Q(tN(G))) G.headersList.append("accept-encoding", "br, gzip, deflate", !0);
            else G.headersList.append("accept-encoding", "gzip, deflate", !0);
        if (G.headersList.delete("host", !0), I == null) G.cache = "no-store";
        if (G.cache !== "no-store" && G.cache !== "reload");
        if (F == null) {
            if (G.cache === "only-if-cached") return d5("only if cached");
            let V = await g_Q(D, W, Q);
            if (!U_Q.has(G.method) && V.status >= 200 && V.status <= 399);
            if (Y && V.status === 304);
            if (F == null) F = V
        }
        if (F.urlList = [...G.urlList], G.headersList.contains("range", !0)) F.rangeRequested = !0;
        if (F.requestIncludesCredentials = W, F.status === 407) {
            if (Z.window === "no-window") return d5();
            if (Ag(A)) return dU1(A);
            return d5("proxy authentication required")
        }
        if (F.status === 421 && !Q && (Z.body == null || Z.body.source != null)) {
            if (Ag(A)) return dU1(A);
            A.controller.connection.destroy(), F = await PjA(A, B, !0)
        }
        return F
    }
    async function g_Q(A, B = !1, Q = !1) {
        Bg(!A.controller.connection || A.controller.connection.destroyed), A.controller.connection = {
            abort: null,
            destroyed: !1,
            destroy(C, H = !0) {
                if (!this.destroyed) {
                    if (this.destroyed = !0, H) this.abort?.(C ?? new DOMException("The operation was aborted.", "AbortError"))
                }
            }
        };
        let Z = A.request,
            D = null,
            G = A.timingInfo;
        if (!0) Z.cache = "no-store";
        let I = Q ? "yes" : "no";
        if (Z.mode === "websocket");
        let Y = null;
        if (Z.body == null && A.processRequestEndOfBody) queueMicrotask(() => A.processRequestEndOfBody());
        else if (Z.body != null) {
            let C = async function*($) {
                if (Ag(A)) return;
                yield $, A.processRequestBodyChunkLength?.($.byteLength)
            }, H = () => {
                if (Ag(A)) return;
                if (A.processRequestEndOfBody) A.processRequestEndOfBody()
            }, z = ($) => {
                if (Ag(A)) return;
                if ($.name === "AbortError") A.controller.abort();
                else A.controller.terminate($)
            };
            Y = async function*() {
                try {
                    for await (let $ of Z.body.stream) yield* C($);
                    H()
                } catch ($) {
                    z($)
                }
            }()
        }
        try {
            let {
                body: C,
                status: H,
                statusText: z,
                headersList: $,
                socket: L
            } = await K({
                body: Y
            });
            if (L) D = cU1({
                status: H,
                statusText: z,
                headersList: $,
                socket: L
            });
            else {
                let N = C[Symbol.asyncIterator]();
                A.controller.next = () => N.next(), D = cU1({
                    status: H,
                    statusText: z,
                    headersList: $
                })
            }
        } catch (C) {
            if (C.name === "AbortError") return A.controller.connection.destroy(), dU1(A, C);
            return d5(C)
        }
        let W = async () => {
            await A.controller.resume()
        }, J = (C) => {
            if (!Ag(A)) A.controller.abort(C)
        }, X = new ReadableStream({
            async start(C) {
                A.controller.controller = C
            },
            async pull(C) {
                await W(C)
            },
            async cancel(C) {
                await J(C)
            },
            type: "bytes"
        });
        D.body = {
            stream: X,
            source: null,
            length: null
        }, A.controller.onAborted = V, A.controller.on("terminated", V), A.controller.resume = async () => {
            while (!0) {
                let C, H;
                try {
                    let {
                        done: $,
                        value: L
                    } = await A.controller.next();
                    if (zjA(A)) break;
                    C = $ ? void 0 : L
                } catch ($) {
                    if (A.controller.ended && !G.encodedBodySize) C = void 0;
                    else C = $, H = !0
                }
                if (C === void 0) {
                    W_Q(A.controller.controller), f_Q(A, D);
                    return
                }
                if (G.decodedBodySize += C?.byteLength ?? 0, H) {
                    A.controller.terminate(C);
                    return
                }
                let z = new Uint8Array(C);
                if (z.byteLength) A.controller.controller.enqueue(z);
                if (O_Q(X)) {
                    A.controller.terminate();
                    return
                }
                if (A.controller.controller.desiredSize <= 0) return
            }
        };

        function V(C) {
            if (zjA(A)) {
                if (D.aborted = !0, pU1(X)) A.controller.controller.error(A.controller.serializedAbortReason)
            } else if (pU1(X)) A.controller.controller.error(new TypeError("terminated", {
                cause: I_Q(C) ? C : void 0
            }));
            A.controller.connection.destroy()
        }
        return D;

        function K({
            body: C
        }) {
            let H = tN(Z),
                z = A.controller.dispatcher;
            return new Promise(($, L) => z.dispatch({
                path: H.pathname + H.search,
                origin: H.origin,
                method: Z.method,
                body: z.isMockActive ? Z.body && (Z.body.source || Z.body.stream) : C,
                headers: Z.headersList.entries,
                maxRedirections: 0,
                upgrade: Z.mode === "websocket" ? "websocket" : void 0
            }, {
                body: null,
                abort: null,
                onConnect(N) {
                    let {
                        connection: R
                    } = A.controller;
                    if (G.finalConnectionTimingInfo = V_Q(void 0, G.postRedirectStartTime, A.crossOriginIsolatedCapability), R.destroyed) N(new DOMException("The operation was aborted.", "AbortError"));
                    else A.controller.on("terminated", N), this.abort = R.abort = N;
                    G.finalNetworkRequestStartTime = H41(A.crossOriginIsolatedCapability)
                },
                onResponseStarted() {
                    G.finalNetworkResponseStartTime = H41(A.crossOriginIsolatedCapability)
                },
                onHeaders(N, R, O, P) {
                    if (N < 200) return;
                    let j = [],
                        b = "",
                        y = new HjA;
                    for (let k = 0; k < R.length; k += 2) y.append(UjA(R[k]), R[k + 1].toString("latin1"), !0);
                    let c = y.get("content-encoding", !0);
                    if (c) j = c.toLowerCase().split(",").map((k) => k.trim());
                    b = y.get("location", !0), this.body = new N_Q({
                        read: O
                    });
                    let h = [],
                        a = b && Z.redirect === "follow" && qjA.has(N);
                    if (j.length !== 0 && Z.method !== "HEAD" && Z.method !== "CONNECT" && !NjA.includes(N) && !a)
                        for (let k = j.length - 1; k >= 0; --k) {
                            let e = j[k];
                            if (e === "x-gzip" || e === "gzip") h.push(Gk.createGunzip({
                                flush: Gk.constants.Z_SYNC_FLUSH,
                                finishFlush: Gk.constants.Z_SYNC_FLUSH
                            }));
                            else if (e === "deflate") h.push(H_Q({
                                flush: Gk.constants.Z_SYNC_FLUSH,
                                finishFlush: Gk.constants.Z_SYNC_FLUSH
                            }));
                            else if (e === "br") h.push(Gk.createBrotliDecompress({
                                flush: Gk.constants.BROTLI_OPERATION_FLUSH,
                                finishFlush: Gk.constants.BROTLI_OPERATION_FLUSH
                            }));
                            else {
                                h.length = 0;
                                break
                            }
                        }
                    let n = this.onError.bind(this);
                    return $({
                        status: N,
                        statusText: P,
                        headersList: y,
                        body: h.length ? L_Q(this.body, ...h, (k) => {
                            if (k) this.onError(k)
                        }).on("error", n) : this.body.on("error", n)
                    }), !0
                },
                onData(N) {
                    if (A.controller.dump) return;
                    let R = N;
                    return G.encodedBodySize += R.byteLength, this.body.push(R)
                },
                onComplete() {
                    if (this.abort) A.controller.off("terminated", this.abort);
                    if (A.controller.onAborted) A.controller.off("terminated", A.controller.onAborted);
                    A.controller.ended = !0, this.body.push(null)
                },
                onError(N) {
                    if (this.abort) A.controller.off("terminated", this.abort);
                    this.body?.destroy(N), A.controller.terminate(N), L(N)
                },
                onUpgrade(N, R, O) {
                    if (N !== 101) return;
                    let P = new HjA;
                    for (let j = 0; j < R.length; j += 2) P.append(UjA(R[j]), R[j + 1].toString("latin1"), !0);
                    return $({
                        status: N,
                        statusText: k_Q[N],
                        headersList: P,
                        socket: O
                    }), !0
                }
            }))
        }
    }
    SjA.exports = {
        fetch: b_Q,
        Fetch: pA0,
        fetching: RjA,
        finalizeAndReportTiming: LjA
    }
});