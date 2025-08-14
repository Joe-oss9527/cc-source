var C41 = E((u45, nSA) => {
    var {
        Headers: cSA,
        HeadersList: hSA,
        fill: AkQ,
        getHeadersGuard: BkQ,
        setHeadersGuard: lSA,
        setHeadersList: pSA
    } = eh(), {
        extractBody: gSA,
        cloneBody: QkQ,
        mixinBody: ZkQ,
        hasFinalizationRegistry: DkQ,
        streamRegistry: GkQ,
        bodyUnusable: FkQ
    } = Ln(), kA0 = e4(), uSA = W1("node:util"), {
        kEnumerableProperty: QC
    } = kA0, {
        isValidReasonPhrase: IkQ,
        isCancelled: YkQ,
        isAborted: WkQ,
        isBlobLike: JkQ,
        serializeJavascriptValueToJSONString: XkQ,
        isErrorLike: VkQ,
        isomorphicEncode: KkQ,
        environmentSettingsObject: CkQ
    } = tK(), {
        redirectStatusSet: HkQ,
        nullBodyStatus: zkQ
    } = xQ1(), {
        kState: zD,
        kHeaders: QT
    } = ay(), {
        webidl: U4
    } = LY(), {
        FormData: EkQ
    } = gQ1(), {
        URLSerializer: mSA
    } = qV(), {
        kConstruct: _U1
    } = XZ(), _A0 = W1("node:assert"), {
        types: UkQ
    } = W1("node:util"), wkQ = new TextEncoder("utf-8");
    class iW {
        static error() {
            return K41(xU1(), "immutable")
        }
        static json(A, B = {}) {
            if (U4.argumentLengthCheck(arguments, 1, "Response.json"), B !== null) B = U4.converters.ResponseInit(B);
            let Q = wkQ.encode(XkQ(A)),
                Z = gSA(Q),
                D = K41(mn({}), "response");
            return dSA(D, B, {
                body: Z[0],
                type: "application/json"
            }), D
        }
        static redirect(A, B = 302) {
            U4.argumentLengthCheck(arguments, 1, "Response.redirect"), A = U4.converters.USVString(A), B = U4.converters["unsigned short"](B);
            let Q;
            try {
                Q = new URL(A, CkQ.settingsObject.baseUrl)
            } catch (G) {
                throw new TypeError(`Failed to parse URL from ${A}`, {
                    cause: G
                })
            }
            if (!HkQ.has(B)) throw new RangeError(`Invalid status code ${B}`);
            let Z = K41(mn({}), "immutable");
            Z[zD].status = B;
            let D = KkQ(mSA(Q));
            return Z[zD].headersList.append("location", D, !0), Z
        }
        constructor(A = null, B = {}) {
            if (U4.util.markAsUncloneable(this), A === _U1) return;
            if (A !== null) A = U4.converters.BodyInit(A);
            B = U4.converters.ResponseInit(B), this[zD] = mn({}), this[QT] = new cSA(_U1), lSA(this[QT], "response"), pSA(this[QT], this[zD].headersList);
            let Q = null;
            if (A != null) {
                let [Z, D] = gSA(A);
                Q = {
                    body: Z,
                    type: D
                }
            }
            dSA(this, B, Q)
        }
        get type() {
            return U4.brandCheck(this, iW), this[zD].type
        }
        get url() {
            U4.brandCheck(this, iW);
            let A = this[zD].urlList,
                B = A[A.length - 1] ?? null;
            if (B === null) return "";
            return mSA(B, !0)
        }
        get redirected() {
            return U4.brandCheck(this, iW), this[zD].urlList.length > 1
        }
        get status() {
            return U4.brandCheck(this, iW), this[zD].status
        }
        get ok() {
            return U4.brandCheck(this, iW), this[zD].status >= 200 && this[zD].status <= 299
        }
        get statusText() {
            return U4.brandCheck(this, iW), this[zD].statusText
        }
        get headers() {
            return U4.brandCheck(this, iW), this[QT]
        }
        get body() {
            return U4.brandCheck(this, iW), this[zD].body ? this[zD].body.stream : null
        }
        get bodyUsed() {
            return U4.brandCheck(this, iW), !!this[zD].body && kA0.isDisturbed(this[zD].body.stream)
        }
        clone() {
            if (U4.brandCheck(this, iW), FkQ(this)) throw U4.errors.exception({
                header: "Response.clone",
                message: "Body has already been consumed."
            });
            let A = xA0(this[zD]);
            return K41(A, BkQ(this[QT]))
        } [uSA.inspect.custom](A, B) {
            if (B.depth === null) B.depth = 2;
            B.colors ??= !0;
            let Q = {
                status: this.status,
                statusText: this.statusText,
                headers: this.headers,
                body: this.body,
                bodyUsed: this.bodyUsed,
                ok: this.ok,
                redirected: this.redirected,
                type: this.type,
                url: this.url
            };
            return `Response ${uSA.formatWithOptions(B,Q)}`
        }
    }
    ZkQ(iW);
    Object.defineProperties(iW.prototype, {
        type: QC,
        url: QC,
        status: QC,
        ok: QC,
        redirected: QC,
        statusText: QC,
        headers: QC,
        clone: QC,
        body: QC,
        bodyUsed: QC,
        [Symbol.toStringTag]: {
            value: "Response",
            configurable: !0
        }
    });
    Object.defineProperties(iW, {
        json: QC,
        redirect: QC,
        error: QC
    });

    function xA0(A) {
        if (A.internalResponse) return iSA(xA0(A.internalResponse), A.type);
        let B = mn({
            ...A,
            body: null
        });
        if (A.body != null) B.body = QkQ(B, A.body);
        return B
    }

    function mn(A) {
        return {
            aborted: !1,
            rangeRequested: !1,
            timingAllowPassed: !1,
            requestIncludesCredentials: !1,
            type: "default",
            status: 200,
            timingInfo: null,
            cacheState: "",
            statusText: "",
            ...A,
            headersList: A?.headersList ? new hSA(A?.headersList) : new hSA,
            urlList: A?.urlList ? [...A.urlList] : []
        }
    }

    function xU1(A) {
        let B = VkQ(A);
        return mn({
            type: "error",
            status: 0,
            error: B ? A : new Error(A ? String(A) : A),
            aborted: A && A.name === "AbortError"
        })
    }

    function $kQ(A) {
        return A.type === "error" && A.status === 0
    }

    function kU1(A, B) {
        return B = {
            internalResponse: A,
            ...B
        }, new Proxy(A, {
            get(Q, Z) {
                return Z in B ? B[Z] : Q[Z]
            },
            set(Q, Z, D) {
                return _A0(!(Z in B)), Q[Z] = D, !0
            }
        })
    }

    function iSA(A, B) {
        if (B === "basic") return kU1(A, {
            type: "basic",
            headersList: A.headersList
        });
        else if (B === "cors") return kU1(A, {
            type: "cors",
            headersList: A.headersList
        });
        else if (B === "opaque") return kU1(A, {
            type: "opaque",
            urlList: Object.freeze([]),
            status: 0,
            statusText: "",
            body: null
        });
        else if (B === "opaqueredirect") return kU1(A, {
            type: "opaqueredirect",
            status: 0,
            statusText: "",
            headersList: [],
            body: null
        });
        else _A0(!1)
    }

    function qkQ(A, B = null) {
        return _A0(YkQ(A)), WkQ(A) ? xU1(Object.assign(new DOMException("The operation was aborted.", "AbortError"), {
            cause: B
        })) : xU1(Object.assign(new DOMException("Request was cancelled."), {
            cause: B
        }))
    }

    function dSA(A, B, Q) {
        if (B.status !== null && (B.status < 200 || B.status > 599)) throw new RangeError('init["status"] must be in the range of 200 to 599, inclusive.');
        if ("statusText" in B && B.statusText != null) {
            if (!IkQ(String(B.statusText))) throw new TypeError("Invalid statusText")
        }
        if ("status" in B && B.status != null) A[zD].status = B.status;
        if ("statusText" in B && B.statusText != null) A[zD].statusText = B.statusText;
        if ("headers" in B && B.headers != null) AkQ(A[QT], B.headers);
        if (Q) {
            if (zkQ.includes(A.status)) throw U4.errors.exception({
                header: "Response constructor",
                message: `Invalid response status code ${A.status}`
            });
            if (A[zD].body = Q.body, Q.type != null && !A[zD].headersList.contains("content-type", !0)) A[zD].headersList.append("content-type", Q.type, !0)
        }
    }

    function K41(A, B) {
        let Q = new iW(_U1);
        if (Q[zD] = A, Q[QT] = new cSA(_U1), pSA(Q[QT], A.headersList), lSA(Q[QT], B), DkQ && A.body?.stream) GkQ.register(Q, new WeakRef(A.body.stream));
        return Q
    }
    U4.converters.ReadableStream = U4.interfaceConverter(ReadableStream);
    U4.converters.FormData = U4.interfaceConverter(EkQ);
    U4.converters.URLSearchParams = U4.interfaceConverter(URLSearchParams);
    U4.converters.XMLHttpRequestBodyInit = function(A, B, Q) {
        if (typeof A === "string") return U4.converters.USVString(A, B, Q);
        if (JkQ(A)) return U4.converters.Blob(A, B, Q, {
            strict: !1
        });
        if (ArrayBuffer.isView(A) || UkQ.isArrayBuffer(A)) return U4.converters.BufferSource(A, B, Q);
        if (kA0.isFormDataLike(A)) return U4.converters.FormData(A, B, Q, {
            strict: !1
        });
        if (A instanceof URLSearchParams) return U4.converters.URLSearchParams(A, B, Q);
        return U4.converters.DOMString(A, B, Q)
    };
    U4.converters.BodyInit = function(A, B, Q) {
        if (A instanceof ReadableStream) return U4.converters.ReadableStream(A, B, Q);
        if (A?.[Symbol.asyncIterator]) return A;
        return U4.converters.XMLHttpRequestBodyInit(A, B, Q)
    };
    U4.converters.ResponseInit = U4.dictionaryConverter([{
        key: "status",
        converter: U4.converters["unsigned short"],
        defaultValue: () => 200
    }, {
        key: "statusText",
        converter: U4.converters.ByteString,
        defaultValue: () => ""
    }, {
        key: "headers",
        converter: U4.converters.HeadersInit
    }]);
    nSA.exports = {
        isNetworkError: $kQ,
        makeNetworkError: xU1,
        makeResponse: mn,
        makeAppropriateNetworkError: qkQ,
        filterResponse: iSA,
        Response: iW,
        cloneResponse: xA0,
        fromInnerResponse: K41
    }
});