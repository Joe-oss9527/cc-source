var NSA = E((b45, qSA) => {
    var uyQ = wU1();
    qSA.exports = (A) => {
        return (B) => {
            return function Q(Z, D) {
                return B(Z, new uyQ({
                    ...Z,
                    retryOptions: {
                        ...A,
                        ...Z.retryOptions
                    }
                }, {
                    handler: D,
                    dispatch: B
                }))
            }
        }
    }
});