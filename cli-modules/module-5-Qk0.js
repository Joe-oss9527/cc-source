var Qk0 = E((Ag8, Bk0) => {
    var ey0 = W1("path"),
        ItB = ry0(),
        YtB = ty0();

    function Ak0(A, B) {
        let Q = A.options.env || process.env,
            Z = process.cwd(),
            D = A.options.cwd != null,
            G = D && process.chdir !== void 0 && !process.chdir.disabled;
        if (G) try {
            process.chdir(A.options.cwd)
        } catch (I) {}
        let F;
        try {
            F = ItB.sync(A.command, {
                path: Q[YtB({
                    env: Q
                })],
                pathExt: B ? ey0.delimiter : void 0
            })
        } catch (I) {} finally {
            if (G) process.chdir(Z)
        }
        if (F) F = ey0.resolve(D ? A.options.cwd : "", F);
        return F
    }

    function WtB(A) {
        return Ak0(A) || Ak0(A, !0)
    }
    Bk0.exports = WtB
});