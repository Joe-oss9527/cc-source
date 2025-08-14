var VLA = E((oK) => {
    var WLA = oK && oK.__createBinding || (Object.create ? function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            var D = Object.getOwnPropertyDescriptor(B, Q);
            if (!D || ("get" in D ? !B.__esModule : D.writable || D.configurable)) D = {
                enumerable: !0,
                get: function() {
                    return B[Q]
                }
            };
            Object.defineProperty(A, Z, D)
        } : function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            A[Z] = B[Q]
        }),
        ALQ = oK && oK.__setModuleDefault || (Object.create ? function(A, B) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: B
            })
        } : function(A, B) {
            A.default = B
        }),
        JLA = oK && oK.__importStar || function(A) {
            if (A && A.__esModule) return A;
            var B = {};
            if (A != null) {
                for (var Q in A)
                    if (Q !== "default" && Object.prototype.hasOwnProperty.call(A, Q)) WLA(B, A, Q)
            }
            return ALQ(B, A), B
        },
        BLQ = oK && oK.__exportStar || function(A, B) {
            for (var Q in A)
                if (Q !== "default" && !Object.prototype.hasOwnProperty.call(B, Q)) WLA(B, A, Q)
        };
    Object.defineProperty(oK, "__esModule", {
        value: !0
    });
    oK.Agent = void 0;
    var QLQ = JLA(W1("net")),
        YLA = JLA(W1("http")),
        ZLQ = W1("https");
    BLQ(ILA(), oK);
    var gN = Symbol("AgentBaseInternalState");
    class XLA extends YLA.Agent {
        constructor(A) {
            super(A);
            this[gN] = {}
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
        incrementSockets(A) {
            if (this.maxSockets === 1 / 0 && this.maxTotalSockets === 1 / 0) return null;
            if (!this.sockets[A]) this.sockets[A] = [];
            let B = new QLQ.Socket({
                writable: !1
            });
            return this.sockets[A].push(B), this.totalSocketCount++, B
        }
        decrementSockets(A, B) {
            if (!this.sockets[A] || B === null) return;
            let Q = this.sockets[A],
                Z = Q.indexOf(B);
            if (Z !== -1) {
                if (Q.splice(Z, 1), this.totalSocketCount--, Q.length === 0) delete this.sockets[A]
            }
        }
        getName(A) {
            if (typeof A.secureEndpoint === "boolean" ? A.secureEndpoint : this.isSecureEndpoint(A)) return ZLQ.Agent.prototype.getName.call(this, A);
            return super.getName(A)
        }
        createSocket(A, B, Q) {
            let Z = {
                    ...B,
                    secureEndpoint: this.isSecureEndpoint(B)
                },
                D = this.getName(Z),
                G = this.incrementSockets(D);
            Promise.resolve().then(() => this.connect(A, Z)).then((F) => {
                if (this.decrementSockets(D, G), F instanceof YLA.Agent) try {
                    return F.addRequest(A, Z)
                } catch (I) {
                    return Q(I)
                }
                this[gN].currentSocket = F, super.createSocket(A, B, Q)
            }, (F) => {
                this.decrementSockets(D, G), Q(F)
            })
        }
        createConnection() {
            let A = this[gN].currentSocket;
            if (this[gN].currentSocket = void 0, !A) throw new Error("No socket was returned in the `connect()` function");
            return A
        }
        get defaultPort() {
            return this[gN].defaultPort ?? (this.protocol === "https:" ? 443 : 80)
        }
        set defaultPort(A) {
            if (this[gN]) this[gN].defaultPort = A
        }
        get protocol() {
            return this[gN].protocol ?? (this.isSecureEndpoint() ? "https:" : "http:")
        }
        set protocol(A) {
            if (this[gN]) this[gN].protocol = A
        }
    }
    oK.Agent = XLA
});