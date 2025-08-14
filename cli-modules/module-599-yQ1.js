var yQ1 = E((hQ5, UMA) => {
    var zMQ = W1("node:events");
    class i10 extends zMQ {
        dispatch() {
            throw new Error("not implemented")
        }
        close() {
            throw new Error("not implemented")
        }
        destroy() {
            throw new Error("not implemented")
        }
        compose(...A) {
            let B = Array.isArray(A[0]) ? A[0] : A,
                Q = this.dispatch.bind(this);
            for (let Z of B) {
                if (Z == null) continue;
                if (typeof Z !== "function") throw new TypeError(`invalid interceptor, expected function received ${typeof Z}`);
                if (Q = Z(Q), Q == null || typeof Q !== "function" || Q.length !== 2) throw new TypeError("invalid interceptor")
            }
            return new EMA(this, Q)
        }
    }
    class EMA extends i10 {
        #A = null;
        #B = null;
        constructor(A, B) {
            super();
            this.#A = A, this.#B = B
        }
        dispatch(...A) {
            this.#B(...A)
        }
        close(...A) {
            return this.#A.close(...A)
        }
        destroy(...A) {
            return this.#A.destroy(...A)
        }
    }
    UMA.exports = i10
});