var Q20 = E((Y65, vyA) => {
    var {
        uid: BvQ,
        states: O41,
        sentCloseFrameState: Qw1,
        emptyBuffer: QvQ,
        opcodes: ZvQ
    } = Dg(), {
        kReadyState: T41,
        kSentClose: Zw1,
        kByteParser: jyA,
        kReceivedClose: SyA,
        kResponse: yyA
    } = q41(), {
        fireEvent: DvQ,
        failWebsocketConnection: Jk,
        isClosing: GvQ,
        isClosed: FvQ,
        isEstablished: IvQ,
        parseExtensions: YvQ
    } = M41(), {
        channels: on
    } = Jn(), {
        CloseEvent: WvQ
    } = sn(), {
        makeRequest: JvQ
    } = dn(), {
        fetching: XvQ
    } = z41(), {
        Headers: VvQ,
        getHeadersList: KvQ
    } = eh(), {
        getDecodeSplit: CvQ
    } = tK(), {
        WebsocketFrameSend: HvQ
    } = Bw1(), B20;
    try {
        B20 = W1("node:crypto")
    } catch {}

    function zvQ(A, B, Q, Z, D, G) {
        let F = A;
        F.protocol = A.protocol === "ws:" ? "http:" : "https:";
        let I = JvQ({
            urlList: [F],
            client: Q,
            serviceWorkers: "none",
            referrer: "no-referrer",
            mode: "websocket",
            credentials: "include",
            cache: "no-store",
            redirect: "error"
        });
        if (G.headers) {
            let X = KvQ(new VvQ(G.headers));
            I.headersList = X
        }
        let Y = B20.randomBytes(16).toString("base64");
        I.headersList.append("sec-websocket-key", Y), I.headersList.append("sec-websocket-version", "13");
        for (let X of B) I.headersList.append("sec-websocket-protocol", X);
        let W = "permessage-deflate; client_max_window_bits";
        return I.headersList.append("sec-websocket-extensions", W), XvQ({
            request: I,
            useParallelQueue: !0,
            dispatcher: G.dispatcher,
            processResponse(X) {
                if (X.type === "error" || X.status !== 101) {
                    Jk(Z, "Received network error or non-101 status code.");
                    return
                }
                if (B.length !== 0 && !X.headersList.get("Sec-WebSocket-Protocol")) {
                    Jk(Z, "Server did not respond with sent protocols.");
                    return
                }
                if (X.headersList.get("Upgrade")?.toLowerCase() !== "websocket") {
                    Jk(Z, 'Server did not set Upgrade header to "websocket".');
                    return
                }
                if (X.headersList.get("Connection")?.toLowerCase() !== "upgrade") {
                    Jk(Z, 'Server did not set Connection header to "upgrade".');
                    return
                }
                let V = X.headersList.get("Sec-WebSocket-Accept"),
                    K = B20.createHash("sha1").update(Y + BvQ).digest("base64");
                if (V !== K) {
                    Jk(Z, "Incorrect hash received in Sec-WebSocket-Accept header.");
                    return
                }
                let C = X.headersList.get("Sec-WebSocket-Extensions"),
                    H;
                if (C !== null) {
                    if (H = YvQ(C), !H.has("permessage-deflate")) {
                        Jk(Z, "Sec-WebSocket-Extensions header does not match.");
                        return
                    }
                }
                let z = X.headersList.get("Sec-WebSocket-Protocol");
                if (z !== null) {
                    if (!CvQ("sec-websocket-protocol", I.headersList).includes(z)) {
                        Jk(Z, "Protocol was not set in the opening handshake.");
                        return
                    }
                }
                if (X.socket.on("data", kyA), X.socket.on("close", _yA), X.socket.on("error", xyA), on.open.hasSubscribers) on.open.publish({
                    address: X.socket.address(),
                    protocol: z,
                    extensions: C
                });
                D(X, H)
            }
        })
    }

    function EvQ(A, B, Q, Z) {
        if (GvQ(A) || FvQ(A));
        else if (!IvQ(A)) Jk(A, "Connection was closed before it was established."), A[T41] = O41.CLOSING;
        else if (A[Zw1] === Qw1.NOT_SENT) {
            A[Zw1] = Qw1.PROCESSING;
            let D = new HvQ;
            if (B !== void 0 && Q === void 0) D.frameData = Buffer.allocUnsafe(2), D.frameData.writeUInt16BE(B, 0);
            else if (B !== void 0 && Q !== void 0) D.frameData = Buffer.allocUnsafe(2 + Z), D.frameData.writeUInt16BE(B, 0), D.frameData.write(Q, 2, "utf-8");
            else D.frameData = QvQ;
            A[yyA].socket.write(D.createFrame(ZvQ.CLOSE)), A[Zw1] = Qw1.SENT, A[T41] = O41.CLOSING
        } else A[T41] = O41.CLOSING
    }

    function kyA(A) {
        if (!this.ws[jyA].write(A)) this.pause()
    }

    function _yA() {
        let {
            ws: A
        } = this, {
            [yyA]: B
        } = A;
        B.socket.off("data", kyA), B.socket.off("close", _yA), B.socket.off("error", xyA);
        let Q = A[Zw1] === Qw1.SENT && A[SyA],
            Z = 1005,
            D = "",
            G = A[jyA].closingInfo;
        if (G && !G.error) Z = G.code ?? 1005, D = G.reason;
        else if (!A[SyA]) Z = 1006;
        if (A[T41] = O41.CLOSED, DvQ("close", A, (F, I) => new WvQ(F, I), {
                wasClean: Q,
                code: Z,
                reason: D
            }), on.close.hasSubscribers) on.close.publish({
            websocket: A,
            code: Z,
            reason: D
        })
    }

    function xyA(A) {
        let {
            ws: B
        } = this;
        if (B[T41] = O41.CLOSING, on.socketError.hasSubscribers) on.socketError.publish(A);
        this.destroy()
    }
    vyA.exports = {
        establishWebSocketConnection: zvQ,
        closeWebSocketConnection: EvQ
    }
});