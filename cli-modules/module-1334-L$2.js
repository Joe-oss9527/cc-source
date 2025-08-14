var L$2 = E((q$2) => {
    Object.defineProperty(q$2, "__esModule", {
        value: !0
    });
    q$2.fromTemporaryCredentials = void 0;
    var Gp4 = H4(),
        Fp4 = FZ(),
        Ip4 = EG0(),
        Yp4 = $$2(),
        Wp4 = (A) => {
            return Yp4.fromTemporaryCredentials(A, Ip4.fromNodeProviderChain, async ({
                profile: B = process.env.AWS_PROFILE
            }) => Fp4.loadConfig({
                environmentVariableSelector: (Q) => Q.AWS_REGION,
                configFileSelector: (Q) => {
                    return Q.region
                },
                default: () => {
                    return
                }
            }, {
                ...Gp4.NODE_REGION_CONFIG_FILE_OPTIONS,
                profile: B
            })())
        };
    q$2.fromTemporaryCredentials = Wp4
});