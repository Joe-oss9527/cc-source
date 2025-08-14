var WF0 = E((xR5, GL2) => {
    var {
        Duplex: _R5
    } = W1("stream"), {
        randomFillSync: cn4
    } = W1("crypto"), ZL2 = l51(), {
        EMPTY_BUFFER: ln4,
        kWebSocket: pn4,
        NOOP: in4
    } = VP(), {
        isBlob: fo,
        isValidStatusCode: nn4
    } = bo(), {
        mask: DL2,
        toBuffer: Mu
    } = d51(), CE = Symbol("kByteLength"), an4 = Buffer.alloc(4), Ru, ho = 8192, tw = 0, sn4 = 1, rn4 = 2;
    class m_ {
        constructor(A, B, Q) {
            if (this._extensions = B || {}, Q) this._generateMask = Q, this._maskBuffer = Buffer.alloc(4);
            this._socket = A, this._firstFragment = !0, this._compress = !1, this._bufferedBytes = 0, this._queue = [], this._state = tw, this.onerror = in4, this[pn4] = void 0
        }
        static frame(A, B) {
            let Q, Z = !1,
                D = 2,
                G = !1;
            if (B.mask) {
                if (Q = B.maskBuffer || an4, B.generateMask) B.generateMask(Q);
                else {
                    if (ho === 8192) {
                        if (Ru === void 0) Ru = Buffer.alloc(8192);
                        cn4(Ru, 0, 8192), ho = 0
                    }
                    Q[0] = Ru[ho++], Q[1] = Ru[ho++], Q[2] = Ru[ho++], Q[3] = Ru[ho++]
                }
                G = (Q[0] | Q[1] | Q[2] | Q[3]) === 0, D = 6
            }
            let F;
            if (typeof A === "string")
                if ((!B.mask || G) && B[CE] !== void 0) F = B[CE];
                else A = Buffer.from(A), F = A.length;
            else F = A.length, Z = B.mask && B.readOnly && !G;
            let I = F;
            if (F >= 65536) D += 8, I = 127;
            else if (F > 125) D += 2, I = 126;
            let Y = Buffer.allocUnsafe(Z ? F + D : D);
            if (Y[0] = B.fin ? B.opcode | 128 : B.opcode, B.rsv1) Y[0] |= 64;
            if (Y[1] = I, I === 126) Y.writeUInt16BE(F, 2);
            else if (I === 127) Y[2] = Y[3] = 0, Y.writeUIntBE(F, 4, 6);
            if (!B.mask) return [Y, A];
            if (Y[1] |= 128, Y[D - 4] = Q[0], Y[D - 3] = Q[1], Y[D - 2] = Q[2], Y[D - 1] = Q[3], G) return [Y, A];
            if (Z) return DL2(A, Q, Y, D, F), [Y];
            return DL2(A, Q, A, 0, F), [Y, A]
        }
        close(A, B, Q, Z) {
            let D;
            if (A === void 0) D = ln4;
            else if (typeof A !== "number" || !nn4(A)) throw new TypeError("First argument must be a valid error code number");
            else if (B === void 0 || !B.length) D = Buffer.allocUnsafe(2), D.writeUInt16BE(A, 0);
            else {
                let F = Buffer.byteLength(B);
                if (F > 123) throw new RangeError("The message must not be greater than 123 bytes");
                if (D = Buffer.allocUnsafe(2 + F), D.writeUInt16BE(A, 0), typeof B === "string") D.write(B, 2);
                else D.set(B, 2)
            }
            let G = {
                [CE]: D.length,
                fin: !0,
                generateMask: this._generateMask,
                mask: Q,
                maskBuffer: this._maskBuffer,
                opcode: 8,
                readOnly: !1,
                rsv1: !1
            };
            if (this._state !== tw) this.enqueue([this.dispatch, D, !1, G, Z]);
            else this.sendFrame(m_.frame(D, G), Z)
        }
        ping(A, B, Q) {
            let Z, D;
            if (typeof A === "string") Z = Buffer.byteLength(A), D = !1;
            else if (fo(A)) Z = A.size, D = !1;
            else A = Mu(A), Z = A.length, D = Mu.readOnly;
            if (Z > 125) throw new RangeError("The data size must not be greater than 125 bytes");
            let G = {
                [CE]: Z,
                fin: !0,
                generateMask: this._generateMask,
                mask: B,
                maskBuffer: this._maskBuffer,
                opcode: 9,
                readOnly: D,
                rsv1: !1
            };
            if (fo(A))
                if (this._state !== tw) this.enqueue([this.getBlobData, A, !1, G, Q]);
                else this.getBlobData(A, !1, G, Q);
            else if (this._state !== tw) this.enqueue([this.dispatch, A, !1, G, Q]);
            else this.sendFrame(m_.frame(A, G), Q)
        }
        pong(A, B, Q) {
            let Z, D;
            if (typeof A === "string") Z = Buffer.byteLength(A), D = !1;
            else if (fo(A)) Z = A.size, D = !1;
            else A = Mu(A), Z = A.length, D = Mu.readOnly;
            if (Z > 125) throw new RangeError("The data size must not be greater than 125 bytes");
            let G = {
                [CE]: Z,
                fin: !0,
                generateMask: this._generateMask,
                mask: B,
                maskBuffer: this._maskBuffer,
                opcode: 10,
                readOnly: D,
                rsv1: !1
            };
            if (fo(A))
                if (this._state !== tw) this.enqueue([this.getBlobData, A, !1, G, Q]);
                else this.getBlobData(A, !1, G, Q);
            else if (this._state !== tw) this.enqueue([this.dispatch, A, !1, G, Q]);
            else this.sendFrame(m_.frame(A, G), Q)
        }
        send(A, B, Q) {
            let Z = this._extensions[ZL2.extensionName],
                D = B.binary ? 2 : 1,
                G = B.compress,
                F, I;
            if (typeof A === "string") F = Buffer.byteLength(A), I = !1;
            else if (fo(A)) F = A.size, I = !1;
            else A = Mu(A), F = A.length, I = Mu.readOnly;
            if (this._firstFragment) {
                if (this._firstFragment = !1, G && Z && Z.params[Z._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) G = F >= Z._threshold;
                this._compress = G
            } else G = !1, D = 0;
            if (B.fin) this._firstFragment = !0;
            let Y = {
                [CE]: F,
                fin: B.fin,
                generateMask: this._generateMask,
                mask: B.mask,
                maskBuffer: this._maskBuffer,
                opcode: D,
                readOnly: I,
                rsv1: G
            };
            if (fo(A))
                if (this._state !== tw) this.enqueue([this.getBlobData, A, this._compress, Y, Q]);
                else this.getBlobData(A, this._compress, Y, Q);
            else if (this._state !== tw) this.enqueue([this.dispatch, A, this._compress, Y, Q]);
            else this.dispatch(A, this._compress, Y, Q)
        }
        getBlobData(A, B, Q, Z) {
            this._bufferedBytes += Q[CE], this._state = rn4, A.arrayBuffer().then((D) => {
                if (this._socket.destroyed) {
                    let F = new Error("The socket was closed while the blob was being read");
                    process.nextTick(YF0, this, F, Z);
                    return
                }
                this._bufferedBytes -= Q[CE];
                let G = Mu(D);
                if (!B) this._state = tw, this.sendFrame(m_.frame(G, Q), Z), this.dequeue();
                else this.dispatch(G, B, Q, Z)
            }).catch((D) => {
                process.nextTick(on4, this, D, Z)
            })
        }
        dispatch(A, B, Q, Z) {
            if (!B) {
                this.sendFrame(m_.frame(A, Q), Z);
                return
            }
            let D = this._extensions[ZL2.extensionName];
            this._bufferedBytes += Q[CE], this._state = sn4, D.compress(A, Q.fin, (G, F) => {
                if (this._socket.destroyed) {
                    let I = new Error("The socket was closed while data was being compressed");
                    YF0(this, I, Z);
                    return
                }
                this._bufferedBytes -= Q[CE], this._state = tw, Q.readOnly = !1, this.sendFrame(m_.frame(F, Q), Z), this.dequeue()
            })
        }
        dequeue() {
            while (this._state === tw && this._queue.length) {
                let A = this._queue.shift();
                this._bufferedBytes -= A[3][CE], Reflect.apply(A[0], this, A.slice(1))
            }
        }
        enqueue(A) {
            this._bufferedBytes += A[3][CE], this._queue.push(A)
        }
        sendFrame(A, B) {
            if (A.length === 2) this._socket.cork(), this._socket.write(A[0]), this._socket.write(A[1], B), this._socket.uncork();
            else this._socket.write(A[0], B)
        }
    }
    GL2.exports = m_;

    function YF0(A, B, Q) {
        if (typeof Q === "function") Q(B);
        for (let Z = 0; Z < A._queue.length; Z++) {
            let D = A._queue[Z],
                G = D[D.length - 1];
            if (typeof G === "function") G(B)
        }
    }

    function on4(A, B, Q) {
        YF0(A, B, Q), A.onerror(B)
    }
});