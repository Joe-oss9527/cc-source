var MA0 = E((P45, rPA) => {
    var {
        promisify: WyQ
    } = W1("node:util"), JyQ = tQ1(), {
        buildMockDispatch: XyQ
    } = J41(), {
        kDispatches: cPA,
        kMockAgent: lPA,
        kClose: pPA,
        kOriginalClose: iPA,
        kOrigin: nPA,
        kOriginalDispatch: VyQ,
        kConnected: LA0
    } = hn(), {
        MockInterceptor: KyQ
    } = NA0(), aPA = XZ(), {
        InvalidArgumentError: CyQ
    } = E5();
    class sPA extends JyQ {
        constructor(A, B) {
            super(A, B);
            if (!B || !B.agent || typeof B.agent.dispatch !== "function") throw new CyQ("Argument opts.agent must implement Agent");
            this[lPA] = B.agent, this[nPA] = A, this[cPA] = [], this[LA0] = 1, this[VyQ] = this.dispatch, this[iPA] = this.close.bind(this), this.dispatch = XyQ.call(this), this.close = this[pPA]
        }
        get[aPA.kConnected]() {
            return this[LA0]
        }
        intercept(A) {
            return new KyQ(A, this[cPA])
        }
        async [pPA]() {
            await WyQ(this[iPA])(), this[LA0] = 0, this[lPA][aPA.kClients].delete(this[nPA])
        }
    }
    rPA.exports = sPA
});