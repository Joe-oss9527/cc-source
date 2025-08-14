var MB2 = E((NB2) => {
    Object.defineProperty(NB2, "__esModule", {
        value: !0
    });
    NB2.retryWrapper = void 0;
    var TX4 = (A, B, Q) => {
        return async () => {
            for (let Z = 0; Z < B; ++Z) try {
                return await A()
            } catch (D) {
                await new Promise((G) => setTimeout(G, Q))
            }
            return await A()
        }
    };
    NB2.retryWrapper = TX4
});