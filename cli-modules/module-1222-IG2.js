var IG2 = E((GG2) => {
    Object.defineProperty(GG2, "__esModule", {
        value: !0
    });
    GG2.retryWrapper = void 0;
    var AR4 = (A, B, Q) => {
        return async () => {
            for (let Z = 0; Z < B; ++Z) try {
                return await A()
            } catch (D) {
                await new Promise((G) => setTimeout(G, Q))
            }
            return await A()
        }
    };
    GG2.retryWrapper = AR4
});