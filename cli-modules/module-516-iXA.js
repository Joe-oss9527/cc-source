var iXA = E((lXA) => {
    Object.defineProperty(lXA, "__esModule", {
        value: !0
    });
    lXA.retryWrapper = void 0;
    var yIQ = (A, B, Q) => {
        return async () => {
            for (let Z = 0; Z < B; ++Z) try {
                return await A()
            } catch (D) {
                await new Promise((G) => setTimeout(G, Q))
            }
            return await A()
        }
    };
    lXA.retryWrapper = yIQ
});