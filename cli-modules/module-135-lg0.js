var lg0 = E((cg0) => {
    var {
        _optionalChain: Yl1
    } = EA();
    Object.defineProperty(cg0, "__esModule", {
        value: !0
    });
    var bW = EA(),
        YX1 = GV(),
        cX9 = rj();
    class WX1 {
        static __initStatic() {
            this.id = "Apollo"
        }
        constructor(A = {
            useNestjs: !1
        }) {
            this.name = WX1.id, this._useNest = !!A.useNestjs
        }
        loadDependency() {
            if (this._useNest) this._module = this._module || bW.loadModule("@nestjs/graphql");
            else this._module = this._module || bW.loadModule("apollo-server-core");
            return this._module
        }
        setupOnce(A, B) {
            if (cX9.shouldDisableAutoInstrumentation(B)) {
                YX1.DEBUG_BUILD && bW.logger.log("Apollo Integration is skipped because of instrumenter configuration.");
                return
            }
            if (this._useNest) {
                let Q = this.loadDependency();
                if (!Q) {
                    YX1.DEBUG_BUILD && bW.logger.error("Apollo-NestJS Integration was unable to require @nestjs/graphql package.");
                    return
                }
                bW.fill(Q.GraphQLFactory.prototype, "mergeWithSchema", function(Z) {
                    return function(...D) {
                        return bW.fill(this.resolversExplorerService, "explore", function(G) {
                            return function() {
                                let F = bW.arrayify(G.call(this));
                                return dg0(F, B)
                            }
                        }), Z.call(this, ...D)
                    }
                })
            } else {
                let Q = this.loadDependency();
                if (!Q) {
                    YX1.DEBUG_BUILD && bW.logger.error("Apollo Integration was unable to require apollo-server-core package.");
                    return
                }
                bW.fill(Q.ApolloServerBase.prototype, "constructSchema", function(Z) {
                    return function() {
                        if (!this.config.resolvers) {
                            if (YX1.DEBUG_BUILD) {
                                if (this.config.schema) bW.logger.warn("Apollo integration is not able to trace `ApolloServer` instances constructed via `schema` property.If you are using NestJS with Apollo, please use `Sentry.Integrations.Apollo({ useNestjs: true })` instead."), bW.logger.warn();
                                else if (this.config.modules) bW.logger.warn("Apollo integration is not able to trace `ApolloServer` instances constructed via `modules` property.");
                                bW.logger.error("Skipping tracing as no resolvers found on the `ApolloServer` instance.")
                            }
                            return Z.call(this)
                        }
                        let D = bW.arrayify(this.config.resolvers);
                        return this.config.resolvers = dg0(D, B), Z.call(this)
                    }
                })
            }
        }
    }
    WX1.__initStatic();

    function dg0(A, B) {
        return A.map((Q) => {
            return Object.keys(Q).forEach((Z) => {
                Object.keys(Q[Z]).forEach((D) => {
                    if (typeof Q[Z][D] !== "function") return;
                    lX9(Q, Z, D, B)
                })
            }), Q
        })
    }

    function lX9(A, B, Q, Z) {
        bW.fill(A[B], Q, function(D) {
            return function(...G) {
                let I = Z().getScope().getSpan(),
                    Y = Yl1([I, "optionalAccess", (J) => J.startChild, "call", (J) => J({
                        description: `${B}.${Q}`,
                        op: "graphql.resolve",
                        origin: "auto.graphql.apollo"
                    })]),
                    W = D.call(this, ...G);
                if (bW.isThenable(W)) return W.then((J) => {
                    return Yl1([Y, "optionalAccess", (X) => X.end, "call", (X) => X()]), J
                });
                return Yl1([Y, "optionalAccess", (J) => J.end, "call", (J) => J()]), W
            }
        })
    }
    cg0.Apollo = WX1
});