var eUB = E((oUB) => {
    Object.defineProperty(oUB, "__esModule", {
        value: !0
    });
    oUB.Colours = void 0;
    class d4 {
        static isEnabled(A) {
            return A.isTTY && (typeof A.getColorDepth === "function" ? A.getColorDepth() > 2 : !0)
        }
        static refresh() {
            if (d4.enabled = d4.isEnabled(process.stderr), !this.enabled) d4.reset = "", d4.bright = "", d4.dim = "", d4.red = "", d4.green = "", d4.yellow = "", d4.blue = "", d4.magenta = "", d4.cyan = "", d4.white = "", d4.grey = "";
            else d4.reset = "\x1B[0m", d4.bright = "\x1B[1m", d4.dim = "\x1B[2m", d4.red = "\x1B[31m", d4.green = "\x1B[32m", d4.yellow = "\x1B[33m", d4.blue = "\x1B[34m", d4.magenta = "\x1B[35m", d4.cyan = "\x1B[36m", d4.white = "\x1B[37m", d4.grey = "\x1B[90m"
        }
    }
    oUB.Colours = d4;
    d4.enabled = !1;
    d4.reset = "";
    d4.bright = "";
    d4.dim = "";
    d4.red = "";
    d4.green = "";
    d4.yellow = "";
    d4.blue = "";
    d4.magenta = "";
    d4.cyan = "";
    d4.white = "";
    d4.grey = "";
    d4.refresh()
});