var Em0 = E((zm0, YB1) => {
    Object.defineProperty(zm0, "__esModule", {
        value: !0
    });
    var Hm0 = jQ(),
        il = EA();

    function oC9() {
        let A = Hm0.getMainCarrier();
        if (!A.__SENTRY__) return;
        let B = {
                mongodb() {
                    return new(il.dynamicRequire(YB1, "./node/integrations/mongo")).Mongo
                },
                mongoose() {
                    return new(il.dynamicRequire(YB1, "./node/integrations/mongo")).Mongo
                },
                mysql() {
                    return new(il.dynamicRequire(YB1, "./node/integrations/mysql")).Mysql
                },
                pg() {
                    return new(il.dynamicRequire(YB1, "./node/integrations/postgres")).Postgres
                }
            },
            Q = Object.keys(B).filter((Z) => !!il.loadModule(Z)).map((Z) => {
                try {
                    return B[Z]()
                } catch (D) {
                    return
                }
            }).filter((Z) => Z);
        if (Q.length > 0) A.__SENTRY__.integrations = [...A.__SENTRY__.integrations || [], ...Q]
    }

    function tC9() {
        if (Hm0.addTracingExtensions(), il.isNodeEnv()) oC9()
    }
    zm0.addExtensionMethods = tC9
});