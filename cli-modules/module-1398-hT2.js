var hT2 = E((bT2) => {
    Object.defineProperty(bT2, "__esModule", {
        value: !0
    });
    bT2.validateValue = bT2.validateKey = void 0;
    var yI0 = "[_0-9a-z-*/]",
        bt4 = `[a-z]${yI0}{0,255}`,
        ft4 = `[a-z0-9]${yI0}{0,240}@[a-z]${yI0}{0,13}`,
        ht4 = new RegExp(`^(?:${bt4}|${ft4})$`),
        gt4 = /^[ -~]{0,255}[!-~]$/,
        ut4 = /,|=/;

    function mt4(A) {
        return ht4.test(A)
    }
    bT2.validateKey = mt4;

    function dt4(A) {
        return gt4.test(A) && !ut4.test(A)
    }
    bT2.validateValue = dt4
});