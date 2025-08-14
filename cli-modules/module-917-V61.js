var V61 = E((KI5, S$1) => {
    function rcA(A) {
        return Array.isArray(A) ? A : [A]
    }
    var j94 = void 0,
        JQ0 = "",
        acA = " ",
        WQ0 = "\\",
        y94 = /^\s+$/,
        k94 = /(?:[^\\]|^)\\$/,
        _94 = /^\\!/,
        x94 = /^\\#/,
        v94 = /\r?\n/g,
        b94 = /^\.{0,2}\/|^\.{1,2}$/,
        f94 = /\/$/,
        oa = "/",
        ocA = "node-ignore";
    if (typeof Symbol !== "undefined") ocA = Symbol.for("node-ignore");
    var tcA = ocA,
        ta = (A, B, Q) => {
            return Object.defineProperty(A, B, {
                value: Q
            }), Q
        },
        h94 = /([0-z])-([0-z])/g,
        ecA = () => !1,
        g94 = (A) => A.replace(h94, (B, Q, Z) => Q.charCodeAt(0) <= Z.charCodeAt(0) ? B : JQ0),
        u94 = (A) => {
            let {
                length: B
            } = A;
            return A.slice(0, B - B % 2)
        },
        m94 = [
            [/^\uFEFF/, () => JQ0],
            [/((?:\\\\)*?)(\\?\s+)$/, (A, B, Q) => B + (Q.indexOf("\\") === 0 ? acA : JQ0)],
            [/(\\+?)\s/g, (A, B) => {
                let {
                    length: Q
                } = B;
                return B.slice(0, Q - Q % 2) + acA
            }],
            [/[\\$.|*+(){^]/g, (A) => `\\${A}`],
            [/(?!\\)\?/g, () => "[^/]"],
            [/^\//, () => "^"],
            [/\//g, () => "\\/"],
            [/^\^*\\\*\\\*\\\//, () => "^(?:.*\\/)?"],
            [/^(?=[^^])/, function A() {
                return !/\/(?!$)/.test(this) ? "(?:^|\\/)" : "^"
            }],
            [/\\\/\\\*\\\*(?=\\\/|$)/g, (A, B, Q) => B + 6 < Q.length ? "(?:\\/[^\\/]+)*" : "\\/.+"],
            [/(^|[^\\]+)(\\\*)+(?=.+)/g, (A, B, Q) => {
                let Z = Q.replace(/\\\*/g, "[^\\/]*");
                return B + Z
            }],
            [/\\\\\\(?=[$.|*+(){^])/g, () => WQ0],
            [/\\\\/g, () => WQ0],
            [/(\\)?\[([^\]/]*?)(\\*)($|\])/g, (A, B, Q, Z, D) => B === WQ0 ? `\\[${Q}${u94(Z)}${D}` : D === "]" ? Z.length % 2 === 0 ? `[${g94(Q)}${Z}]` : "[]" : "[]"],
            [/(?:[^*])$/, (A) => /\/$/.test(A) ? `${A}$` : `${A}(?=$|\\/$)`]
        ],
        d94 = /(^|\\\/)?\\\*$/,
        X61 = "regex",
        T$1 = "checkRegex",
        scA = "_",
        c94 = {
            [X61](A, B) {
                return `${B?`${B}[^/]+`:"[^/]*"}(?=$|\\/$)`
            },
            [T$1](A, B) {
                return `${B?`${B}[^/]*`:"[^/]*"}(?=$|\\/$)`
            }
        },
        l94 = (A) => m94.reduce((B, [Q, Z]) => B.replace(Q, Z.bind(A)), A),
        P$1 = (A) => typeof A === "string",
        p94 = (A) => A && P$1(A) && !y94.test(A) && !k94.test(A) && A.indexOf("#") !== 0,
        i94 = (A) => A.split(v94).filter(Boolean);
    class AlA {
        constructor(A, B, Q, Z, D, G) {
            this.pattern = A, this.mark = B, this.negative = D, ta(this, "body", Q), ta(this, "ignoreCase", Z), ta(this, "regexPrefix", G)
        }
        get regex() {
            let A = scA + X61;
            if (this[A]) return this[A];
            return this._make(X61, A)
        }
        get checkRegex() {
            let A = scA + T$1;
            if (this[A]) return this[A];
            return this._make(T$1, A)
        }
        _make(A, B) {
            let Q = this.regexPrefix.replace(d94, c94[A]),
                Z = this.ignoreCase ? new RegExp(Q, "i") : new RegExp(Q);
            return ta(this, B, Z)
        }
    }
    var n94 = ({
        pattern: A,
        mark: B
    }, Q) => {
        let Z = !1,
            D = A;
        if (D.indexOf("!") === 0) Z = !0, D = D.substr(1);
        D = D.replace(_94, "!").replace(x94, "#");
        let G = l94(D);
        return new AlA(A, B, D, Q, Z, G)
    };
    class BlA {
        constructor(A) {
            this._ignoreCase = A, this._rules = []
        }
        _add(A) {
            if (A && A[tcA]) {
                this._rules = this._rules.concat(A._rules._rules), this._added = !0;
                return
            }
            if (P$1(A)) A = {
                pattern: A
            };
            if (p94(A.pattern)) {
                let B = n94(A, this._ignoreCase);
                this._added = !0, this._rules.push(B)
            }
        }
        add(A) {
            return this._added = !1, rcA(P$1(A) ? i94(A) : A).forEach(this._add, this), this._added
        }
        test(A, B, Q) {
            let Z = !1,
                D = !1,
                G;
            this._rules.forEach((I) => {
                let {
                    negative: Y
                } = I;
                if (D === Y && Z !== D || Y && !Z && !D && !B) return;
                if (!I[Q].test(A)) return;
                Z = !Y, D = Y, G = Y ? j94 : I
            });
            let F = {
                ignored: Z,
                unignored: D
            };
            if (G) F.rule = G;
            return F
        }
    }
    var a94 = (A, B) => {
            throw new B(A)
        },
        zT = (A, B, Q) => {
            if (!P$1(A)) return Q(`path must be a string, but got \`${B}\``, TypeError);
            if (!A) return Q("path must not be empty", TypeError);
            if (zT.isNotRelative(A)) return Q(`path should be a \`path.relative()\`d string, but got "${B}"`, RangeError);
            return !0
        },
        QlA = (A) => b94.test(A);
    zT.isNotRelative = QlA;
    zT.convert = (A) => A;
    class ZlA {
        constructor({
            ignorecase: A = !0,
            ignoreCase: B = A,
            allowRelativePaths: Q = !1
        } = {}) {
            ta(this, tcA, !0), this._rules = new BlA(B), this._strictPathCheck = !Q, this._initCache()
        }
        _initCache() {
            this._ignoreCache = Object.create(null), this._testCache = Object.create(null)
        }
        add(A) {
            if (this._rules.add(A)) this._initCache();
            return this
        }
        addPattern(A) {
            return this.add(A)
        }
        _test(A, B, Q, Z) {
            let D = A && zT.convert(A);
            return zT(D, A, this._strictPathCheck ? a94 : ecA), this._t(D, B, Q, Z)
        }
        checkIgnore(A) {
            if (!f94.test(A)) return this.test(A);
            let B = A.split(oa).filter(Boolean);
            if (B.pop(), B.length) {
                let Q = this._t(B.join(oa) + oa, this._testCache, !0, B);
                if (Q.ignored) return Q
            }
            return this._rules.test(A, !1, T$1)
        }
        _t(A, B, Q, Z) {
            if (A in B) return B[A];
            if (!Z) Z = A.split(oa).filter(Boolean);
            if (Z.pop(), !Z.length) return B[A] = this._rules.test(A, Q, X61);
            let D = this._t(Z.join(oa) + oa, B, Q, Z);
            return B[A] = D.ignored ? D : this._rules.test(A, Q, X61)
        }
        ignores(A) {
            return this._test(A, this._ignoreCache, !1).ignored
        }
        createFilter() {
            return (A) => !this.ignores(A)
        }
        filter(A) {
            return rcA(A).filter(this.createFilter())
        }
        test(A) {
            return this._test(A, this._testCache, !0)
        }
    }
    var XQ0 = (A) => new ZlA(A),
        s94 = (A) => zT(A && zT.convert(A), A, ecA),
        DlA = () => {
            let A = (Q) => /^\\\\\?\\/.test(Q) || /["<>|\u0000-\u001F]+/u.test(Q) ? Q : Q.replace(/\\/g, "/");
            zT.convert = A;
            let B = /^[a-z]:\//i;
            zT.isNotRelative = (Q) => B.test(Q) || QlA(Q)
        };
    if (typeof process !== "undefined" && process.platform === "win32") DlA();
    S$1.exports = XQ0;
    XQ0.default = XQ0;
    S$1.exports.isPathValid = s94;
    ta(S$1.exports, Symbol.for("setupWindows"), DlA)
});