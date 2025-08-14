var hL2 = E((lR5, fL2) => {
    var _a4 = W1("events"),
        EO1 = W1("http"),
        {
            Duplex: cR5
        } = W1("stream"),
        {
            createHash: xa4
        } = W1("crypto"),
        xL2 = XF0(),
        Ou = l51(),
        va4 = _L2(),
        ba4 = zO1(),
        {
            GUID: fa4,
            kWebSocket: ha4
        } = VP(),
        ga4 = /^[+/0-9A-Za-z]{22}==$/;
    class bL2 extends _a4 {
        constructor(A, B) {
            super();
            if (A = {
                    allowSynchronousEvents: !0,
                    autoPong: !0,
                    maxPayload: 104857600,
                    skipUTF8Validation: !1,
                    perMessageDeflate: !1,
                    handleProtocols: null,
                    clientTracking: !0,
                    verifyClient: null,
                    noServer: !1,
                    backlog: null,
                    server: null,
                    host: null,
                    path: null,
                    port: null,
                    WebSocket: ba4,
                    ...A
                }, A.port == null && !A.server && !A.noServer || A.port != null && (A.server || A.noServer) || A.server && A.noServer) throw new TypeError('One and only one of the "port", "server", or "noServer" options must be specified');
            if (A.port != null) this._server = EO1.createServer((Q, Z) => {
                let D = EO1.STATUS_CODES[426];
                Z.writeHead(426, {
                    "Content-Length": D.length,
                    "Content-Type": "text/plain"
                }), Z.end(D)
            }), this._server.listen(A.port, A.host, A.backlog, B);
            else if (A.server) this._server = A.server;
            if (this._server) {
                let Q = this.emit.bind(this, "connection");
                this._removeListeners = ua4(this._server, {
                    listening: this.emit.bind(this, "listening"),
                    error: this.emit.bind(this, "error"),
                    upgrade: (Z, D, G) => {
                        this.handleUpgrade(Z, D, G, Q)
                    }
                })
            }
            if (A.perMessageDeflate === !0) A.perMessageDeflate = {};
            if (A.clientTracking) this.clients = new Set, this._shouldEmitClose = !1;
            this.options = A, this._state = 0
        }
        address() {
            if (this.options.noServer) throw new Error('The server is operating in "noServer" mode');
            if (!this._server) return null;
            return this._server.address()
        }
        close(A) {
            if (this._state === 2) {
                if (A) this.once("close", () => {
                    A(new Error("The server is not running"))
                });
                process.nextTick(a51, this);
                return
            }
            if (A) this.once("close", A);
            if (this._state === 1) return;
            if (this._state = 1, this.options.noServer || this.options.server) {
                if (this._server) this._removeListeners(), this._removeListeners = this._server = null;
                if (this.clients)
                    if (!this.clients.size) process.nextTick(a51, this);
                    else this._shouldEmitClose = !0;
                else process.nextTick(a51, this)
            } else {
                let B = this._server;
                this._removeListeners(), this._removeListeners = this._server = null, B.close(() => {
                    a51(this)
                })
            }
        }
        shouldHandle(A) {
            if (this.options.path) {
                let B = A.url.indexOf("?");
                if ((B !== -1 ? A.url.slice(0, B) : A.url) !== this.options.path) return !1
            }
            return !0
        }
        handleUpgrade(A, B, Q, Z) {
            B.on("error", vL2);
            let D = A.headers["sec-websocket-key"],
                G = A.headers.upgrade,
                F = +A.headers["sec-websocket-version"];
            if (A.method !== "GET") {
                Tu(this, A, B, 405, "Invalid HTTP method");
                return
            }
            if (G === void 0 || G.toLowerCase() !== "websocket") {
                Tu(this, A, B, 400, "Invalid Upgrade header");
                return
            }
            if (D === void 0 || !ga4.test(D)) {
                Tu(this, A, B, 400, "Missing or invalid Sec-WebSocket-Key header");
                return
            }
            if (F !== 13 && F !== 8) {
                Tu(this, A, B, 400, "Missing or invalid Sec-WebSocket-Version header", {
                    "Sec-WebSocket-Version": "13, 8"
                });
                return
            }
            if (!this.shouldHandle(A)) {
                s51(B, 400);
                return
            }
            let I = A.headers["sec-websocket-protocol"],
                Y = new Set;
            if (I !== void 0) try {
                Y = va4.parse(I)
            } catch (X) {
                Tu(this, A, B, 400, "Invalid Sec-WebSocket-Protocol header");
                return
            }
            let W = A.headers["sec-websocket-extensions"],
                J = {};
            if (this.options.perMessageDeflate && W !== void 0) {
                let X = new Ou(this.options.perMessageDeflate, !0, this.options.maxPayload);
                try {
                    let V = xL2.parse(W);
                    if (V[Ou.extensionName]) X.accept(V[Ou.extensionName]), J[Ou.extensionName] = X
                } catch (V) {
                    Tu(this, A, B, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
                    return
                }
            }
            if (this.options.verifyClient) {
                let X = {
                    origin: A.headers[`${F===8?"sec-websocket-origin":"origin"}`],
                    secure: !!(A.socket.authorized || A.socket.encrypted),
                    req: A
                };
                if (this.options.verifyClient.length === 2) {
                    this.options.verifyClient(X, (V, K, C, H) => {
                        if (!V) return s51(B, K || 401, C, H);
                        this.completeUpgrade(J, D, Y, A, B, Q, Z)
                    });
                    return
                }
                if (!this.options.verifyClient(X)) return s51(B, 401)
            }
            this.completeUpgrade(J, D, Y, A, B, Q, Z)
        }
        completeUpgrade(A, B, Q, Z, D, G, F) {
            if (!D.readable || !D.writable) return D.destroy();
            if (D[ha4]) throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
            if (this._state > 0) return s51(D, 503);
            let Y = ["HTTP/1.1 101 Switching Protocols", "Upgrade: websocket", "Connection: Upgrade", `Sec-WebSocket-Accept: ${xa4("sha1").update(B+fa4).digest("base64")}`],
                W = new this.options.WebSocket(null, void 0, this.options);
            if (Q.size) {
                let J = this.options.handleProtocols ? this.options.handleProtocols(Q, Z) : Q.values().next().value;
                if (J) Y.push(`Sec-WebSocket-Protocol: ${J}`), W._protocol = J
            }
            if (A[Ou.extensionName]) {
                let J = A[Ou.extensionName].params,
                    X = xL2.format({
                        [Ou.extensionName]: [J]
                    });
                Y.push(`Sec-WebSocket-Extensions: ${X}`), W._extensions = A
            }
            if (this.emit("headers", Y, Z), D.write(Y.concat(`\r
`).join(`\r
`)), D.removeListener("error", vL2), W.setSocket(D, G, {
                    allowSynchronousEvents: this.options.allowSynchronousEvents,
                    maxPayload: this.options.maxPayload,
                    skipUTF8Validation: this.options.skipUTF8Validation
                }), this.clients) this.clients.add(W), W.on("close", () => {
                if (this.clients.delete(W), this._shouldEmitClose && !this.clients.size) process.nextTick(a51, this)
            });
            F(W, Z)
        }
    }
    fL2.exports = bL2;

    function ua4(A, B) {
        for (let Q of Object.keys(B)) A.on(Q, B[Q]);
        return function Q() {
            for (let Z of Object.keys(B)) A.removeListener(Z, B[Z])
        }
    }

    function a51(A) {
        A._state = 2, A.emit("close")
    }

    function vL2() {
        this.destroy()
    }

    function s51(A, B, Q, Z) {
        Q = Q || EO1.STATUS_CODES[B], Z = {
            Connection: "close",
            "Content-Type": "text/html",
            "Content-Length": Buffer.byteLength(Q),
            ...Z
        }, A.once("finish", A.destroy), A.end(`HTTP/1.1 ${B} ${EO1.STATUS_CODES[B]}\r
` + Object.keys(Z).map((D) => `${D}: ${Z[D]}`).join(`\r
`) + `\r
\r
` + Q)
    }

    function Tu(A, B, Q, Z, D, G) {
        if (A.listenerCount("wsClientError")) {
            let F = new Error(D);
            Error.captureStackTrace(F, Tu), A.emit("wsClientError", F, Q, B)
        } else s51(Q, Z, D, G)
    }
});
var ma4, da4, ca4, UO1, la4, aL;
var r51 = G21(() => {
    ma4 = F1(yL2(), 1), da4 = F1(IF0(), 1), ca4 = F1(WF0(), 1), UO1 = F1(zO1(), 1), la4 = F1(hL2(), 1), aL = UO1.default
});
var wO1;
var gL2 = G21(() => {
    r51();
    wO1 = global;
    wO1.WebSocket ||= aL;
    wO1.window ||= global;
    wO1.self ||= global;
    wO1.window.__REACT_DEVTOOLS_COMPONENT_FILTERS__ = [{
        type: 1,
        value: 7,
        isEnabled: !0
    }, {
        type: 2,
        value: "InternalApp",
        isEnabled: !0,
        isValid: !0
    }, {
        type: 2,
        value: "InternalAppContext",
        isEnabled: !0,
        isValid: !0
    }, {
        type: 2,
        value: "InternalStdoutContext",
        isEnabled: !0,
        isValid: !0
    }, {
        type: 2,
        value: "InternalStderrContext",
        isEnabled: !0,
        isValid: !0
    }, {
        type: 2,
        value: "InternalStdinContext",
        isEnabled: !0,
        isValid: !0
    }, {
        type: 2,
        value: "InternalFocusContext",
        isEnabled: !0,
        isValid: !0
    }]
});