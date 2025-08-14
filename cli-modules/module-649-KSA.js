var KSA = E((k45, VSA) => {
    var {
        kClients: oh
    } = XZ(), TyQ = yn(), {
        kAgent: TA0,
        kMockAgentSet: MU1,
        kMockAgentGet: WSA,
        kDispatches: PA0,
        kIsMockActive: RU1,
        kNetConnect: th,
        kGetNetConnect: PyQ,
        kOptions: OU1,
        kFactory: TU1
    } = hn(), SyQ = MA0(), jyQ = OA0(), {
        matchValue: yyQ,
        buildMockOptions: kyQ
    } = J41(), {
        InvalidArgumentError: JSA,
        UndiciError: _yQ
    } = E5(), xyQ = yQ1(), vyQ = FSA(), byQ = YSA();
    class XSA extends xyQ {
        constructor(A) {
            super(A);
            if (this[th] = !0, this[RU1] = !0, A?.agent && typeof A.agent.dispatch !== "function") throw new JSA("Argument opts.agent must implement Agent");
            let B = A?.agent ? A.agent : new TyQ(A);
            this[TA0] = B, this[oh] = B[oh], this[OU1] = kyQ(A)
        }
        get(A) {
            let B = this[WSA](A);
            if (!B) B = this[TU1](A), this[MU1](A, B);
            return B
        }
        dispatch(A, B) {
            return this.get(A.origin), this[TA0].dispatch(A, B)
        }
        async close() {
            await this[TA0].close(), this[oh].clear()
        }
        deactivate() {
            this[RU1] = !1
        }
        activate() {
            this[RU1] = !0
        }
        enableNetConnect(A) {
            if (typeof A === "string" || typeof A === "function" || A instanceof RegExp)
                if (Array.isArray(this[th])) this[th].push(A);
                else this[th] = [A];
            else if (typeof A === "undefined") this[th] = !0;
            else throw new JSA("Unsupported matcher. Must be one of String|Function|RegExp.")
        }
        disableNetConnect() {
            this[th] = !1
        }
        get isMockActive() {
            return this[RU1]
        } [MU1](A, B) {
            this[oh].set(A, B)
        } [TU1](A) {
            let B = Object.assign({
                agent: this
            }, this[OU1]);
            return this[OU1] && this[OU1].connections === 1 ? new SyQ(A, B) : new jyQ(A, B)
        } [WSA](A) {
            let B = this[oh].get(A);
            if (B) return B;
            if (typeof A !== "string") {
                let Q = this[TU1]("http://localhost:9999");
                return this[MU1](A, Q), Q
            }
            for (let [Q, Z] of Array.from(this[oh]))
                if (Z && typeof Q !== "string" && yyQ(Q, A)) {
                    let D = this[TU1](A);
                    return this[MU1](A, D), D[PA0] = Z[PA0], D
                }
        } [PyQ]() {
            return this[th]
        }
        pendingInterceptors() {
            let A = this[oh];
            return Array.from(A.entries()).flatMap(([B, Q]) => Q[PA0].map((Z) => ({
                ...Z,
                origin: B
            }))).filter(({
                pending: B
            }) => B)
        }
        assertNoPendingInterceptors({
            pendingInterceptorsFormatter: A = new byQ
        } = {}) {
            let B = this.pendingInterceptors();
            if (B.length === 0) return;
            let Q = new vyQ("interceptor", "interceptors").pluralize(B.length);
            throw new _yQ(`
${Q.count} ${Q.noun} ${Q.is} pending:

${A.format(B)}
`.trim())
        }
    }
    VSA.exports = XSA
});