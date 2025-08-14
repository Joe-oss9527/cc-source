var Zg2 = E((Bg2) => {
    Object.defineProperty(Bg2, "__esModule", {
        value: !0
    });
    Bg2.validateValue = Bg2.validateKey = void 0;
    var qY0 = "[_0-9a-z-*/]",
        g76 = `[a-z]${qY0}{0,255}`,
        u76 = `[a-z0-9]${qY0}{0,240}@[a-z]${qY0}{0,13}`,
        m76 = new RegExp(`^(?:${g76}|${u76})$`),
        d76 = /^[ -~]{0,255}[!-~]$/,
        c76 = /,|=/;

    function l76(A) {
        return m76.test(A)
    }
    Bg2.validateKey = l76;

    function p76(A) {
        return d76.test(A) && !c76.test(A)
    }
    Bg2.validateValue = p76
});