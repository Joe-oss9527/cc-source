var ig0 = E((pg0, tj) => {
    Object.defineProperty(pg0, "__esModule", {
        value: !0
    });
    var xf = EA(),
        iX9 = [() => {
            return new(xf.dynamicRequire(tj, "./apollo")).Apollo
        }, () => {
            return new(xf.dynamicRequire(tj, "./apollo")).Apollo({
                useNestjs: !0
            })
        }, () => {
            return new(xf.dynamicRequire(tj, "./graphql")).GraphQL
        }, () => {
            return new(xf.dynamicRequire(tj, "./mongo")).Mongo
        }, () => {
            return new(xf.dynamicRequire(tj, "./mongo")).Mongo({
                mongoose: !0
            })
        }, () => {
            return new(xf.dynamicRequire(tj, "./mysql")).Mysql
        }, () => {
            return new(xf.dynamicRequire(tj, "./postgres")).Postgres
        }];
    pg0.lazyLoadedNodePerformanceMonitoringIntegrations = iX9
});