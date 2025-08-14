var rp = E((c4A) => {
    Object.defineProperty(c4A, "__esModule", {
        value: !0
    });
    c4A.getHomeDir = void 0;
    var Ss9 = W1("os"),
        js9 = W1("path"),
        pa1 = {},
        ys9 = () => {
            if (process && process.geteuid) return `${process.geteuid()}`;
            return "DEFAULT"
        },
        ks9 = () => {
            let {
                HOME: A,
                USERPROFILE: B,
                HOMEPATH: Q,
                HOMEDRIVE: Z = `C:${js9.sep}`
            } = process.env;
            if (A) return A;
            if (B) return B;
            if (Q) return `${Z}${Q}`;
            let D = ys9();
            if (!pa1[D]) pa1[D] = Ss9.homedir();
            return pa1[D]
        };
    c4A.getHomeDir = ks9
});