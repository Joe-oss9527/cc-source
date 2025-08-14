var _a0 = E((Yn8, ka0) => {
    var iS9 = W1("os"),
        ya0 = W1("tty"),
        tH = yB1(),
        {
            env: II
        } = process,
        UV1;
    if (tH("no-color") || tH("no-colors") || tH("color=false") || tH("color=never")) UV1 = 0;
    else if (tH("color") || tH("colors") || tH("color=true") || tH("color=always")) UV1 = 1;

    function nS9() {
        if ("FORCE_COLOR" in II) {
            if (II.FORCE_COLOR === "true") return 1;
            if (II.FORCE_COLOR === "false") return 0;
            return II.FORCE_COLOR.length === 0 ? 1 : Math.min(Number.parseInt(II.FORCE_COLOR, 10), 3)
        }
    }

    function aS9(A) {
        if (A === 0) return !1;
        return {
            level: A,
            hasBasic: !0,
            has256: A >= 2,
            has16m: A >= 3
        }
    }

    function sS9(A, {
        streamIsTTY: B,
        sniffFlags: Q = !0
    } = {}) {
        let Z = nS9();
        if (Z !== void 0) UV1 = Z;
        let D = Q ? UV1 : Z;
        if (D === 0) return 0;
        if (Q) {
            if (tH("color=16m") || tH("color=full") || tH("color=truecolor")) return 3;
            if (tH("color=256")) return 2
        }
        if (A && !B && D === void 0) return 0;
        let G = D || 0;
        if (II.TERM === "dumb") return G;
        if (process.platform === "win32") {
            let F = iS9.release().split(".");
            if (Number(F[0]) >= 10 && Number(F[2]) >= 10586) return Number(F[2]) >= 14931 ? 3 : 2;
            return 1
        }
        if ("CI" in II) {
            if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE", "DRONE"].some((F) => (F in II)) || II.CI_NAME === "codeship") return 1;
            return G
        }
        if ("TEAMCITY_VERSION" in II) return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(II.TEAMCITY_VERSION) ? 1 : 0;
        if (II.COLORTERM === "truecolor") return 3;
        if ("TERM_PROGRAM" in II) {
            let F = Number.parseInt((II.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
            switch (II.TERM_PROGRAM) {
                case "iTerm.app":
                    return F >= 3 ? 3 : 2;
                case "Apple_Terminal":
                    return 2
            }
        }
        if (/-256(color)?$/i.test(II.TERM)) return 2;
        if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(II.TERM)) return 1;
        if ("COLORTERM" in II) return 1;
        return G
    }

    function ip1(A, B = {}) {
        let Q = sS9(A, {
            streamIsTTY: A && A.isTTY,
            ...B
        });
        return aS9(Q)
    }
    ka0.exports = {
        supportsColor: ip1,
        stdout: ip1({
            isTTY: ya0.isatty(1)
        }),
        stderr: ip1({
            isTTY: ya0.isatty(2)
        })
    }
});