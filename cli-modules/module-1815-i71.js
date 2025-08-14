var i71 = E((In5, $4B) => {
    var p71 = Symbol("SemVer ANY");
    class Vj1 {
        static get ANY() {
            return p71
        }
        constructor(A, B) {
            if (B = H4B(B), A instanceof Vj1)
                if (A.loose === !!B.loose) return A;
                else A = A.value;
            if (A = A.trim().split(/\s+/).join(" "), _K0("comparator", A, B), this.options = B, this.loose = !!B.loose, this.parse(A), this.semver === p71) this.value = "";
            else this.value = this.operator + this.semver.version;
            _K0("comp", this)
        }
        parse(A) {
            let B = this.options.loose ? z4B[E4B.COMPARATORLOOSE] : z4B[E4B.COMPARATOR],
                Q = A.match(B);
            if (!Q) throw new TypeError(`Invalid comparator: ${A}`);
            if (this.operator = Q[1] !== void 0 ? Q[1] : "", this.operator === "=") this.operator = "";
            if (!Q[2]) this.semver = p71;
            else this.semver = new U4B(Q[2], this.options.loose)
        }
        toString() {
            return this.value
        }
        test(A) {
            if (_K0("Comparator.test", A, this.options.loose), this.semver === p71 || A === p71) return !0;
            if (typeof A === "string") try {
                A = new U4B(A, this.options)
            } catch (B) {
                return !1
            }
            return kK0(A, this.operator, this.semver, this.options)
        }
        intersects(A, B) {
            if (!(A instanceof Vj1)) throw new TypeError("a Comparator is required");
            if (this.operator === "") {
                if (this.value === "") return !0;
                return new w4B(A.value, B).test(this.value)
            } else if (A.operator === "") {
                if (A.value === "") return !0;
                return new w4B(this.value, B).test(A.semver)
            }
            if (B = H4B(B), B.includePrerelease && (this.value === "<0.0.0-0" || A.value === "<0.0.0-0")) return !1;
            if (!B.includePrerelease && (this.value.startsWith("<0.0.0") || A.value.startsWith("<0.0.0"))) return !1;
            if (this.operator.startsWith(">") && A.operator.startsWith(">")) return !0;
            if (this.operator.startsWith("<") && A.operator.startsWith("<")) return !0;
            if (this.semver.version === A.semver.version && this.operator.includes("=") && A.operator.includes("=")) return !0;
            if (kK0(this.semver, "<", A.semver, B) && this.operator.startsWith(">") && A.operator.startsWith("<")) return !0;
            if (kK0(this.semver, ">", A.semver, B) && this.operator.startsWith("<") && A.operator.startsWith(">")) return !0;
            return !1
        }
    }
    $4B.exports = Vj1;
    var H4B = Dj1(),
        {
            safeRe: z4B,
            t: E4B
        } = Ie(),
        kK0 = yK0(),
        _K0 = m71(),
        U4B = YJ(),
        w4B = kE()
});