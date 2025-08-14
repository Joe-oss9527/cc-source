var fa0 = E((va0, $V1) => {
    var rS9 = W1("tty"),
        wV1 = W1("util");
    va0.init = Zj9;
    va0.log = Aj9;
    va0.formatArgs = tS9;
    va0.save = Bj9;
    va0.load = Qj9;
    va0.useColors = oS9;
    va0.destroy = wV1.deprecate(() => {}, "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    va0.colors = [6, 2, 3, 4, 5, 1];
    try {
        let A = _a0();
        if (A && (A.stderr || A).level >= 2) va0.colors = [20, 21, 26, 27, 32, 33, 38, 39, 40, 41, 42, 43, 44, 45, 56, 57, 62, 63, 68, 69, 74, 75, 76, 77, 78, 79, 80, 81, 92, 93, 98, 99, 112, 113, 128, 129, 134, 135, 148, 149, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 178, 179, 184, 185, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 214, 215, 220, 221]
    } catch (A) {}
    va0.inspectOpts = Object.keys(process.env).filter((A) => {
        return /^debug_/i.test(A)
    }).reduce((A, B) => {
        let Q = B.substring(6).toLowerCase().replace(/_([a-z])/g, (D, G) => {
                return G.toUpperCase()
            }),
            Z = process.env[B];
        if (/^(yes|on|true|enabled)$/i.test(Z)) Z = !0;
        else if (/^(no|off|false|disabled)$/i.test(Z)) Z = !1;
        else if (Z === "null") Z = null;
        else Z = Number(Z);
        return A[Q] = Z, A
    }, {});

    function oS9() {
        return "colors" in va0.inspectOpts ? Boolean(va0.inspectOpts.colors) : rS9.isatty(process.stderr.fd)
    }

    function tS9(A) {
        let {
            namespace: B,
            useColors: Q
        } = this;
        if (Q) {
            let Z = this.color,
                D = "\x1B[3" + (Z < 8 ? Z : "8;5;" + Z),
                G = `  ${D};1m${B} \x1B[0m`;
            A[0] = G + A[0].split(`
`).join(`
` + G), A.push(D + "m+" + $V1.exports.humanize(this.diff) + "\x1B[0m")
        } else A[0] = eS9() + B + " " + A[0]
    }

    function eS9() {
        if (va0.inspectOpts.hideDate) return "";
        return new Date().toISOString() + " "
    }

    function Aj9(...A) {
        return process.stderr.write(wV1.formatWithOptions(va0.inspectOpts, ...A) + `
`)
    }

    function Bj9(A) {
        if (A) process.env.DEBUG = A;
        else delete process.env.DEBUG
    }

    function Qj9() {
        return process.env.DEBUG
    }

    function Zj9(A) {
        A.inspectOpts = {};
        let B = Object.keys(va0.inspectOpts);
        for (let Q = 0; Q < B.length; Q++) A.inspectOpts[B[Q]] = va0.inspectOpts[B[Q]]
    }
    $V1.exports = pp1()(va0);
    var {
        formatters: xa0
    } = $V1.exports;
    xa0.o = function(A) {
        return this.inspectOpts.colors = this.useColors, wV1.inspect(A, this.inspectOpts).split(`
`).map((B) => B.trim()).join(" ")
    };
    xa0.O = function(A) {
        return this.inspectOpts.colors = this.useColors, wV1.inspect(A, this.inspectOpts)
    }
});