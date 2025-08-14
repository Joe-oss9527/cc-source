var RSA = E((f45, MSA) => {
    var myQ = e4(),
        {
            InvalidArgumentError: dyQ,
            RequestAbortedError: cyQ
        } = E5(),
        lyQ = SU1();
    class LSA extends lyQ {
        #A = 1048576;
        #B = null;
        #Q = !1;
        #Z = !1;
        #D = 0;
        #Y = null;
        #G = null;
        constructor({
            maxSize: A
        }, B) {
            super(B);
            if (A != null && (!Number.isFinite(A) || A < 1)) throw new dyQ("maxSize must be a number greater than 0");
            this.#A = A ?? this.#A, this.#G = B
        }
        onConnect(A) {
            this.#B = A, this.#G.onConnect(this.#J.bind(this))
        }
        #J(A) {
            this.#Z = !0, this.#Y = A
        }
        onHeaders(A, B, Q, Z) {
            let G = myQ.parseHeaders(B)["content-length"];
            if (G != null && G > this.#A) throw new cyQ(`Response size (${G}) larger than maxSize (${this.#A})`);
            if (this.#Z) return !0;
            return this.#G.onHeaders(A, B, Q, Z)
        }
        onError(A) {
            if (this.#Q) return;
            A = this.#Y ?? A, this.#G.onError(A)
        }
        onData(A) {
            if (this.#D = this.#D + A.length, this.#D >= this.#A)
                if (this.#Q = !0, this.#Z) this.#G.onError(this.#Y);
                else this.#G.onComplete([]);
            return !0
        }
        onComplete(A) {
            if (this.#Q) return;
            if (this.#Z) {
                this.#G.onError(this.reason);
                return
            }
            this.#G.onComplete(A)
        }
    }

    function pyQ({
        maxSize: A
    } = {
        maxSize: 1048576
    }) {
        return (B) => {
            return function Q(Z, D) {
                let {
                    dumpMaxSize: G = A
                } = Z, F = new LSA({
                    maxSize: G
                }, D);
                return B(Z, F)
            }
        }
    }
    MSA.exports = pyQ
});