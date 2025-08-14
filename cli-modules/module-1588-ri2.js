var ri2 = E((ai2) => {
    Object.defineProperty(ai2, "__esModule", {
        value: !0
    });
    ai2.createHttpExporterTransport = void 0;
    class ni2 {
        _parameters;
        _utils = null;
        constructor(A) {
            this._parameters = A
        }
        async send(A, B) {
            let {
                agent: Q,
                send: Z
            } = this._loadUtils();
            return new Promise((D) => {
                Z(this._parameters, Q, A, (G) => {
                    D(G)
                }, B)
            })
        }
        shutdown() {}
        _loadUtils() {
            let A = this._utils;
            if (A === null) {
                let {
                    sendWithHttp: B,
                    createHttpAgent: Q
                } = ii2();
                A = this._utils = {
                    agent: Q(this._parameters.url, this._parameters.agentOptions),
                    send: B
                }
            }
            return A
        }
    }

    function VW6(A) {
        return new ni2(A)
    }
    ai2.createHttpExporterTransport = VW6
});