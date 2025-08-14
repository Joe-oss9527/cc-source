var kE = E((Yn5, M4B) => {
    var CO6 = /\s+/g;
    class n71 {
        constructor(A, B) {
            if (B = zO6(B), A instanceof n71)
                if (A.loose === !!B.loose && A.includePrerelease === !!B.includePrerelease) return A;
                else return new n71(A.raw, B);
            if (A instanceof xK0) return this.raw = A.value, this.set = [
                [A]
            ], this.formatted = void 0, this;
            if (this.options = B, this.loose = !!B.loose, this.includePrerelease = !!B.includePrerelease, this.raw = A.trim().replace(CO6, " "), this.set = this.raw.split("||").map((Q) => this.parseRange(Q.trim())).filter((Q) => Q.length), !this.set.length) throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
            if (this.set.length > 1) {
                let Q = this.set[0];
                if (this.set = this.set.filter((Z) => !N4B(Z[0])), this.set.length === 0) this.set = [Q];
                else if (this.set.length > 1) {
                    for (let Z of this.set)
                        if (Z.length === 1 && LO6(Z[0])) {
                            this.set = [Z];
                            break
                        }
                }
            }
            this.formatted = void 0
        }
        get range() {
            if (this.formatted === void 0) {
                this.formatted = "";
                for (let A = 0; A < this.set.length; A++) {
                    if (A > 0) this.formatted += "||";
                    let B = this.set[A];
                    for (let Q = 0; Q < B.length; Q++) {
                        if (Q > 0) this.formatted += " ";
                        this.formatted += B[Q].toString().trim()
                    }
                }
            }
            return this.formatted
        }
        format() {
            return this.range
        }
        toString() {
            return this.range
        }
        parseRange(A) {
            let Q = ((this.options.includePrerelease && qO6) | (this.options.loose && NO6)) + ":" + A,
                Z = q4B.get(Q);
            if (Z) return Z;
            let D = this.options.loose,
                G = D ? nV[ZX.HYPHENRANGELOOSE] : nV[ZX.HYPHENRANGE];
            A = A.replace(G, _O6(this.options.includePrerelease)), y7("hyphen replace", A), A = A.replace(nV[ZX.COMPARATORTRIM], UO6), y7("comparator trim", A), A = A.replace(nV[ZX.TILDETRIM], wO6), y7("tilde trim", A), A = A.replace(nV[ZX.CARETTRIM], $O6), y7("caret trim", A);
            let F = A.split(" ").map((J) => MO6(J, this.options)).join(" ").split(/\s+/).map((J) => kO6(J, this.options));
            if (D) F = F.filter((J) => {
                return y7("loose invalid filter", J, this.options), !!J.match(nV[ZX.COMPARATORLOOSE])
            });
            y7("range list", F);
            let I = new Map,
                Y = F.map((J) => new xK0(J, this.options));
            for (let J of Y) {
                if (N4B(J)) return [J];
                I.set(J.value, J)
            }
            if (I.size > 1 && I.has("")) I.delete("");
            let W = [...I.values()];
            return q4B.set(Q, W), W
        }
        intersects(A, B) {
            if (!(A instanceof n71)) throw new TypeError("a Range is required");
            return this.set.some((Q) => {
                return L4B(Q, B) && A.set.some((Z) => {
                    return L4B(Z, B) && Q.every((D) => {
                        return Z.every((G) => {
                            return D.intersects(G, B)
                        })
                    })
                })
            })
        }
        test(A) {
            if (!A) return !1;
            if (typeof A === "string") try {
                A = new EO6(A, this.options)
            } catch (B) {
                return !1
            }
            for (let B = 0; B < this.set.length; B++)
                if (xO6(this.set[B], A, this.options)) return !0;
            return !1
        }
    }
    M4B.exports = n71;
    var HO6 = Y4B(),
        q4B = new HO6,
        zO6 = Dj1(),
        xK0 = i71(),
        y7 = m71(),
        EO6 = YJ(),
        {
            safeRe: nV,
            t: ZX,
            comparatorTrimReplace: UO6,
            tildeTrimReplace: wO6,
            caretTrimReplace: $O6
        } = Ie(),
        {
            FLAG_INCLUDE_PRERELEASE: qO6,
            FLAG_LOOSE: NO6
        } = d71(),
        N4B = (A) => A.value === "<0.0.0-0",
        LO6 = (A) => A.value === "",
        L4B = (A, B) => {
            let Q = !0,
                Z = A.slice(),
                D = Z.pop();
            while (Q && Z.length) Q = Z.every((G) => {
                return D.intersects(G, B)
            }), D = Z.pop();
            return Q
        },
        MO6 = (A, B) => {
            return y7("comp", A, B), A = TO6(A, B), y7("caret", A), A = RO6(A, B), y7("tildes", A), A = SO6(A, B), y7("xrange", A), A = yO6(A, B), y7("stars", A), A
        },
        DX = (A) => !A || A.toLowerCase() === "x" || A === "*",
        RO6 = (A, B) => {
            return A.trim().split(/\s+/).map((Q) => OO6(Q, B)).join(" ")
        },
        OO6 = (A, B) => {
            let Q = B.loose ? nV[ZX.TILDELOOSE] : nV[ZX.TILDE];
            return A.replace(Q, (Z, D, G, F, I) => {
                y7("tilde", A, Z, D, G, F, I);
                let Y;
                if (DX(D)) Y = "";
                else if (DX(G)) Y = `>=${D}.0.0 <${+D+1}.0.0-0`;
                else if (DX(F)) Y = `>=${D}.${G}.0 <${D}.${+G+1}.0-0`;
                else if (I) y7("replaceTilde pr", I), Y = `>=${D}.${G}.${F}-${I} <${D}.${+G+1}.0-0`;
                else Y = `>=${D}.${G}.${F} <${D}.${+G+1}.0-0`;
                return y7("tilde return", Y), Y
            })
        },
        TO6 = (A, B) => {
            return A.trim().split(/\s+/).map((Q) => PO6(Q, B)).join(" ")
        },
        PO6 = (A, B) => {
            y7("caret", A, B);
            let Q = B.loose ? nV[ZX.CARETLOOSE] : nV[ZX.CARET],
                Z = B.includePrerelease ? "-0" : "";
            return A.replace(Q, (D, G, F, I, Y) => {
                y7("caret", A, D, G, F, I, Y);
                let W;
                if (DX(G)) W = "";
                else if (DX(F)) W = `>=${G}.0.0${Z} <${+G+1}.0.0-0`;
                else if (DX(I))
                    if (G === "0") W = `>=${G}.${F}.0${Z} <${G}.${+F+1}.0-0`;
                    else W = `>=${G}.${F}.0${Z} <${+G+1}.0.0-0`;
                else if (Y)
                    if (y7("replaceCaret pr", Y), G === "0")
                        if (F === "0") W = `>=${G}.${F}.${I}-${Y} <${G}.${F}.${+I+1}-0`;
                        else W = `>=${G}.${F}.${I}-${Y} <${G}.${+F+1}.0-0`;
                else W = `>=${G}.${F}.${I}-${Y} <${+G+1}.0.0-0`;
                else if (y7("no pr"), G === "0")
                    if (F === "0") W = `>=${G}.${F}.${I}${Z} <${G}.${F}.${+I+1}-0`;
                    else W = `>=${G}.${F}.${I}${Z} <${G}.${+F+1}.0-0`;
                else W = `>=${G}.${F}.${I} <${+G+1}.0.0-0`;
                return y7("caret return", W), W
            })
        },
        SO6 = (A, B) => {
            return y7("replaceXRanges", A, B), A.split(/\s+/).map((Q) => jO6(Q, B)).join(" ")
        },
        jO6 = (A, B) => {
            A = A.trim();
            let Q = B.loose ? nV[ZX.XRANGELOOSE] : nV[ZX.XRANGE];
            return A.replace(Q, (Z, D, G, F, I, Y) => {
                y7("xRange", A, Z, D, G, F, I, Y);
                let W = DX(G),
                    J = W || DX(F),
                    X = J || DX(I),
                    V = X;
                if (D === "=" && V) D = "";
                if (Y = B.includePrerelease ? "-0" : "", W)
                    if (D === ">" || D === "<") Z = "<0.0.0-0";
                    else Z = "*";
                else if (D && V) {
                    if (J) F = 0;
                    if (I = 0, D === ">")
                        if (D = ">=", J) G = +G + 1, F = 0, I = 0;
                        else F = +F + 1, I = 0;
                    else if (D === "<=")
                        if (D = "<", J) G = +G + 1;
                        else F = +F + 1;
                    if (D === "<") Y = "-0";
                    Z = `${D+G}.${F}.${I}${Y}`
                } else if (J) Z = `>=${G}.0.0${Y} <${+G+1}.0.0-0`;
                else if (X) Z = `>=${G}.${F}.0${Y} <${G}.${+F+1}.0-0`;
                return y7("xRange return", Z), Z
            })
        },
        yO6 = (A, B) => {
            return y7("replaceStars", A, B), A.trim().replace(nV[ZX.STAR], "")
        },
        kO6 = (A, B) => {
            return y7("replaceGTE0", A, B), A.trim().replace(nV[B.includePrerelease ? ZX.GTE0PRE : ZX.GTE0], "")
        },
        _O6 = (A) => (B, Q, Z, D, G, F, I, Y, W, J, X, V) => {
            if (DX(Z)) Q = "";
            else if (DX(D)) Q = `>=${Z}.0.0${A?"-0":""}`;
            else if (DX(G)) Q = `>=${Z}.${D}.0${A?"-0":""}`;
            else if (F) Q = `>=${Q}`;
            else Q = `>=${Q}${A?"-0":""}`;
            if (DX(W)) Y = "";
            else if (DX(J)) Y = `<${+W+1}.0.0-0`;
            else if (DX(X)) Y = `<${W}.${+J+1}.0-0`;
            else if (V) Y = `<=${W}.${J}.${X}-${V}`;
            else if (A) Y = `<${W}.${J}.${+X+1}-0`;
            else Y = `<=${Y}`;
            return `${Q} ${Y}`.trim()
        },
        xO6 = (A, B, Q) => {
            for (let Z = 0; Z < A.length; Z++)
                if (!A[Z].test(B)) return !1;
            if (B.prerelease.length && !Q.includePrerelease) {
                for (let Z = 0; Z < A.length; Z++) {
                    if (y7(A[Z].semver), A[Z].semver === xK0.ANY) continue;
                    if (A[Z].semver.prerelease.length > 0) {
                        let D = A[Z].semver;
                        if (D.major === B.major && D.minor === B.minor && D.patch === B.patch) return !0
                    }
                }
                return !1
            }
            return !0
        }
});