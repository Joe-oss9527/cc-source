var Zj1 = E((li5, dQB) => {
    var PQB = W1("child_process"),
        {
            isLinux: Fe,
            getReport: SQB
        } = LQB(),
        {
            LDD_PATH: Qj1,
            readFile: jQB,
            readFileSync: yQB
        } = OQB(),
        LM, MM, Px = "",
        kQB = () => {
            if (!Px) return new Promise((A) => {
                PQB.exec("getconf GNU_LIBC_VERSION 2>&1 || true; ldd --version 2>&1 || true", (B, Q) => {
                    Px = B ? " " : Q, A(Px)
                })
            });
            return Px
        },
        _QB = () => {
            if (!Px) try {
                Px = PQB.execSync("getconf GNU_LIBC_VERSION 2>&1 || true; ldd --version 2>&1 || true", {
                    encoding: "utf8"
                })
            } catch (A) {
                Px = " "
            }
            return Px
        },
        Sx = "glibc",
        xQB = /LIBC[a-z0-9 \-).]*?(\d+\.\d+)/i,
        Ge = "musl",
        UR6 = (A) => A.includes("libc.musl-") || A.includes("ld-musl-"),
        vQB = () => {
            let A = SQB();
            if (A.header && A.header.glibcVersionRuntime) return Sx;
            if (Array.isArray(A.sharedObjects)) {
                if (A.sharedObjects.some(UR6)) return Ge
            }
            return null
        },
        bQB = (A) => {
            let [B, Q] = A.split(/[\r\n]+/);
            if (B && B.includes(Sx)) return Sx;
            if (Q && Q.includes(Ge)) return Ge;
            return null
        },
        fQB = (A) => {
            if (A.includes("musl")) return Ge;
            if (A.includes("GNU C Library")) return Sx;
            return null
        },
        wR6 = async () => {
            if (LM !== void 0) return LM;
            LM = null;
            try {
                let A = await jQB(Qj1);
                LM = fQB(A)
            } catch (A) {}
            return LM
        }, $R6 = () => {
            if (LM !== void 0) return LM;
            LM = null;
            try {
                let A = yQB(Qj1);
                LM = fQB(A)
            } catch (A) {}
            return LM
        }, hQB = async () => {
            let A = null;
            if (Fe()) {
                if (A = await wR6(), !A) A = vQB();
                if (!A) {
                    let B = await kQB();
                    A = bQB(B)
                }
            }
            return A
        }, gQB = () => {
            let A = null;
            if (Fe()) {
                if (A = $R6(), !A) A = vQB();
                if (!A) {
                    let B = _QB();
                    A = bQB(B)
                }
            }
            return A
        }, qR6 = async () => Fe() && await hQB() !== Sx, NR6 = () => Fe() && gQB() !== Sx, LR6 = async () => {
            if (MM !== void 0) return MM;
            MM = null;
            try {
                let B = (await jQB(Qj1)).match(xQB);
                if (B) MM = B[1]
            } catch (A) {}
            return MM
        }, MR6 = () => {
            if (MM !== void 0) return MM;
            MM = null;
            try {
                let B = yQB(Qj1).match(xQB);
                if (B) MM = B[1]
            } catch (A) {}
            return MM
        }, uQB = () => {
            let A = SQB();
            if (A.header && A.header.glibcVersionRuntime) return A.header.glibcVersionRuntime;
            return null
        }, TQB = (A) => A.trim().split(/\s+/)[1], mQB = (A) => {
            let [B, Q, Z] = A.split(/[\r\n]+/);
            if (B && B.includes(Sx)) return TQB(B);
            if (Q && Z && Q.includes(Ge)) return TQB(Z);
            return null
        }, RR6 = async () => {
            let A = null;
            if (Fe()) {
                if (A = await LR6(), !A) A = uQB();
                if (!A) {
                    let B = await kQB();
                    A = mQB(B)
                }
            }
            return A
        }, OR6 = () => {
            let A = null;
            if (Fe()) {
                if (A = MR6(), !A) A = uQB();
                if (!A) {
                    let B = _QB();
                    A = mQB(B)
                }
            }
            return A
        };
    dQB.exports = {
        GLIBC: Sx,
        MUSL: Ge,
        family: hQB,
        familySync: gQB,
        isNonGlibcLinux: qR6,
        isNonGlibcLinuxSync: NR6,
        version: RR6,
        versionSync: OR6
    }
});