var u1A = E((h1A) => {
    Object.defineProperty(h1A, "__esModule", {
        value: !0
    });
    h1A.headStream = void 0;
    var ef9 = W1("stream"),
        Ah9 = b1A(),
        Bh9 = Cy(),
        Qh9 = (A, B) => {
            if (Bh9.isReadableStream(A)) return Ah9.headStream(A, B);
            return new Promise((Q, Z) => {
                let D = new f1A;
                D.limit = B, A.pipe(D), A.on("error", (G) => {
                    D.end(), Z(G)
                }), D.on("error", Z), D.on("finish", function() {
                    let G = new Uint8Array(Buffer.concat(this.buffers));
                    Q(G)
                })
            })
        };
    h1A.headStream = Qh9;
    class f1A extends ef9.Writable {
        constructor() {
            super(...arguments);
            this.buffers = [], this.limit = 1 / 0, this.bytesBuffered = 0
        }
        _write(A, B, Q) {
            var Z;
            if (this.buffers.push(A), this.bytesBuffered += (Z = A.byteLength) !== null && Z !== void 0 ? Z : 0, this.bytesBuffered >= this.limit) {
                let D = this.bytesBuffered - this.limit,
                    G = this.buffers[this.buffers.length - 1];
                this.buffers[this.buffers.length - 1] = G.subarray(0, G.byteLength - D), this.emit("finish")
            }
            Q()
        }
    }
});