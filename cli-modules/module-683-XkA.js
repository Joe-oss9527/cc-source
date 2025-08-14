var XkA = E((V65, JkA) => {
    var {
        webidl: yQ
    } = LY(), {
        URLSerializer: xvQ
    } = qV(), {
        environmentSettingsObject: ZkA
    } = tK(), {
        staticPropertyDescriptors: Xk,
        states: P41,
        sentCloseFrameState: vvQ,
        sendHints: Iw1
    } = Dg(), {
        kWebSocketURL: DkA,
        kReadyState: D20,
        kController: bvQ,
        kBinaryType: Yw1,
        kResponse: GkA,
        kSentClose: fvQ,
        kByteParser: hvQ
    } = q41(), {
        isConnecting: gvQ,
        isEstablished: uvQ,
        isClosing: mvQ,
        isValidSubprotocol: dvQ,
        fireEvent: FkA
    } = M41(), {
        establishWebSocketConnection: cvQ,
        closeWebSocketConnection: IkA
    } = Q20(), {
        ByteParser: lvQ
    } = ryA(), {
        kEnumerableProperty: Oz,
        isBlobLike: YkA
    } = e4(), {
        getGlobalDispatcher: pvQ
    } = PU1(), {
        types: WkA
    } = W1("node:util"), {
        ErrorEvent: ivQ,
        CloseEvent: nvQ
    } = sn(), {
        SendQueue: avQ
    } = QkA();
    class x5 extends EventTarget {
        #A = {
            open: null,
            error: null,
            close: null,
            message: null
        };
        #B = 0;
        #Q = "";
        #Z = "";
        #D;
        constructor(A, B = []) {
            super();
            yQ.util.markAsUncloneable(this);
            let Q = "WebSocket constructor";
            yQ.argumentLengthCheck(arguments, 1, Q);
            let Z = yQ.converters["DOMString or sequence<DOMString> or WebSocketInit"](B, Q, "options");
            A = yQ.converters.USVString(A, Q, "url"), B = Z.protocols;
            let D = ZkA.settingsObject.baseUrl,
                G;
            try {
                G = new URL(A, D)
            } catch (I) {
                throw new DOMException(I, "SyntaxError")
            }
            if (G.protocol === "http:") G.protocol = "ws:";
            else if (G.protocol === "https:") G.protocol = "wss:";
            if (G.protocol !== "ws:" && G.protocol !== "wss:") throw new DOMException(`Expected a ws: or wss: protocol, got ${G.protocol}`, "SyntaxError");
            if (G.hash || G.href.endsWith("#")) throw new DOMException("Got fragment", "SyntaxError");
            if (typeof B === "string") B = [B];
            if (B.length !== new Set(B.map((I) => I.toLowerCase())).size) throw new DOMException("Invalid Sec-WebSocket-Protocol value", "SyntaxError");
            if (B.length > 0 && !B.every((I) => dvQ(I))) throw new DOMException("Invalid Sec-WebSocket-Protocol value", "SyntaxError");
            this[DkA] = new URL(G.href);
            let F = ZkA.settingsObject;
            this[bvQ] = cvQ(G, B, F, this, (I, Y) => this.#Y(I, Y), Z), this[D20] = x5.CONNECTING, this[fvQ] = vvQ.NOT_SENT, this[Yw1] = "blob"
        }
        close(A = void 0, B = void 0) {
            yQ.brandCheck(this, x5);
            let Q = "WebSocket.close";
            if (A !== void 0) A = yQ.converters["unsigned short"](A, Q, "code", {
                clamp: !0
            });
            if (B !== void 0) B = yQ.converters.USVString(B, Q, "reason");
            if (A !== void 0) {
                if (A !== 1000 && (A < 3000 || A > 4999)) throw new DOMException("invalid code", "InvalidAccessError")
            }
            let Z = 0;
            if (B !== void 0) {
                if (Z = Buffer.byteLength(B), Z > 123) throw new DOMException(`Reason must be less than 123 bytes; received ${Z}`, "SyntaxError")
            }
            IkA(this, A, B, Z)
        }
        send(A) {
            yQ.brandCheck(this, x5);
            let B = "WebSocket.send";
            if (yQ.argumentLengthCheck(arguments, 1, B), A = yQ.converters.WebSocketSendData(A, B, "data"), gvQ(this)) throw new DOMException("Sent before connected.", "InvalidStateError");
            if (!uvQ(this) || mvQ(this)) return;
            if (typeof A === "string") {
                let Q = Buffer.byteLength(A);
                this.#B += Q, this.#D.add(A, () => {
                    this.#B -= Q
                }, Iw1.string)
            } else if (WkA.isArrayBuffer(A)) this.#B += A.byteLength, this.#D.add(A, () => {
                this.#B -= A.byteLength
            }, Iw1.arrayBuffer);
            else if (ArrayBuffer.isView(A)) this.#B += A.byteLength, this.#D.add(A, () => {
                this.#B -= A.byteLength
            }, Iw1.typedArray);
            else if (YkA(A)) this.#B += A.size, this.#D.add(A, () => {
                this.#B -= A.size
            }, Iw1.blob)
        }
        get readyState() {
            return yQ.brandCheck(this, x5), this[D20]
        }
        get bufferedAmount() {
            return yQ.brandCheck(this, x5), this.#B
        }
        get url() {
            return yQ.brandCheck(this, x5), xvQ(this[DkA])
        }
        get extensions() {
            return yQ.brandCheck(this, x5), this.#Z
        }
        get protocol() {
            return yQ.brandCheck(this, x5), this.#Q
        }
        get onopen() {
            return yQ.brandCheck(this, x5), this.#A.open
        }
        set onopen(A) {
            if (yQ.brandCheck(this, x5), this.#A.open) this.removeEventListener("open", this.#A.open);
            if (typeof A === "function") this.#A.open = A, this.addEventListener("open", A);
            else this.#A.open = null
        }
        get onerror() {
            return yQ.brandCheck(this, x5), this.#A.error
        }
        set onerror(A) {
            if (yQ.brandCheck(this, x5), this.#A.error) this.removeEventListener("error", this.#A.error);
            if (typeof A === "function") this.#A.error = A, this.addEventListener("error", A);
            else this.#A.error = null
        }
        get onclose() {
            return yQ.brandCheck(this, x5), this.#A.close
        }
        set onclose(A) {
            if (yQ.brandCheck(this, x5), this.#A.close) this.removeEventListener("close", this.#A.close);
            if (typeof A === "function") this.#A.close = A, this.addEventListener("close", A);
            else this.#A.close = null
        }
        get onmessage() {
            return yQ.brandCheck(this, x5), this.#A.message
        }
        set onmessage(A) {
            if (yQ.brandCheck(this, x5), this.#A.message) this.removeEventListener("message", this.#A.message);
            if (typeof A === "function") this.#A.message = A, this.addEventListener("message", A);
            else this.#A.message = null
        }
        get binaryType() {
            return yQ.brandCheck(this, x5), this[Yw1]
        }
        set binaryType(A) {
            if (yQ.brandCheck(this, x5), A !== "blob" && A !== "arraybuffer") this[Yw1] = "blob";
            else this[Yw1] = A
        }
        #Y(A, B) {
            this[GkA] = A;
            let Q = new lvQ(this, B);
            Q.on("drain", svQ), Q.on("error", rvQ.bind(this)), A.socket.ws = this, this[hvQ] = Q, this.#D = new avQ(A.socket), this[D20] = P41.OPEN;
            let Z = A.headersList.get("sec-websocket-extensions");
            if (Z !== null) this.#Z = Z;
            let D = A.headersList.get("sec-websocket-protocol");
            if (D !== null) this.#Q = D;
            FkA("open", this)
        }
    }
    x5.CONNECTING = x5.prototype.CONNECTING = P41.CONNECTING;
    x5.OPEN = x5.prototype.OPEN = P41.OPEN;
    x5.CLOSING = x5.prototype.CLOSING = P41.CLOSING;
    x5.CLOSED = x5.prototype.CLOSED = P41.CLOSED;
    Object.defineProperties(x5.prototype, {
        CONNECTING: Xk,
        OPEN: Xk,
        CLOSING: Xk,
        CLOSED: Xk,
        url: Oz,
        readyState: Oz,
        bufferedAmount: Oz,
        onopen: Oz,
        onerror: Oz,
        onclose: Oz,
        close: Oz,
        onmessage: Oz,
        binaryType: Oz,
        send: Oz,
        extensions: Oz,
        protocol: Oz,
        [Symbol.toStringTag]: {
            value: "WebSocket",
            writable: !1,
            enumerable: !1,
            configurable: !0
        }
    });
    Object.defineProperties(x5, {
        CONNECTING: Xk,
        OPEN: Xk,
        CLOSING: Xk,
        CLOSED: Xk
    });
    yQ.converters["sequence<DOMString>"] = yQ.sequenceConverter(yQ.converters.DOMString);
    yQ.converters["DOMString or sequence<DOMString>"] = function(A, B, Q) {
        if (yQ.util.Type(A) === "Object" && Symbol.iterator in A) return yQ.converters["sequence<DOMString>"](A);
        return yQ.converters.DOMString(A, B, Q)
    };
    yQ.converters.WebSocketInit = yQ.dictionaryConverter([{
        key: "protocols",
        converter: yQ.converters["DOMString or sequence<DOMString>"],
        defaultValue: () => new Array(0)
    }, {
        key: "dispatcher",
        converter: yQ.converters.any,
        defaultValue: () => pvQ()
    }, {
        key: "headers",
        converter: yQ.nullableConverter(yQ.converters.HeadersInit)
    }]);
    yQ.converters["DOMString or sequence<DOMString> or WebSocketInit"] = function(A) {
        if (yQ.util.Type(A) === "Object" && !(Symbol.iterator in A)) return yQ.converters.WebSocketInit(A);
        return {
            protocols: yQ.converters["DOMString or sequence<DOMString>"](A)
        }
    };
    yQ.converters.WebSocketSendData = function(A) {
        if (yQ.util.Type(A) === "Object") {
            if (YkA(A)) return yQ.converters.Blob(A, {
                strict: !1
            });
            if (ArrayBuffer.isView(A) || WkA.isArrayBuffer(A)) return yQ.converters.BufferSource(A)
        }
        return yQ.converters.USVString(A)
    };

    function svQ() {
        this.ws[GkA].socket.resume()
    }

    function rvQ(A) {
        let B, Q;
        if (A instanceof nvQ) B = A.reason, Q = A.code;
        else B = A.message;
        FkA("error", this, () => new ivQ("error", {
            error: A,
            message: B
        })), IkA(this, Q)
    }
    JkA.exports = {
        WebSocket: x5
    }
});