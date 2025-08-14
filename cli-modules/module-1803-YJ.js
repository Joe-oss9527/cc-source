var YJ = E((si5, eQB) => {
    var Gj1 = m71(),
        {
            MAX_LENGTH: rQB,
            MAX_SAFE_INTEGER: Fj1
        } = d71(),
        {
            safeRe: oQB,
            safeSrc: tQB,
            t: Ij1
        } = Ie(),
        cR6 = Dj1(),
        {
            compareIdentifiers: Ye
        } = TK0();
    class V$ {
        constructor(A, B) {
            if (B = cR6(B), A instanceof V$)
                if (A.loose === !!B.loose && A.includePrerelease === !!B.includePrerelease) return A;
                else A = A.version;
            else if (typeof A !== "string") throw new TypeError(`Invalid version. Must be a string. Got type "${typeof A}".`);
            if (A.length > rQB) throw new TypeError(`version is longer than ${rQB} characters`);
            Gj1("SemVer", A, B), this.options = B, this.loose = !!B.loose, this.includePrerelease = !!B.includePrerelease;
            let Q = A.trim().match(B.loose ? oQB[Ij1.LOOSE] : oQB[Ij1.FULL]);
            if (!Q) throw new TypeError(`Invalid Version: ${A}`);
            if (this.raw = A, this.major = +Q[1], this.minor = +Q[2], this.patch = +Q[3], this.major > Fj1 || this.major < 0) throw new TypeError("Invalid major version");
            if (this.minor > Fj1 || this.minor < 0) throw new TypeError("Invalid minor version");
            if (this.patch > Fj1 || this.patch < 0) throw new TypeError("Invalid patch version");
            if (!Q[4]) this.prerelease = [];
            else this.prerelease = Q[4].split(".").map((Z) => {
                if (/^[0-9]+$/.test(Z)) {
                    let D = +Z;
                    if (D >= 0 && D < Fj1) return D
                }
                return Z
            });
            this.build = Q[5] ? Q[5].split(".") : [], this.format()
        }
        format() {
            if (this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length) this.version += `-${this.prerelease.join(".")}`;
            return this.version
        }
        toString() {
            return this.version
        }
        compare(A) {
            if (Gj1("SemVer.compare", this.version, this.options, A), !(A instanceof V$)) {
                if (typeof A === "string" && A === this.version) return 0;
                A = new V$(A, this.options)
            }
            if (A.version === this.version) return 0;
            return this.compareMain(A) || this.comparePre(A)
        }
        compareMain(A) {
            if (!(A instanceof V$)) A = new V$(A, this.options);
            return Ye(this.major, A.major) || Ye(this.minor, A.minor) || Ye(this.patch, A.patch)
        }
        comparePre(A) {
            if (!(A instanceof V$)) A = new V$(A, this.options);
            if (this.prerelease.length && !A.prerelease.length) return -1;
            else if (!this.prerelease.length && A.prerelease.length) return 1;
            else if (!this.prerelease.length && !A.prerelease.length) return 0;
            let B = 0;
            do {
                let Q = this.prerelease[B],
                    Z = A.prerelease[B];
                if (Gj1("prerelease compare", B, Q, Z), Q === void 0 && Z === void 0) return 0;
                else if (Z === void 0) return 1;
                else if (Q === void 0) return -1;
                else if (Q === Z) continue;
                else return Ye(Q, Z)
            } while (++B)
        }
        compareBuild(A) {
            if (!(A instanceof V$)) A = new V$(A, this.options);
            let B = 0;
            do {
                let Q = this.build[B],
                    Z = A.build[B];
                if (Gj1("build compare", B, Q, Z), Q === void 0 && Z === void 0) return 0;
                else if (Z === void 0) return 1;
                else if (Q === void 0) return -1;
                else if (Q === Z) continue;
                else return Ye(Q, Z)
            } while (++B)
        }
        inc(A, B, Q) {
            if (A.startsWith("pre")) {
                if (!B && Q === !1) throw new Error("invalid increment argument: identifier is empty");
                if (B) {
                    let Z = new RegExp(`^${this.options.loose?tQB[Ij1.PRERELEASELOOSE]:tQB[Ij1.PRERELEASE]}$`),
                        D = `-${B}`.match(Z);
                    if (!D || D[1] !== B) throw new Error(`invalid identifier: ${B}`)
                }
            }
            switch (A) {
                case "premajor":
                    this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", B, Q);
                    break;
                case "preminor":
                    this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", B, Q);
                    break;
                case "prepatch":
                    this.prerelease.length = 0, this.inc("patch", B, Q), this.inc("pre", B, Q);
                    break;
                case "prerelease":
                    if (this.prerelease.length === 0) this.inc("patch", B, Q);
                    this.inc("pre", B, Q);
                    break;
                case "release":
                    if (this.prerelease.length === 0) throw new Error(`version ${this.raw} is not a prerelease`);
                    this.prerelease.length = 0;
                    break;
                case "major":
                    if (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) this.major++;
                    this.minor = 0, this.patch = 0, this.prerelease = [];
                    break;
                case "minor":
                    if (this.patch !== 0 || this.prerelease.length === 0) this.minor++;
                    this.patch = 0, this.prerelease = [];
                    break;
                case "patch":
                    if (this.prerelease.length === 0) this.patch++;
                    this.prerelease = [];
                    break;
                case "pre": {
                    let Z = Number(Q) ? 1 : 0;
                    if (this.prerelease.length === 0) this.prerelease = [Z];
                    else {
                        let D = this.prerelease.length;
                        while (--D >= 0)
                            if (typeof this.prerelease[D] === "number") this.prerelease[D]++, D = -2;
                        if (D === -1) {
                            if (B === this.prerelease.join(".") && Q === !1) throw new Error("invalid increment argument: identifier already exists");
                            this.prerelease.push(Z)
                        }
                    }
                    if (B) {
                        let D = [B, Z];
                        if (Q === !1) D = [B];
                        if (Ye(this.prerelease[0], B) === 0) {
                            if (isNaN(this.prerelease[1])) this.prerelease = D
                        } else this.prerelease = D
                    }
                    break
                }
                default:
                    throw new Error(`invalid increment argument: ${A}`)
            }
            if (this.raw = this.format(), this.build.length) this.raw += `+${this.build.join(".")}`;
            return this
        }
    }
    eQB.exports = V$
});