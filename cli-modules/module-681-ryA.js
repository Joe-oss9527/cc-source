var ryA = E((J65, syA) => {
    var {
        Writable: NvQ
    } = W1("node:stream"), LvQ = W1("node:assert"), {
        parserStates: OV,
        opcodes: tn,
        states: MvQ,
        emptyBuffer: gyA,
        sentCloseFrameState: uyA
    } = Dg(), {
        kReadyState: RvQ,
        kSentClose: myA,
        kResponse: dyA,
        kReceivedClose: cyA
    } = q41(), {
        channels: Fw1
    } = Jn(), {
        isValidStatusCode: OvQ,
        isValidOpcode: TvQ,
        failWebsocketConnection: Rz,
        websocketMessageReceived: lyA,
        utf8Decode: PvQ,
        isControlFrame: pyA,
        isTextBinaryFrame: Z20,
        isContinuationFrame: SvQ
    } = M41(), {
        WebsocketFrameSend: iyA
    } = Bw1(), {
        closeWebSocketConnection: nyA
    } = Q20(), {
        PerMessageDeflate: jvQ
    } = hyA();
    class ayA extends NvQ {
        #A = [];
        #B = 0;
        #Q = !1;
        #Z = OV.INFO;
        #D = {};
        #Y = [];
        #G;
        constructor(A, B) {
            super();
            if (this.ws = A, this.#G = B == null ? new Map : B, this.#G.has("permessage-deflate")) this.#G.set("permessage-deflate", new jvQ(B))
        }
        _write(A, B, Q) {
            this.#A.push(A), this.#B += A.length, this.#Q = !0, this.run(Q)
        }
        run(A) {
            while (this.#Q)
                if (this.#Z === OV.INFO) {
                    if (this.#B < 2) return A();
                    let B = this.consume(2),
                        Q = (B[0] & 128) !== 0,
                        Z = B[0] & 15,
                        D = (B[1] & 128) === 128,
                        G = !Q && Z !== tn.CONTINUATION,
                        F = B[1] & 127,
                        I = B[0] & 64,
                        Y = B[0] & 32,
                        W = B[0] & 16;
                    if (!TvQ(Z)) return Rz(this.ws, "Invalid opcode received"), A();
                    if (D) return Rz(this.ws, "Frame cannot be masked"), A();
                    if (I !== 0 && !this.#G.has("permessage-deflate")) {
                        Rz(this.ws, "Expected RSV1 to be clear.");
                        return
                    }
                    if (Y !== 0 || W !== 0) {
                        Rz(this.ws, "RSV1, RSV2, RSV3 must be clear");
                        return
                    }
                    if (G && !Z20(Z)) {
                        Rz(this.ws, "Invalid frame type was fragmented.");
                        return
                    }
                    if (Z20(Z) && this.#Y.length > 0) {
                        Rz(this.ws, "Expected continuation frame");
                        return
                    }
                    if (this.#D.fragmented && G) {
                        Rz(this.ws, "Fragmented frame exceeded 125 bytes.");
                        return
                    }
                    if ((F > 125 || G) && pyA(Z)) {
                        Rz(this.ws, "Control frame either too large or fragmented");
                        return
                    }
                    if (SvQ(Z) && this.#Y.length === 0 && !this.#D.compressed) {
                        Rz(this.ws, "Unexpected continuation frame");
                        return
                    }
                    if (F <= 125) this.#D.payloadLength = F, this.#Z = OV.READ_DATA;
                    else if (F === 126) this.#Z = OV.PAYLOADLENGTH_16;
                    else if (F === 127) this.#Z = OV.PAYLOADLENGTH_64;
                    if (Z20(Z)) this.#D.binaryType = Z, this.#D.compressed = I !== 0;
                    this.#D.opcode = Z, this.#D.masked = D, this.#D.fin = Q, this.#D.fragmented = G
                } else if (this.#Z === OV.PAYLOADLENGTH_16) {
                if (this.#B < 2) return A();
                let B = this.consume(2);
                this.#D.payloadLength = B.readUInt16BE(0), this.#Z = OV.READ_DATA
            } else if (this.#Z === OV.PAYLOADLENGTH_64) {
                if (this.#B < 8) return A();
                let B = this.consume(8),
                    Q = B.readUInt32BE(0);
                if (Q > 2147483647) {
                    Rz(this.ws, "Received payload length > 2^31 bytes.");
                    return
                }
                let Z = B.readUInt32BE(4);
                this.#D.payloadLength = (Q << 8) + Z, this.#Z = OV.READ_DATA
            } else if (this.#Z === OV.READ_DATA) {
                if (this.#B < this.#D.payloadLength) return A();
                let B = this.consume(this.#D.payloadLength);
                if (pyA(this.#D.opcode)) this.#Q = this.parseControlFrame(B), this.#Z = OV.INFO;
                else if (!this.#D.compressed) {
                    if (this.#Y.push(B), !this.#D.fragmented && this.#D.fin) {
                        let Q = Buffer.concat(this.#Y);
                        lyA(this.ws, this.#D.binaryType, Q), this.#Y.length = 0
                    }
                    this.#Z = OV.INFO
                } else {
                    this.#G.get("permessage-deflate").decompress(B, this.#D.fin, (Q, Z) => {
                        if (Q) {
                            nyA(this.ws, 1007, Q.message, Q.message.length);
                            return
                        }
                        if (this.#Y.push(Z), !this.#D.fin) {
                            this.#Z = OV.INFO, this.#Q = !0, this.run(A);
                            return
                        }
                        lyA(this.ws, this.#D.binaryType, Buffer.concat(this.#Y)), this.#Q = !0, this.#Z = OV.INFO, this.#Y.length = 0, this.run(A)
                    }), this.#Q = !1;
                    break
                }
            }
        }
        consume(A) {
            if (A > this.#B) throw new Error("Called consume() before buffers satiated.");
            else if (A === 0) return gyA;
            if (this.#A[0].length === A) return this.#B -= this.#A[0].length, this.#A.shift();
            let B = Buffer.allocUnsafe(A),
                Q = 0;
            while (Q !== A) {
                let Z = this.#A[0],
                    {
                        length: D
                    } = Z;
                if (D + Q === A) {
                    B.set(this.#A.shift(), Q);
                    break
                } else if (D + Q > A) {
                    B.set(Z.subarray(0, A - Q), Q), this.#A[0] = Z.subarray(A - Q);
                    break
                } else B.set(this.#A.shift(), Q), Q += Z.length
            }
            return this.#B -= A, B
        }
        parseCloseBody(A) {
            LvQ(A.length !== 1);
            let B;
            if (A.length >= 2) B = A.readUInt16BE(0);
            if (B !== void 0 && !OvQ(B)) return {
                code: 1002,
                reason: "Invalid status code",
                error: !0
            };
            let Q = A.subarray(2);
            if (Q[0] === 239 && Q[1] === 187 && Q[2] === 191) Q = Q.subarray(3);
            try {
                Q = PvQ(Q)
            } catch {
                return {
                    code: 1007,
                    reason: "Invalid UTF-8",
                    error: !0
                }
            }
            return {
                code: B,
                reason: Q,
                error: !1
            }
        }
        parseControlFrame(A) {
            let {
                opcode: B,
                payloadLength: Q
            } = this.#D;
            if (B === tn.CLOSE) {
                if (Q === 1) return Rz(this.ws, "Received close frame with a 1-byte body."), !1;
                if (this.#D.closeInfo = this.parseCloseBody(A), this.#D.closeInfo.error) {
                    let {
                        code: Z,
                        reason: D
                    } = this.#D.closeInfo;
                    return nyA(this.ws, Z, D, D.length), Rz(this.ws, D), !1
                }
                if (this.ws[myA] !== uyA.SENT) {
                    let Z = gyA;
                    if (this.#D.closeInfo.code) Z = Buffer.allocUnsafe(2), Z.writeUInt16BE(this.#D.closeInfo.code, 0);
                    let D = new iyA(Z);
                    this.ws[dyA].socket.write(D.createFrame(tn.CLOSE), (G) => {
                        if (!G) this.ws[myA] = uyA.SENT
                    })
                }
                return this.ws[RvQ] = MvQ.CLOSING, this.ws[cyA] = !0, !1
            } else if (B === tn.PING) {
                if (!this.ws[cyA]) {
                    let Z = new iyA(A);
                    if (this.ws[dyA].socket.write(Z.createFrame(tn.PONG)), Fw1.ping.hasSubscribers) Fw1.ping.publish({
                        payload: A
                    })
                }
            } else if (B === tn.PONG) {
                if (Fw1.pong.hasSubscribers) Fw1.pong.publish({
                    payload: A
                })
            }
            return !0
        }
        get closingInfo() {
            return this.#D.closeInfo
        }
    }
    syA.exports = {
        ByteParser: ayA
    }
});