var y2B = E((Pp5, j2B) => {
    var wL6 = W1("os"),
        S2B = W1("tty"),
        SE = yB1(),
        {
            env: LI
        } = process,
        Nx;
    if (SE("no-color") || SE("no-colors") || SE("color=false") || SE("color=never")) Nx = 0;
    else if (SE("color") || SE("colors") || SE("color=true") || SE("color=always")) Nx = 1;
    if ("FORCE_COLOR" in LI)
        if (LI.FORCE_COLOR === "true") Nx = 1;
        else if (LI.FORCE_COLOR === "false") Nx = 0;
    else Nx = LI.FORCE_COLOR.length === 0 ? 1 : Math.min(parseInt(LI.FORCE_COLOR, 10), 3);

    function pV0(A) {
        if (A === 0) return !1;
        return {
            level: A,
            hasBasic: !0,
            has256: A >= 2,
            has16m: A >= 3
        }
    }

    function iV0(A, B) {
        if (Nx === 0) return 0;
        if (SE("color=16m") || SE("color=full") || SE("color=truecolor")) return 3;
        if (SE("color=256")) return 2;
        if (A && !B && Nx === void 0) return 0;
        let Q = Nx || 0;
        if (LI.TERM === "dumb") return Q;
        if (process.platform === "win32") {
            let Z = wL6.release().split(".");
            if (Number(Z[0]) >= 10 && Number(Z[2]) >= 10586) return Number(Z[2]) >= 14931 ? 3 : 2;
            return 1
        }
        if ("CI" in LI) {
            if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE"].some((Z) => (Z in LI)) || LI.CI_NAME === "codeship") return 1;
            return Q
        }
        if ("TEAMCITY_VERSION" in LI) return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(LI.TEAMCITY_VERSION) ? 1 : 0;
        if (LI.COLORTERM === "truecolor") return 3;
        if ("TERM_PROGRAM" in LI) {
            let Z = parseInt((LI.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
            switch (LI.TERM_PROGRAM) {
                case "iTerm.app":
                    return Z >= 3 ? 3 : 2;
                case "Apple_Terminal":
                    return 2
            }
        }
        if (/-256(color)?$/i.test(LI.TERM)) return 2;
        if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(LI.TERM)) return 1;
        if ("COLORTERM" in LI) return 1;
        return Q
    }

    function $L6(A) {
        let B = iV0(A, A && A.isTTY);
        return pV0(B)
    }
    j2B.exports = {
        supportsColor: $L6,
        stdout: pV0(iV0(!0, S2B.isatty(1))),
        stderr: pV0(iV0(!0, S2B.isatty(2)))
    }
});