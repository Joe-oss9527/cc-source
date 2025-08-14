var mg0 = E((ug0) => {
    var {
        _optionalChain: ul
    } = EA();
    Object.defineProperty(ug0, "__esModule", {
        value: !0
    });
    var t21 = EA(),
        gg0 = GV(),
        mX9 = rj();
    class IX1 {
        static __initStatic() {
            this.id = "GraphQL"
        }
        constructor() {
            this.name = IX1.id
        }
        loadDependency() {
            return this._module = this._module || t21.loadModule("graphql/execution/execute.js")
        }
        setupOnce(A, B) {
            if (mX9.shouldDisableAutoInstrumentation(B)) {
                gg0.DEBUG_BUILD && t21.logger.log("GraphQL Integration is skipped because of instrumenter configuration.");
                return
            }
            let Q = this.loadDependency();
            if (!Q) {
                gg0.DEBUG_BUILD && t21.logger.error("GraphQL Integration was unable to require graphql/execution package.");
                return
            }
            t21.fill(Q, "execute", function(Z) {
                return function(...D) {
                    let G = B().getScope(),
                        F = G.getSpan(),
                        I = ul([F, "optionalAccess", (W) => W.startChild, "call", (W) => W({
                            description: "execute",
                            op: "graphql.execute",
                            origin: "auto.graphql.graphql"
                        })]);
                    ul([G, "optionalAccess", (W) => W.setSpan, "call", (W) => W(I)]);
                    let Y = Z.call(this, ...D);
                    if (t21.isThenable(Y)) return Y.then((W) => {
                        return ul([I, "optionalAccess", (J) => J.end, "call", (J) => J()]), ul([G, "optionalAccess", (J) => J.setSpan, "call", (J) => J(F)]), W
                    });
                    return ul([I, "optionalAccess", (W) => W.end, "call", (W) => W()]), ul([G, "optionalAccess", (W) => W.setSpan, "call", (W) => W(F)]), Y
                }
            })
        }
    }
    IX1.__initStatic();
    ug0.GraphQL = IX1
});