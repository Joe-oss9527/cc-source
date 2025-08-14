var hyA = E((W65, fyA) => {
    var {
        createInflateRaw: UvQ,
        Z_DEFAULT_WINDOWBITS: wvQ
    } = W1("node:zlib"), {
        isValidClientWindowBits: $vQ
    } = M41(), qvQ = Buffer.from([0, 0, 255, 255]), Dw1 = Symbol("kBuffer"), Gw1 = Symbol("kLength");
    class byA {
        #A;
        #B = {};
        constructor(A) {
            this.#B.serverNoContextTakeover = A.has("server_no_context_takeover"), this.#B.serverMaxWindowBits = A.get("server_max_window_bits")
        }
        decompress(A, B, Q) {
            if (!this.#A) {
                let Z = wvQ;
                if (this.#B.serverMaxWindowBits) {
                    if (!$vQ(this.#B.serverMaxWindowBits)) {
                        Q(new Error("Invalid server_max_window_bits"));
                        return
                    }
                    Z = Number.parseInt(this.#B.serverMaxWindowBits)
                }
                this.#A = UvQ({
                    windowBits: Z
                }), this.#A[Dw1] = [], this.#A[Gw1] = 0, this.#A.on("data", (D) => {
                    this.#A[Dw1].push(D), this.#A[Gw1] += D.length
                }), this.#A.on("error", (D) => {
                    this.#A = null, Q(D)
                })
            }
            if (this.#A.write(A), B) this.#A.write(qvQ);
            this.#A.flush(() => {
                let Z = Buffer.concat(this.#A[Dw1], this.#A[Gw1]);
                this.#A[Dw1].length = 0, this.#A[Gw1] = 0, Q(null, Z)
            })
        }
    }
    fyA.exports = {
        PerMessageDeflate: byA
    }
});