var dV2 = E((uV2) => {
    Object.defineProperty(uV2, "__esModule", {
        value: !0
    });
    uV2.retryWrapper = void 0;
    var Fv4 = (A, B, Q) => {
        return async () => {
            for (let Z = 0; Z < B; ++Z) try {
                return await A()
            } catch (D) {
                await new Promise((G) => setTimeout(G, Q))
            }
            return await A()
        }
    };
    uV2.retryWrapper = Fv4
});