var RkA = E((H65, MkA) => {
    var {
        pipeline: BbQ
    } = W1("node:stream"), {
        fetching: QbQ
    } = z41(), {
        makeRequest: ZbQ
    } = dn(), {
        webidl: GT
    } = LY(), {
        EventSourceStream: DbQ
    } = EkA(), {
        parseMIMEType: GbQ
    } = qV(), {
        createFastMessageEvent: FbQ
    } = sn(), {
        isNetworkError: UkA
    } = C41(), {
        delay: IbQ
    } = G20(), {
        kEnumerableProperty: Gg
    } = e4(), {
        environmentSettingsObject: wkA
    } = tK(), $kA = !1, qkA = 3000, S41 = 0, NkA = 1, j41 = 2, YbQ = "anonymous", WbQ = "use-credentials";
    class Aa extends EventTarget {
        #A = {
            open: null,
            error: null,
            message: null
        };
        #B = null;
        #Q = !1;
        #Z = S41;
        #D = null;
        #Y = null;
        #G;
        #J;
        constructor(A, B = {}) {
            super();
            GT.util.markAsUncloneable(this);
            let Q = "EventSource constructor";
            if (GT.argumentLengthCheck(arguments, 1, Q), !$kA) $kA = !0, process.emitWarning("EventSource is experimental, expect them to change at any time.", {
                code: "UNDICI-ES"
            });
            A = GT.converters.USVString(A, Q, "url"), B = GT.converters.EventSourceInitDict(B, Q, "eventSourceInitDict"), this.#G = B.dispatcher, this.#J = {
                lastEventId: "",
                reconnectionTime: qkA
            };
            let Z = wkA,
                D;
            try {
                D = new URL(A, Z.settingsObject.baseUrl), this.#J.origin = D.origin
            } catch (I) {
                throw new DOMException(I, "SyntaxError")
            }
            this.#B = D.href;
            let G = YbQ;
            if (B.withCredentials) G = WbQ, this.#Q = !0;
            let F = {
                redirect: "follow",
                keepalive: !0,
                mode: "cors",
                credentials: G === "anonymous" ? "same-origin" : "omit",
                referrer: "no-referrer"
            };
            F.client = wkA.settingsObject, F.headersList = [
                ["accept", {
                    name: "accept",
                    value: "text/event-stream"
                }]
            ], F.cache = "no-store", F.initiator = "other", F.urlList = [new URL(this.#B)], this.#D = ZbQ(F), this.#W()
        }
        get readyState() {
            return this.#Z
        }
        get url() {
            return this.#B
        }
        get withCredentials() {
            return this.#Q
        }
        #W() {
            if (this.#Z === j41) return;
            this.#Z = S41;
            let A = {
                    request: this.#D,
                    dispatcher: this.#G
                },
                B = (Q) => {
                    if (UkA(Q)) this.dispatchEvent(new Event("error")), this.close();
                    this.#X()
                };
            A.processResponseEndOfBody = B, A.processResponse = (Q) => {
                if (UkA(Q))
                    if (Q.aborted) {
                        this.close(), this.dispatchEvent(new Event("error"));
                        return
                    } else {
                        this.#X();
                        return
                    } let Z = Q.headersList.get("content-type", !0),
                    D = Z !== null ? GbQ(Z) : "failure",
                    G = D !== "failure" && D.essence === "text/event-stream";
                if (Q.status !== 200 || G === !1) {
                    this.close(), this.dispatchEvent(new Event("error"));
                    return
                }
                this.#Z = NkA, this.dispatchEvent(new Event("open")), this.#J.origin = Q.urlList[Q.urlList.length - 1].origin;
                let F = new DbQ({
                    eventSourceSettings: this.#J,
                    push: (I) => {
                        this.dispatchEvent(FbQ(I.type, I.options))
                    }
                });
                BbQ(Q.body.stream, F, (I) => {
                    if (I?.aborted === !1) this.close(), this.dispatchEvent(new Event("error"))
                })
            }, this.#Y = QbQ(A)
        }
        async #X() {
            if (this.#Z === j41) return;
            if (this.#Z = S41, this.dispatchEvent(new Event("error")), await IbQ(this.#J.reconnectionTime), this.#Z !== S41) return;
            if (this.#J.lastEventId.length) this.#D.headersList.set("last-event-id", this.#J.lastEventId, !0);
            this.#W()
        }
        close() {
            if (GT.brandCheck(this, Aa), this.#Z === j41) return;
            this.#Z = j41, this.#Y.abort(), this.#D = null
        }
        get onopen() {
            return this.#A.open
        }
        set onopen(A) {
            if (this.#A.open) this.removeEventListener("open", this.#A.open);
            if (typeof A === "function") this.#A.open = A, this.addEventListener("open", A);
            else this.#A.open = null
        }
        get onmessage() {
            return this.#A.message
        }
        set onmessage(A) {
            if (this.#A.message) this.removeEventListener("message", this.#A.message);
            if (typeof A === "function") this.#A.message = A, this.addEventListener("message", A);
            else this.#A.message = null
        }
        get onerror() {
            return this.#A.error
        }
        set onerror(A) {
            if (this.#A.error) this.removeEventListener("error", this.#A.error);
            if (typeof A === "function") this.#A.error = A, this.addEventListener("error", A);
            else this.#A.error = null
        }
    }
    var LkA = {
        CONNECTING: {
            __proto__: null,
            configurable: !1,
            enumerable: !0,
            value: S41,
            writable: !1
        },
        OPEN: {
            __proto__: null,
            configurable: !1,
            enumerable: !0,
            value: NkA,
            writable: !1
        },
        CLOSED: {
            __proto__: null,
            configurable: !1,
            enumerable: !0,
            value: j41,
            writable: !1
        }
    };
    Object.defineProperties(Aa, LkA);
    Object.defineProperties(Aa.prototype, LkA);
    Object.defineProperties(Aa.prototype, {
        close: Gg,
        onerror: Gg,
        onmessage: Gg,
        onopen: Gg,
        readyState: Gg,
        url: Gg,
        withCredentials: Gg
    });
    GT.converters.EventSourceInitDict = GT.dictionaryConverter([{
        key: "withCredentials",
        converter: GT.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "dispatcher",
        converter: GT.converters.any
    }]);
    MkA.exports = {
        EventSource: Aa,
        defaultReconnectionTime: qkA
    }
});