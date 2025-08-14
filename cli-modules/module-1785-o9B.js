var o9B = E((s9B, r9B) => {
    (function() {
        var A, B, Q, Z, D = {}.hasOwnProperty;
        A = EG(), Z = EK0(), B = g71(), r9B.exports = Q = class G extends Z {
            constructor(F, I) {
                super(I);
                this.stream = F
            }
            endline(F, I, Y) {
                if (F.isLastRootNode && I.state === B.CloseTag) return "";
                else return super.endline(F, I, Y)
            }
            document(F, I) {
                var Y, W, J, X, V, K, C, H, z;
                C = F.children;
                for (W = J = 0, V = C.length; J < V; W = ++J) Y = C[W], Y.isLastRootNode = W === F.children.length - 1;
                I = this.filterOptions(I), H = F.children, z = [];
                for (X = 0, K = H.length; X < K; X++) Y = H[X], z.push(this.writeChildNode(Y, I, 0));
                return z
            }
            cdata(F, I, Y) {
                return this.stream.write(super.cdata(F, I, Y))
            }
            comment(F, I, Y) {
                return this.stream.write(super.comment(F, I, Y))
            }
            declaration(F, I, Y) {
                return this.stream.write(super.declaration(F, I, Y))
            }
            docType(F, I, Y) {
                var W, J, X, V;
                if (Y || (Y = 0), this.openNode(F, I, Y), I.state = B.OpenTag, this.stream.write(this.indent(F, I, Y)), this.stream.write("<!DOCTYPE " + F.root().name), F.pubID && F.sysID) this.stream.write(' PUBLIC "' + F.pubID + '" "' + F.sysID + '"');
                else if (F.sysID) this.stream.write(' SYSTEM "' + F.sysID + '"');
                if (F.children.length > 0) {
                    this.stream.write(" ["), this.stream.write(this.endline(F, I, Y)), I.state = B.InsideTag, V = F.children;
                    for (J = 0, X = V.length; J < X; J++) W = V[J], this.writeChildNode(W, I, Y + 1);
                    I.state = B.CloseTag, this.stream.write("]")
                }
                return I.state = B.CloseTag, this.stream.write(I.spaceBeforeSlash + ">"), this.stream.write(this.endline(F, I, Y)), I.state = B.None, this.closeNode(F, I, Y)
            }
            element(F, I, Y) {
                var W, J, X, V, K, C, H, z, $, L, N, R, O, P, j, b;
                if (Y || (Y = 0), this.openNode(F, I, Y), I.state = B.OpenTag, N = this.indent(F, I, Y) + "<" + F.name, I.pretty && I.width > 0) {
                    H = N.length, O = F.attribs;
                    for ($ in O) {
                        if (!D.call(O, $)) continue;
                        if (W = O[$], R = this.attribute(W, I, Y), J = R.length, H + J > I.width) b = this.indent(F, I, Y + 1) + R, N += this.endline(F, I, Y) + b, H = b.length;
                        else b = " " + R, N += b, H += b.length
                    }
                } else {
                    P = F.attribs;
                    for ($ in P) {
                        if (!D.call(P, $)) continue;
                        W = P[$], N += this.attribute(W, I, Y)
                    }
                }
                if (this.stream.write(N), V = F.children.length, K = V === 0 ? null : F.children[0], V === 0 || F.children.every(function(y) {
                        return (y.type === A.Text || y.type === A.Raw || y.type === A.CData) && y.value === ""
                    }))
                    if (I.allowEmpty) this.stream.write(">"), I.state = B.CloseTag, this.stream.write("</" + F.name + ">");
                    else I.state = B.CloseTag, this.stream.write(I.spaceBeforeSlash + "/>");
                else if (I.pretty && V === 1 && (K.type === A.Text || K.type === A.Raw || K.type === A.CData) && K.value != null) this.stream.write(">"), I.state = B.InsideTag, I.suppressPrettyCount++, L = !0, this.writeChildNode(K, I, Y + 1), I.suppressPrettyCount--, L = !1, I.state = B.CloseTag, this.stream.write("</" + F.name + ">");
                else {
                    this.stream.write(">" + this.endline(F, I, Y)), I.state = B.InsideTag, j = F.children;
                    for (C = 0, z = j.length; C < z; C++) X = j[C], this.writeChildNode(X, I, Y + 1);
                    I.state = B.CloseTag, this.stream.write(this.indent(F, I, Y) + "</" + F.name + ">")
                }
                return this.stream.write(this.endline(F, I, Y)), I.state = B.None, this.closeNode(F, I, Y)
            }
            processingInstruction(F, I, Y) {
                return this.stream.write(super.processingInstruction(F, I, Y))
            }
            raw(F, I, Y) {
                return this.stream.write(super.raw(F, I, Y))
            }
            text(F, I, Y) {
                return this.stream.write(super.text(F, I, Y))
            }
            dtdAttList(F, I, Y) {
                return this.stream.write(super.dtdAttList(F, I, Y))
            }
            dtdElement(F, I, Y) {
                return this.stream.write(super.dtdElement(F, I, Y))
            }
            dtdEntity(F, I, Y) {
                return this.stream.write(super.dtdEntity(F, I, Y))
            }
            dtdNotation(F, I, Y) {
                return this.stream.write(super.dtdNotation(F, I, Y))
            }
        }
    }).call(s9B)
});