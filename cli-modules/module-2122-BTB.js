var BTB = E((yG3, ATB) => {
    var PG1 = fOB(),
        {
            stdout: lq0,
            stderr: pq0
        } = uOB(),
        {
            stringReplaceAll: BD8,
            stringEncaseCRLFWithFirstIndex: QD8
        } = dOB(),
        {
            isArray: dv1
        } = Array,
        sOB = ["ansi", "ansi", "ansi256", "ansi16m"],
        t11 = Object.create(null),
        ZD8 = (A, B = {}) => {
            if (B.level && !(Number.isInteger(B.level) && B.level >= 0 && B.level <= 3)) throw new Error("The `level` option should be an integer from 0 to 3");
            let Q = lq0 ? lq0.level : 0;
            A.level = B.level === void 0 ? Q : B.level
        };
    class rOB {
        constructor(A) {
            return oOB(A)
        }
    }
    var oOB = (A) => {
        let B = {};
        return ZD8(B, A), B.template = (...Q) => eOB(B.template, ...Q), Object.setPrototypeOf(B, cv1.prototype), Object.setPrototypeOf(B.template, B), B.template.constructor = () => {
            throw new Error("`chalk.constructor()` is deprecated. Use `new chalk.Instance()` instead.")
        }, B.template.Instance = rOB, B.template
    };

    function cv1(A) {
        return oOB(A)
    }
    for (let [A, B] of Object.entries(PG1)) t11[A] = {
        get() {
            let Q = lv1(this, iq0(B.open, B.close, this._styler), this._isEmpty);
            return Object.defineProperty(this, A, {
                value: Q
            }), Q
        }
    };
    t11.visible = {
        get() {
            let A = lv1(this, this._styler, !0);
            return Object.defineProperty(this, "visible", {
                value: A
            }), A
        }
    };
    var tOB = ["rgb", "hex", "keyword", "hsl", "hsv", "hwb", "ansi", "ansi256"];
    for (let A of tOB) t11[A] = {
        get() {
            let {
                level: B
            } = this;
            return function(...Q) {
                let Z = iq0(PG1.color[sOB[B]][A](...Q), PG1.color.close, this._styler);
                return lv1(this, Z, this._isEmpty)
            }
        }
    };
    for (let A of tOB) {
        let B = "bg" + A[0].toUpperCase() + A.slice(1);
        t11[B] = {
            get() {
                let {
                    level: Q
                } = this;
                return function(...Z) {
                    let D = iq0(PG1.bgColor[sOB[Q]][A](...Z), PG1.bgColor.close, this._styler);
                    return lv1(this, D, this._isEmpty)
                }
            }
        }
    }
    var DD8 = Object.defineProperties(() => {}, {
            ...t11,
            level: {
                enumerable: !0,
                get() {
                    return this._generator.level
                },
                set(A) {
                    this._generator.level = A
                }
            }
        }),
        iq0 = (A, B, Q) => {
            let Z, D;
            if (Q === void 0) Z = A, D = B;
            else Z = Q.openAll + A, D = B + Q.closeAll;
            return {
                open: A,
                close: B,
                openAll: Z,
                closeAll: D,
                parent: Q
            }
        },
        lv1 = (A, B, Q) => {
            let Z = (...D) => {
                if (dv1(D[0]) && dv1(D[0].raw)) return aOB(Z, eOB(Z, ...D));
                return aOB(Z, D.length === 1 ? "" + D[0] : D.join(" "))
            };
            return Object.setPrototypeOf(Z, DD8), Z._generator = A, Z._styler = B, Z._isEmpty = Q, Z
        },
        aOB = (A, B) => {
            if (A.level <= 0 || !B) return A._isEmpty ? "" : B;
            let Q = A._styler;
            if (Q === void 0) return B;
            let {
                openAll: Z,
                closeAll: D
            } = Q;
            if (B.indexOf("\x1B") !== -1)
                while (Q !== void 0) B = BD8(B, Q.close, Q.open), Q = Q.parent;
            let G = B.indexOf(`
`);
            if (G !== -1) B = QD8(B, D, Z, G);
            return Z + B + D
        },
        cq0, eOB = (A, ...B) => {
            let [Q] = B;
            if (!dv1(Q) || !dv1(Q.raw)) return B.join(" ");
            let Z = B.slice(1),
                D = [Q.raw[0]];
            for (let G = 1; G < Q.length; G++) D.push(String(Z[G - 1]).replace(/[{}\\]/g, "\\$&"), String(Q.raw[G]));
            if (cq0 === void 0) cq0 = nOB();
            return cq0(A, D.join(""))
        };
    Object.defineProperties(cv1.prototype, t11);
    var pv1 = cv1();
    pv1.supportsColor = lq0;
    pv1.stderr = cv1({
        level: pq0 ? pq0.level : 0
    });
    pv1.stderr.supportsColor = pq0;
    ATB.exports = pv1
});