var J3A = E((Y3A) => {
    Object.defineProperty(Y3A, "__esModule", {
        value: !0
    });
    Y3A.retryWrapper = void 0;
    var g0Q = (A, B, Q) => {
        return async () => {
            for (let Z = 0; Z < B; ++Z) try {
                return await A()
            } catch (D) {
                await new Promise((G) => setTimeout(G, Q))
            }
            return await A()
        }
    };
    Y3A.retryWrapper = g0Q
});