var QkA = E((X65, BkA) => {
    var {
        WebsocketFrameSend: yvQ
    } = Bw1(), {
        opcodes: oyA,
        sendHints: en
    } = Dg(), kvQ = m00(), tyA = Buffer[Symbol.species];
    class AkA {
        #A = new kvQ;
        #B = !1;
        #Q;
        constructor(A) {
            this.#Q = A
        }
        add(A, B, Q) {
            if (Q !== en.blob) {
                let D = eyA(A, Q);
                if (!this.#B) this.#Q.write(D, B);
                else {
                    let G = {
                        promise: null,
                        callback: B,
                        frame: D
                    };
                    this.#A.push(G)
                }
                return
            }
            let Z = {
                promise: A.arrayBuffer().then((D) => {
                    Z.promise = null, Z.frame = eyA(D, Q)
                }),
                callback: B,
                frame: null
            };
            if (this.#A.push(Z), !this.#B) this.#Z()
        }
        async #Z() {
            this.#B = !0;
            let A = this.#A;
            while (!A.isEmpty()) {
                let B = A.shift();
                if (B.promise !== null) await B.promise;
                this.#Q.write(B.frame, B.callback), B.callback = B.frame = null
            }
            this.#B = !1
        }
    }

    function eyA(A, B) {
        return new yvQ(_vQ(A, B)).createFrame(B === en.string ? oyA.TEXT : oyA.BINARY)
    }

    function _vQ(A, B) {
        switch (B) {
            case en.string:
                return Buffer.from(A);
            case en.arrayBuffer:
            case en.blob:
                return new tyA(A);
            case en.typedArray:
                return new tyA(A.buffer, A.byteOffset, A.byteLength)
        }
    }
    BkA.exports = {
        SendQueue: AkA
    }
});