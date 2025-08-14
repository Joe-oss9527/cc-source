var OA0 = E((S45, DSA) => {
    var {
        promisify: HyQ
    } = W1("node:util"), zyQ = jn(), {
        buildMockDispatch: EyQ
    } = J41(), {
        kDispatches: oPA,
        kMockAgent: tPA,
        kClose: ePA,
        kOriginalClose: ASA,
        kOrigin: BSA,
        kOriginalDispatch: UyQ,
        kConnected: RA0
    } = hn(), {
        MockInterceptor: wyQ
    } = NA0(), QSA = XZ(), {
        InvalidArgumentError: $yQ
    } = E5();
    class ZSA extends zyQ {
        constructor(A, B) {
            super(A, B);
            if (!B || !B.agent || typeof B.agent.dispatch !== "function") throw new $yQ("Argument opts.agent must implement Agent");
            this[tPA] = B.agent, this[BSA] = A, this[oPA] = [], this[RA0] = 1, this[UyQ] = this.dispatch, this[ASA] = this.close.bind(this), this.dispatch = EyQ.call(this), this.close = this[ePA]
        }
        get[QSA.kConnected]() {
            return this[RA0]
        }
        intercept(A) {
            return new wyQ(A, this[oPA])
        }
        async [ePA]() {
            await HyQ(this[ASA])(), this[RA0] = 0, this[tPA][QSA.kClients].delete(this[BSA])
        }
    }
    DSA.exports = ZSA
});