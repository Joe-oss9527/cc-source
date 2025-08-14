var uOB = E((PG3, gOB) => {
    var pZ8 = W1("os"),
        hOB = W1("tty"),
        tE = yB1(),
        {
            env: kI
        } = process,
        kv;
    if (tE("no-color") || tE("no-colors") || tE("color=false") || tE("color=never")) kv = 0;
    else if (tE("color") || tE("colors") || tE("color=true") || tE("color=always")) kv = 1;
    if ("FORCE_COLOR" in kI)
        if (kI.FORCE_COLOR === "true") kv = 1;
        else if (kI.FORCE_COLOR === "false") kv = 0;
    else kv = kI.FORCE_COLOR.length === 0 ? 1 : Math.min(parseInt(kI.FORCE_COLOR, 10), 3);

    function mq0(A) {
        if (A === 0) return !1;
        return {
            level: A,
            hasBasic: !0,
            has256: A >= 2,
            has16m: A >= 3
        }
    }

    function dq0(A, B) {
        if (kv === 0) return 0;
        if (tE("color=16m") || tE("color=full") || tE("color=truecolor")) return 3;
        if (tE("color=256")) return 2;
        if (A && !B && kv === void 0) return 0;
        let Q = kv || 0;
        if (kI.TERM === "dumb") return Q;
        if (process.platform === "win32") {
            let Z = pZ8.release().split(".");
            if (Number(Z[0]) >= 10 && Number(Z[2]) >= 10586) return Number(Z[2]) >= 14931 ? 3 : 2;
            return 1
        }
        if ("CI" in kI) {
            if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE"].some((Z) => (Z in kI)) || kI.CI_NAME === "codeship") return 1;
            return Q
        }
        if ("TEAMCITY_VERSION" in kI) return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(kI.TEAMCITY_VERSION) ? 1 : 0;
        if (kI.COLORTERM === "truecolor") return 3;
        if ("TERM_PROGRAM" in kI) {
            let Z = parseInt((kI.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
            switch (kI.TERM_PROGRAM) {
                case "iTerm.app":
                    return Z >= 3 ? 3 : 2;
                case "Apple_Terminal":
                    return 2
            }
        }
        if (/-256(color)?$/i.test(kI.TERM)) return 2;
        if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(kI.TERM)) return 1;
        if ("COLORTERM" in kI) return 1;
        return Q
    }

    function iZ8(A) {
        let B = dq0(A, A && A.isTTY);
        return mq0(B)
    }
    gOB.exports = {
        supportsColor: iZ8,
        stdout: mq0(dq0(!0, hOB.isatty(1))),
        stderr: mq0(dq0(!0, hOB.isatty(2)))
    }
});