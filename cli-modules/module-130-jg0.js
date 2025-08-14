var jg0 = E((Sg0) => {
    var {
        _optionalChain: hl
    } = EA();
    Object.defineProperty(Sg0, "__esModule", {
        value: !0
    });
    var gl = EA(),
        Gl1 = GV(),
        TX9 = rj();
    class ZX1 {
        static __initStatic() {
            this.id = "Postgres"
        }
        constructor(A = {}) {
            this.name = ZX1.id, this._usePgNative = !!A.usePgNative, this._module = A.module
        }
        loadDependency() {
            return this._module = this._module || gl.loadModule("pg")
        }
        setupOnce(A, B) {
            if (TX9.shouldDisableAutoInstrumentation(B)) {
                Gl1.DEBUG_BUILD && gl.logger.log("Postgres Integration is skipped because of instrumenter configuration.");
                return
            }
            let Q = this.loadDependency();
            if (!Q) {
                Gl1.DEBUG_BUILD && gl.logger.error("Postgres Integration was unable to require `pg` package.");
                return
            }
            let Z = this._usePgNative ? hl([Q, "access", (D) => D.native, "optionalAccess", (D) => D.Client]) : Q.Client;
            if (!Z) {
                Gl1.DEBUG_BUILD && gl.logger.error("Postgres Integration was unable to access 'pg-native' bindings.");
                return
            }
            gl.fill(Z.prototype, "query", function(D) {
                return function(G, F, I) {
                    let W = B().getScope().getSpan(),
                        J = {
                            "db.system": "postgresql"
                        };
                    try {
                        if (this.database) J["db.name"] = this.database;
                        if (this.host) J["server.address"] = this.host;
                        if (this.port) J["server.port"] = this.port;
                        if (this.user) J["db.user"] = this.user
                    } catch (K) {}
                    let X = hl([W, "optionalAccess", (K) => K.startChild, "call", (K) => K({
                        description: typeof G === "string" ? G : G.text,
                        op: "db",
                        origin: "auto.db.postgres",
                        data: J
                    })]);
                    if (typeof I === "function") return D.call(this, G, F, function(K, C) {
                        hl([X, "optionalAccess", (H) => H.end, "call", (H) => H()]), I(K, C)
                    });
                    if (typeof F === "function") return D.call(this, G, function(K, C) {
                        hl([X, "optionalAccess", (H) => H.end, "call", (H) => H()]), F(K, C)
                    });
                    let V = typeof F !== "undefined" ? D.call(this, G, F) : D.call(this, G);
                    if (gl.isThenable(V)) return V.then((K) => {
                        return hl([X, "optionalAccess", (C) => C.end, "call", (C) => C()]), K
                    });
                    return hl([X, "optionalAccess", (K) => K.end, "call", (K) => K()]), V
                }
            })
        }
    }
    ZX1.__initStatic();
    Sg0.Postgres = ZX1
});