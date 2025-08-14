var kg0 = E((yg0) => {
    var {
        _optionalChain: SX9
    } = EA();
    Object.defineProperty(yg0, "__esModule", {
        value: !0
    });
    var r21 = EA(),
        Fl1 = GV(),
        jX9 = rj();
    class DX1 {
        static __initStatic() {
            this.id = "Mysql"
        }
        constructor() {
            this.name = DX1.id
        }
        loadDependency() {
            return this._module = this._module || r21.loadModule("mysql/lib/Connection.js")
        }
        setupOnce(A, B) {
            if (jX9.shouldDisableAutoInstrumentation(B)) {
                Fl1.DEBUG_BUILD && r21.logger.log("Mysql Integration is skipped because of instrumenter configuration.");
                return
            }
            let Q = this.loadDependency();
            if (!Q) {
                Fl1.DEBUG_BUILD && r21.logger.error("Mysql Integration was unable to require `mysql` package.");
                return
            }
            let Z = void 0;
            try {
                Q.prototype.connect = new Proxy(Q.prototype.connect, {
                    apply(F, I, Y) {
                        if (!Z) Z = I.config;
                        return F.apply(I, Y)
                    }
                })
            } catch (F) {
                Fl1.DEBUG_BUILD && r21.logger.error("Mysql Integration was unable to instrument `mysql` config.")
            }

            function D() {
                if (!Z) return {};
                return {
                    "server.address": Z.host,
                    "server.port": Z.port,
                    "db.user": Z.user
                }
            }

            function G(F) {
                if (!F) return;
                let I = D();
                Object.keys(I).forEach((Y) => {
                    F.setAttribute(Y, I[Y])
                }), F.end()
            }
            r21.fill(Q, "createQuery", function(F) {
                return function(I, Y, W) {
                    let X = B().getScope().getSpan(),
                        V = SX9([X, "optionalAccess", (C) => C.startChild, "call", (C) => C({
                            description: typeof I === "string" ? I : I.sql,
                            op: "db",
                            origin: "auto.db.mysql",
                            data: {
                                "db.system": "mysql"
                            }
                        })]);
                    if (typeof W === "function") return F.call(this, I, Y, function(C, H, z) {
                        G(V), W(C, H, z)
                    });
                    if (typeof Y === "function") return F.call(this, I, function(C, H, z) {
                        G(V), Y(C, H, z)
                    });
                    let K = F.call(this, I, Y);
                    return K.on("end", () => {
                        G(V)
                    }), K
                }
            })
        }
    }
    DX1.__initStatic();
    yg0.Mysql = DX1
});