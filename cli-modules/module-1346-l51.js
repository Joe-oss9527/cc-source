var l51 = E((jR5, rN2) => {
    var c51 = W1("zlib"),
        iN2 = d51(),
        Tn4 = pN2(),
        {
            kStatusCode: nN2
        } = VP(),
        Pn4 = Buffer[Symbol.species],
        Sn4 = Buffer.from([0, 0, 255, 255]),
        YO1 = Symbol("permessage-deflate"),
        KP = Symbol("total-length"),
        xo = Symbol("callback"),
        u_ = Symbol("buffers"),
        vo = Symbol("error"),
        IO1;
    class aN2 {
        constructor(A, B, Q) {
            if (this._maxPayload = Q | 0, this._options = A || {}, this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024, this._isServer = !!B, this._deflate = null, this._inflate = null, this.params = null, !IO1) {
                let Z = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
                IO1 = new Tn4(Z)
            }
        }
        static get extensionName() {
            return "permessage-deflate"
        }
        offer() {
            let A = {};
            if (this._options.serverNoContextTakeover) A.server_no_context_takeover = !0;
            if (this._options.clientNoContextTakeover) A.client_no_context_takeover = !0;
            if (this._options.serverMaxWindowBits) A.server_max_window_bits = this._options.serverMaxWindowBits;
            if (this._options.clientMaxWindowBits) A.client_max_window_bits = this._options.clientMaxWindowBits;
            else if (this._options.clientMaxWindowBits == null) A.client_max_window_bits = !0;
            return A
        }
        accept(A) {
            return A = this.normalizeParams(A), this.params = this._isServer ? this.acceptAsServer(A) : this.acceptAsClient(A), this.params
        }
        cleanup() {
            if (this._inflate) this._inflate.close(), this._inflate = null;
            if (this._deflate) {
                let A = this._deflate[xo];
                if (this._deflate.close(), this._deflate = null, A) A(new Error("The deflate stream was closed while data was being processed"))
            }
        }
        acceptAsServer(A) {
            let B = this._options,
                Q = A.find((Z) => {
                    if (B.serverNoContextTakeover === !1 && Z.server_no_context_takeover || Z.server_max_window_bits && (B.serverMaxWindowBits === !1 || typeof B.serverMaxWindowBits === "number" && B.serverMaxWindowBits > Z.server_max_window_bits) || typeof B.clientMaxWindowBits === "number" && !Z.client_max_window_bits) return !1;
                    return !0
                });
            if (!Q) throw new Error("None of the extension offers can be accepted");
            if (B.serverNoContextTakeover) Q.server_no_context_takeover = !0;
            if (B.clientNoContextTakeover) Q.client_no_context_takeover = !0;
            if (typeof B.serverMaxWindowBits === "number") Q.server_max_window_bits = B.serverMaxWindowBits;
            if (typeof B.clientMaxWindowBits === "number") Q.client_max_window_bits = B.clientMaxWindowBits;
            else if (Q.client_max_window_bits === !0 || B.clientMaxWindowBits === !1) delete Q.client_max_window_bits;
            return Q
        }
        acceptAsClient(A) {
            let B = A[0];
            if (this._options.clientNoContextTakeover === !1 && B.client_no_context_takeover) throw new Error('Unexpected parameter "client_no_context_takeover"');
            if (!B.client_max_window_bits) {
                if (typeof this._options.clientMaxWindowBits === "number") B.client_max_window_bits = this._options.clientMaxWindowBits
            } else if (this._options.clientMaxWindowBits === !1 || typeof this._options.clientMaxWindowBits === "number" && B.client_max_window_bits > this._options.clientMaxWindowBits) throw new Error('Unexpected or invalid parameter "client_max_window_bits"');
            return B
        }
        normalizeParams(A) {
            return A.forEach((B) => {
                Object.keys(B).forEach((Q) => {
                    let Z = B[Q];
                    if (Z.length > 1) throw new Error(`Parameter "${Q}" must have only a single value`);
                    if (Z = Z[0], Q === "client_max_window_bits") {
                        if (Z !== !0) {
                            let D = +Z;
                            if (!Number.isInteger(D) || D < 8 || D > 15) throw new TypeError(`Invalid value for parameter "${Q}": ${Z}`);
                            Z = D
                        } else if (!this._isServer) throw new TypeError(`Invalid value for parameter "${Q}": ${Z}`)
                    } else if (Q === "server_max_window_bits") {
                        let D = +Z;
                        if (!Number.isInteger(D) || D < 8 || D > 15) throw new TypeError(`Invalid value for parameter "${Q}": ${Z}`);
                        Z = D
                    } else if (Q === "client_no_context_takeover" || Q === "server_no_context_takeover") {
                        if (Z !== !0) throw new TypeError(`Invalid value for parameter "${Q}": ${Z}`)
                    } else throw new Error(`Unknown parameter "${Q}"`);
                    B[Q] = Z
                })
            }), A
        }
        decompress(A, B, Q) {
            IO1.add((Z) => {
                this._decompress(A, B, (D, G) => {
                    Z(), Q(D, G)
                })
            })
        }
        compress(A, B, Q) {
            IO1.add((Z) => {
                this._compress(A, B, (D, G) => {
                    Z(), Q(D, G)
                })
            })
        }
        _decompress(A, B, Q) {
            let Z = this._isServer ? "client" : "server";
            if (!this._inflate) {
                let D = `${Z}_max_window_bits`,
                    G = typeof this.params[D] !== "number" ? c51.Z_DEFAULT_WINDOWBITS : this.params[D];
                this._inflate = c51.createInflateRaw({
                    ...this._options.zlibInflateOptions,
                    windowBits: G
                }), this._inflate[YO1] = this, this._inflate[KP] = 0, this._inflate[u_] = [], this._inflate.on("error", yn4), this._inflate.on("data", sN2)
            }
            if (this._inflate[xo] = Q, this._inflate.write(A), B) this._inflate.write(Sn4);
            this._inflate.flush(() => {
                let D = this._inflate[vo];
                if (D) {
                    this._inflate.close(), this._inflate = null, Q(D);
                    return
                }
                let G = iN2.concat(this._inflate[u_], this._inflate[KP]);
                if (this._inflate._readableState.endEmitted) this._inflate.close(), this._inflate = null;
                else if (this._inflate[KP] = 0, this._inflate[u_] = [], B && this.params[`${Z}_no_context_takeover`]) this._inflate.reset();
                Q(null, G)
            })
        }
        _compress(A, B, Q) {
            let Z = this._isServer ? "server" : "client";
            if (!this._deflate) {
                let D = `${Z}_max_window_bits`,
                    G = typeof this.params[D] !== "number" ? c51.Z_DEFAULT_WINDOWBITS : this.params[D];
                this._deflate = c51.createDeflateRaw({
                    ...this._options.zlibDeflateOptions,
                    windowBits: G
                }), this._deflate[KP] = 0, this._deflate[u_] = [], this._deflate.on("data", jn4)
            }
            this._deflate[xo] = Q, this._deflate.write(A), this._deflate.flush(c51.Z_SYNC_FLUSH, () => {
                if (!this._deflate) return;
                let D = iN2.concat(this._deflate[u_], this._deflate[KP]);
                if (B) D = new Pn4(D.buffer, D.byteOffset, D.length - 4);
                if (this._deflate[xo] = null, this._deflate[KP] = 0, this._deflate[u_] = [], B && this.params[`${Z}_no_context_takeover`]) this._deflate.reset();
                Q(null, D)
            })
        }
    }
    rN2.exports = aN2;

    function jn4(A) {
        this[u_].push(A), this[KP] += A.length
    }

    function sN2(A) {
        if (this[KP] += A.length, this[YO1]._maxPayload < 1 || this[KP] <= this[YO1]._maxPayload) {
            this[u_].push(A);
            return
        }
        this[vo] = new RangeError("Max payload size exceeded"), this[vo].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH", this[vo][nN2] = 1009, this.removeListener("data", sN2), this.reset()
    }

    function yn4(A) {
        if (this[YO1]._inflate = null, this[vo]) {
            this[xo](this[vo]);
            return
        }
        A[nN2] = 1007, this[xo](A)
    }
});