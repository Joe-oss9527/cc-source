var km0 = E((ym0) => {
    var {
        _nullishCoalesce: Pm0
    } = EA();
    Object.defineProperty(ym0, "__esModule", {
        value: !0
    });
    var Sm0 = W1("http");
    W1("https");
    var FN = Symbol("AgentBaseInternalState");
    class jm0 extends Sm0.Agent {
        constructor(A) {
            super(A);
            this[FN] = {}
        }
        isSecureEndpoint(A) {
            if (A) {
                if (typeof A.secureEndpoint === "boolean") return A.secureEndpoint;
                if (typeof A.protocol === "string") return A.protocol === "https:"
            }
            let {
                stack: B
            } = new Error;
            if (typeof B !== "string") return !1;
            return B.split(`
`).some((Q) => Q.indexOf("(https.js:") !== -1 || Q.indexOf("node:https:") !== -1)
        }
        createSocket(A, B, Q) {
            let Z = {
                ...B,
                secureEndpoint: this.isSecureEndpoint(B)
            };
            Promise.resolve().then(() => this.connect(A, Z)).then((D) => {
                if (D instanceof Sm0.Agent) return D.addRequest(A, Z);
                this[FN].currentSocket = D, super.createSocket(A, B, Q)
            }, Q)
        }
        createConnection() {
            let A = this[FN].currentSocket;
            if (this[FN].currentSocket = void 0, !A) throw new Error("No socket was returned in the `connect()` function");
            return A
        }
        get defaultPort() {
            return Pm0(this[FN].defaultPort, () => this.protocol === "https:" ? 443 : 80)
        }
        set defaultPort(A) {
            if (this[FN]) this[FN].defaultPort = A
        }
        get protocol() {
            return Pm0(this[FN].protocol, () => this.isSecureEndpoint() ? "https:" : "http:")
        }
        set protocol(A) {
            if (this[FN]) this[FN].protocol = A
        }
    }
    ym0.Agent = jm0
});