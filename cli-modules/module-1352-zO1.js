var zO1 = E((gR5, TL2) => {
    var Ba4 = W1("events"),
        Qa4 = W1("https"),
        Za4 = W1("http"),
        UL2 = W1("net"),
        Da4 = W1("tls"),
        {
            randomBytes: Ga4,
            createHash: Fa4
        } = W1("crypto"),
        {
            Duplex: fR5,
            Readable: hR5
        } = W1("stream"),
        {
            URL: VF0
        } = W1("url"),
        c_ = l51(),
        Ia4 = IF0(),
        Ya4 = WF0(),
        {
            isBlob: Wa4
        } = bo(),
        {
            BINARY_TYPES: zL2,
            EMPTY_BUFFER: KO1,
            GUID: Ja4,
            kForOnEventAttribute: KF0,
            kListener: Xa4,
            kStatusCode: Va4,
            kWebSocket: wI,
            NOOP: wL2
        } = VP(),
        {
            EventTarget: {
                addEventListener: Ka4,
                removeEventListener: Ca4
            }
        } = CL2(),
        {
            format: Ha4,
            parse: za4
        } = XF0(),
        {
            toBuffer: Ea4
        } = d51(),
        $L2 = Symbol("kAborted"),
        CF0 = [8, 13],
        CP = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"],
        Ua4 = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    class sQ extends Ba4 {
        constructor(A, B, Q) {
            super();
            if (this._binaryType = zL2[0], this._closeCode = 1006, this._closeFrameReceived = !1, this._closeFrameSent = !1, this._closeMessage = KO1, this._closeTimer = null, this._errorEmitted = !1, this._extensions = {}, this._paused = !1, this._protocol = "", this._readyState = sQ.CONNECTING, this._receiver = null, this._sender = null, this._socket = null, A !== null) {
                if (this._bufferedAmount = 0, this._isServer = !1, this._redirects = 0, B === void 0) B = [];
                else if (!Array.isArray(B))
                    if (typeof B === "object" && B !== null) Q = B, B = [];
                    else B = [B];
                qL2(this, A, B, Q)
            } else this._autoPong = Q.autoPong, this._isServer = !0
        }
        get binaryType() {
            return this._binaryType
        }
        set binaryType(A) {
            if (!zL2.includes(A)) return;
            if (this._binaryType = A, this._receiver) this._receiver._binaryType = A
        }
        get bufferedAmount() {
            if (!this._socket) return this._bufferedAmount;
            return this._socket._writableState.length + this._sender._bufferedBytes
        }
        get extensions() {
            return Object.keys(this._extensions).join()
        }
        get isPaused() {
            return this._paused
        }
        get onclose() {
            return null
        }
        get onerror() {
            return null
        }
        get onopen() {
            return null
        }
        get onmessage() {
            return null
        }
        get protocol() {
            return this._protocol
        }
        get readyState() {
            return this._readyState
        }
        get url() {
            return this._url
        }
        setSocket(A, B, Q) {
            let Z = new Ia4({
                    allowSynchronousEvents: Q.allowSynchronousEvents,
                    binaryType: this.binaryType,
                    extensions: this._extensions,
                    isServer: this._isServer,
                    maxPayload: Q.maxPayload,
                    skipUTF8Validation: Q.skipUTF8Validation
                }),
                D = new Ya4(A, this._extensions, Q.generateMask);
            if (this._receiver = Z, this._sender = D, this._socket = A, Z[wI] = this, D[wI] = this, A[wI] = this, Z.on("conclude", qa4), Z.on("drain", Na4), Z.on("error", La4), Z.on("message", Ma4), Z.on("ping", Ra4), Z.on("pong", Oa4), D.onerror = Ta4, A.setTimeout) A.setTimeout(0);
            if (A.setNoDelay) A.setNoDelay();
            if (B.length > 0) A.unshift(B);
            A.on("close", ML2), A.on("data", HO1), A.on("end", RL2), A.on("error", OL2), this._readyState = sQ.OPEN, this.emit("open")
        }
        emitClose() {
            if (!this._socket) {
                this._readyState = sQ.CLOSED, this.emit("close", this._closeCode, this._closeMessage);
                return
            }
            if (this._extensions[c_.extensionName]) this._extensions[c_.extensionName].cleanup();
            this._receiver.removeAllListeners(), this._readyState = sQ.CLOSED, this.emit("close", this._closeCode, this._closeMessage)
        }
        close(A, B) {
            if (this.readyState === sQ.CLOSED) return;
            if (this.readyState === sQ.CONNECTING) {
                _C(this, this._req, "WebSocket was closed before the connection was established");
                return
            }
            if (this.readyState === sQ.CLOSING) {
                if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) this._socket.end();
                return
            }
            this._readyState = sQ.CLOSING, this._sender.close(A, B, !this._isServer, (Q) => {
                if (Q) return;
                if (this._closeFrameSent = !0, this._closeFrameReceived || this._receiver._writableState.errorEmitted) this._socket.end()
            }), LL2(this)
        }
        pause() {
            if (this.readyState === sQ.CONNECTING || this.readyState === sQ.CLOSED) return;
            this._paused = !0, this._socket.pause()
        }
        ping(A, B, Q) {
            if (this.readyState === sQ.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
            if (typeof A === "function") Q = A, A = B = void 0;
            else if (typeof B === "function") Q = B, B = void 0;
            if (typeof A === "number") A = A.toString();
            if (this.readyState !== sQ.OPEN) {
                HF0(this, A, Q);
                return
            }
            if (B === void 0) B = !this._isServer;
            this._sender.ping(A || KO1, B, Q)
        }
        pong(A, B, Q) {
            if (this.readyState === sQ.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
            if (typeof A === "function") Q = A, A = B = void 0;
            else if (typeof B === "function") Q = B, B = void 0;
            if (typeof A === "number") A = A.toString();
            if (this.readyState !== sQ.OPEN) {
                HF0(this, A, Q);
                return
            }
            if (B === void 0) B = !this._isServer;
            this._sender.pong(A || KO1, B, Q)
        }
        resume() {
            if (this.readyState === sQ.CONNECTING || this.readyState === sQ.CLOSED) return;
            if (this._paused = !1, !this._receiver._writableState.needDrain) this._socket.resume()
        }
        send(A, B, Q) {
            if (this.readyState === sQ.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
            if (typeof B === "function") Q = B, B = {};
            if (typeof A === "number") A = A.toString();
            if (this.readyState !== sQ.OPEN) {
                HF0(this, A, Q);
                return
            }
            let Z = {
                binary: typeof A !== "string",
                mask: !this._isServer,
                compress: !0,
                fin: !0,
                ...B
            };
            if (!this._extensions[c_.extensionName]) Z.compress = !1;
            this._sender.send(A || KO1, Z, Q)
        }
        terminate() {
            if (this.readyState === sQ.CLOSED) return;
            if (this.readyState === sQ.CONNECTING) {
                _C(this, this._req, "WebSocket was closed before the connection was established");
                return
            }
            if (this._socket) this._readyState = sQ.CLOSING, this._socket.destroy()
        }
    }
    Object.defineProperty(sQ, "CONNECTING", {
        enumerable: !0,
        value: CP.indexOf("CONNECTING")
    });
    Object.defineProperty(sQ.prototype, "CONNECTING", {
        enumerable: !0,
        value: CP.indexOf("CONNECTING")
    });
    Object.defineProperty(sQ, "OPEN", {
        enumerable: !0,
        value: CP.indexOf("OPEN")
    });
    Object.defineProperty(sQ.prototype, "OPEN", {
        enumerable: !0,
        value: CP.indexOf("OPEN")
    });
    Object.defineProperty(sQ, "CLOSING", {
        enumerable: !0,
        value: CP.indexOf("CLOSING")
    });
    Object.defineProperty(sQ.prototype, "CLOSING", {
        enumerable: !0,
        value: CP.indexOf("CLOSING")
    });
    Object.defineProperty(sQ, "CLOSED", {
        enumerable: !0,
        value: CP.indexOf("CLOSED")
    });
    Object.defineProperty(sQ.prototype, "CLOSED", {
        enumerable: !0,
        value: CP.indexOf("CLOSED")
    });
    ["binaryType", "bufferedAmount", "extensions", "isPaused", "protocol", "readyState", "url"].forEach((A) => {
        Object.defineProperty(sQ.prototype, A, {
            enumerable: !0
        })
    });
    ["open", "error", "close", "message"].forEach((A) => {
        Object.defineProperty(sQ.prototype, `on${A}`, {
            enumerable: !0,
            get() {
                for (let B of this.listeners(A))
                    if (B[KF0]) return B[Xa4];
                return null
            },
            set(B) {
                for (let Q of this.listeners(A))
                    if (Q[KF0]) {
                        this.removeListener(A, Q);
                        break
                    } if (typeof B !== "function") return;
                this.addEventListener(A, B, {
                    [KF0]: !0
                })
            }
        })
    });
    sQ.prototype.addEventListener = Ka4;
    sQ.prototype.removeEventListener = Ca4;
    TL2.exports = sQ;

    function qL2(A, B, Q, Z) {
        let D = {
            allowSynchronousEvents: !0,
            autoPong: !0,
            protocolVersion: CF0[1],
            maxPayload: 104857600,
            skipUTF8Validation: !1,
            perMessageDeflate: !0,
            followRedirects: !1,
            maxRedirects: 10,
            ...Z,
            socketPath: void 0,
            hostname: void 0,
            protocol: void 0,
            timeout: void 0,
            method: "GET",
            host: void 0,
            path: void 0,
            port: void 0
        };
        if (A._autoPong = D.autoPong, !CF0.includes(D.protocolVersion)) throw new RangeError(`Unsupported protocol version: ${D.protocolVersion} (supported versions: ${CF0.join(", ")})`);
        let G;
        if (B instanceof VF0) G = B;
        else try {
            G = new VF0(B)
        } catch (H) {
            throw new SyntaxError(`Invalid URL: ${B}`)
        }
        if (G.protocol === "http:") G.protocol = "ws:";
        else if (G.protocol === "https:") G.protocol = "wss:";
        A._url = G.href;
        let F = G.protocol === "wss:",
            I = G.protocol === "ws+unix:",
            Y;
        if (G.protocol !== "ws:" && !F && !I) Y = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
        else if (I && !G.pathname) Y = "The URL's pathname is empty";
        else if (G.hash) Y = "The URL contains a fragment identifier";
        if (Y) {
            let H = new SyntaxError(Y);
            if (A._redirects === 0) throw H;
            else {
                CO1(A, H);
                return
            }
        }
        let W = F ? 443 : 80,
            J = Ga4(16).toString("base64"),
            X = F ? Qa4.request : Za4.request,
            V = new Set,
            K;
        if (D.createConnection = D.createConnection || (F ? $a4 : wa4), D.defaultPort = D.defaultPort || W, D.port = G.port || W, D.host = G.hostname.startsWith("[") ? G.hostname.slice(1, -1) : G.hostname, D.headers = {
                ...D.headers,
                "Sec-WebSocket-Version": D.protocolVersion,
                "Sec-WebSocket-Key": J,
                Connection: "Upgrade",
                Upgrade: "websocket"
            }, D.path = G.pathname + G.search, D.timeout = D.handshakeTimeout, D.perMessageDeflate) K = new c_(D.perMessageDeflate !== !0 ? D.perMessageDeflate : {}, !1, D.maxPayload), D.headers["Sec-WebSocket-Extensions"] = Ha4({
            [c_.extensionName]: K.offer()
        });
        if (Q.length) {
            for (let H of Q) {
                if (typeof H !== "string" || !Ua4.test(H) || V.has(H)) throw new SyntaxError("An invalid or duplicated subprotocol was specified");
                V.add(H)
            }
            D.headers["Sec-WebSocket-Protocol"] = Q.join(",")
        }
        if (D.origin)
            if (D.protocolVersion < 13) D.headers["Sec-WebSocket-Origin"] = D.origin;
            else D.headers.Origin = D.origin;
        if (G.username || G.password) D.auth = `${G.username}:${G.password}`;
        if (I) {
            let H = D.path.split(":");
            D.socketPath = H[0], D.path = H[1]
        }
        let C;
        if (D.followRedirects) {
            if (A._redirects === 0) {
                A._originalIpc = I, A._originalSecure = F, A._originalHostOrSocketPath = I ? D.socketPath : G.host;
                let H = Z && Z.headers;
                if (Z = {
                        ...Z,
                        headers: {}
                    }, H)
                    for (let [z, $] of Object.entries(H)) Z.headers[z.toLowerCase()] = $
            } else if (A.listenerCount("redirect") === 0) {
                let H = I ? A._originalIpc ? D.socketPath === A._originalHostOrSocketPath : !1 : A._originalIpc ? !1 : G.host === A._originalHostOrSocketPath;
                if (!H || A._originalSecure && !F) {
                    if (delete D.headers.authorization, delete D.headers.cookie, !H) delete D.headers.host;
                    D.auth = void 0
                }
            }
            if (D.auth && !Z.headers.authorization) Z.headers.authorization = "Basic " + Buffer.from(D.auth).toString("base64");
            if (C = A._req = X(D), A._redirects) A.emit("redirect", A.url, C)
        } else C = A._req = X(D);
        if (D.timeout) C.on("timeout", () => {
            _C(A, C, "Opening handshake has timed out")
        });
        if (C.on("error", (H) => {
                if (C === null || C[$L2]) return;
                C = A._req = null, CO1(A, H)
            }), C.on("response", (H) => {
                let z = H.headers.location,
                    $ = H.statusCode;
                if (z && D.followRedirects && $ >= 300 && $ < 400) {
                    if (++A._redirects > D.maxRedirects) {
                        _C(A, C, "Maximum redirects exceeded");
                        return
                    }
                    C.abort();
                    let L;
                    try {
                        L = new VF0(z, B)
                    } catch (N) {
                        let R = new SyntaxError(`Invalid URL: ${z}`);
                        CO1(A, R);
                        return
                    }
                    qL2(A, L, Q, Z)
                } else if (!A.emit("unexpected-response", C, H)) _C(A, C, `Unexpected server response: ${H.statusCode}`)
            }), C.on("upgrade", (H, z, $) => {
                if (A.emit("upgrade", H), A.readyState !== sQ.CONNECTING) return;
                C = A._req = null;
                let L = H.headers.upgrade;
                if (L === void 0 || L.toLowerCase() !== "websocket") {
                    _C(A, z, "Invalid Upgrade header");
                    return
                }
                let N = Fa4("sha1").update(J + Ja4).digest("base64");
                if (H.headers["sec-websocket-accept"] !== N) {
                    _C(A, z, "Invalid Sec-WebSocket-Accept header");
                    return
                }
                let R = H.headers["sec-websocket-protocol"],
                    O;
                if (R !== void 0) {
                    if (!V.size) O = "Server sent a subprotocol but none was requested";
                    else if (!V.has(R)) O = "Server sent an invalid subprotocol"
                } else if (V.size) O = "Server sent no subprotocol";
                if (O) {
                    _C(A, z, O);
                    return
                }
                if (R) A._protocol = R;
                let P = H.headers["sec-websocket-extensions"];
                if (P !== void 0) {
                    if (!K) {
                        _C(A, z, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
                        return
                    }
                    let j;
                    try {
                        j = za4(P)
                    } catch (y) {
                        _C(A, z, "Invalid Sec-WebSocket-Extensions header");
                        return
                    }
                    let b = Object.keys(j);
                    if (b.length !== 1 || b[0] !== c_.extensionName) {
                        _C(A, z, "Server indicated an extension that was not requested");
                        return
                    }
                    try {
                        K.accept(j[c_.extensionName])
                    } catch (y) {
                        _C(A, z, "Invalid Sec-WebSocket-Extensions header");
                        return
                    }
                    A._extensions[c_.extensionName] = K
                }
                A.setSocket(z, $, {
                    allowSynchronousEvents: D.allowSynchronousEvents,
                    generateMask: D.generateMask,
                    maxPayload: D.maxPayload,
                    skipUTF8Validation: D.skipUTF8Validation
                })
            }), D.finishRequest) D.finishRequest(C, A);
        else C.end()
    }

    function CO1(A, B) {
        A._readyState = sQ.CLOSING, A._errorEmitted = !0, A.emit("error", B), A.emitClose()
    }

    function wa4(A) {
        return A.path = A.socketPath, UL2.connect(A)
    }

    function $a4(A) {
        if (A.path = void 0, !A.servername && A.servername !== "") A.servername = UL2.isIP(A.host) ? "" : A.host;
        return Da4.connect(A)
    }

    function _C(A, B, Q) {
        A._readyState = sQ.CLOSING;
        let Z = new Error(Q);
        if (Error.captureStackTrace(Z, _C), B.setHeader) {
            if (B[$L2] = !0, B.abort(), B.socket && !B.socket.destroyed) B.socket.destroy();
            process.nextTick(CO1, A, Z)
        } else B.destroy(Z), B.once("error", A.emit.bind(A, "error")), B.once("close", A.emitClose.bind(A))
    }

    function HF0(A, B, Q) {
        if (B) {
            let Z = Wa4(B) ? B.size : Ea4(B).length;
            if (A._socket) A._sender._bufferedBytes += Z;
            else A._bufferedAmount += Z
        }
        if (Q) {
            let Z = new Error(`WebSocket is not open: readyState ${A.readyState} (${CP[A.readyState]})`);
            process.nextTick(Q, Z)
        }
    }

    function qa4(A, B) {
        let Q = this[wI];
        if (Q._closeFrameReceived = !0, Q._closeMessage = B, Q._closeCode = A, Q._socket[wI] === void 0) return;
        if (Q._socket.removeListener("data", HO1), process.nextTick(NL2, Q._socket), A === 1005) Q.close();
        else Q.close(A, B)
    }

    function Na4() {
        let A = this[wI];
        if (!A.isPaused) A._socket.resume()
    }

    function La4(A) {
        let B = this[wI];
        if (B._socket[wI] !== void 0) B._socket.removeListener("data", HO1), process.nextTick(NL2, B._socket), B.close(A[Va4]);
        if (!B._errorEmitted) B._errorEmitted = !0, B.emit("error", A)
    }

    function EL2() {
        this[wI].emitClose()
    }

    function Ma4(A, B) {
        this[wI].emit("message", A, B)
    }

    function Ra4(A) {
        let B = this[wI];
        if (B._autoPong) B.pong(A, !this._isServer, wL2);
        B.emit("ping", A)
    }

    function Oa4(A) {
        this[wI].emit("pong", A)
    }

    function NL2(A) {
        A.resume()
    }

    function Ta4(A) {
        let B = this[wI];
        if (B.readyState === sQ.CLOSED) return;
        if (B.readyState === sQ.OPEN) B._readyState = sQ.CLOSING, LL2(B);
        if (this._socket.end(), !B._errorEmitted) B._errorEmitted = !0, B.emit("error", A)
    }

    function LL2(A) {
        A._closeTimer = setTimeout(A._socket.destroy.bind(A._socket), 30000)
    }

    function ML2() {
        let A = this[wI];
        this.removeListener("close", ML2), this.removeListener("data", HO1), this.removeListener("end", RL2), A._readyState = sQ.CLOSING;
        let B;
        if (!this._readableState.endEmitted && !A._closeFrameReceived && !A._receiver._writableState.errorEmitted && (B = A._socket.read()) !== null) A._receiver.write(B);
        if (A._receiver.end(), this[wI] = void 0, clearTimeout(A._closeTimer), A._receiver._writableState.finished || A._receiver._writableState.errorEmitted) A.emitClose();
        else A._receiver.on("error", EL2), A._receiver.on("finish", EL2)
    }

    function HO1(A) {
        if (!this[wI]._receiver.write(A)) this.pause()
    }

    function RL2() {
        let A = this[wI];
        A._readyState = sQ.CLOSING, A._receiver.end(), this.end()
    }

    function OL2() {
        let A = this[wI];
        if (this.removeListener("error", OL2), this.on("error", wL2), A) A._readyState = sQ.CLOSING, this.destroy()
    }
});