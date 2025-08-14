var Bn2 = E((ei2) => {
    Object.defineProperty(ei2, "__esModule", {
        value: !0
    });
    ei2.createRetryingTransport = void 0;
    var KW6 = 5,
        CW6 = 1000,
        HW6 = 5000,
        zW6 = 1.5,
        oi2 = 0.2;

    function EW6() {
        return Math.random() * (2 * oi2) - oi2
    }
    class ti2 {
        _transport;
        constructor(A) {
            this._transport = A
        }
        retry(A, B, Q) {
            return new Promise((Z, D) => {
                setTimeout(() => {
                    this._transport.send(A, B).then(Z, D)
                }, Q)
            })
        }
        async send(A, B) {
            let Q = Date.now() + B,
                Z = await this._transport.send(A, B),
                D = KW6,
                G = CW6;
            while (Z.status === "retryable" && D > 0) {
                D--;
                let F = Math.max(Math.min(G, HW6) + EW6(), 0);
                G = G * zW6;
                let I = Z.retryInMillis ?? F,
                    Y = Q - Date.now();
                if (I > Y) return Z;
                Z = await this.retry(A, Y, I)
            }
            return Z
        }
        shutdown() {
            return this._transport.shutdown()
        }
    }

    function UW6(A) {
        return new ti2(A.transport)
    }
    ei2.createRetryingTransport = UW6
});