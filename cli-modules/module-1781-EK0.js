var EK0 = E((u9B, m9B) => {
    (function() {
        var A, B, Q, Z, D, G, F, I, Y, W, J, X, V, K, C, H, z, $ = {}.hasOwnProperty;
        ({
            assign: z
        } = $M()), A = EG(), Y = dS1(), W = nS1(), Q = uS1(), Z = mS1(), X = gS1(), K = aS1(), C = sS1(), V = rS1(), J = HK0(), D = cS1(), G = pS1(), F = lS1(), I = iS1(), B = g71(), m9B.exports = H = class L {
            constructor(N) {
                var R, O, P;
                N || (N = {}), this.options = N, O = N.writer || {};
                for (R in O) {
                    if (!$.call(O, R)) continue;
                    P = O[R], this["_" + R] = this[R], this[R] = P
                }
            }
            filterOptions(N) {
                var R, O, P, j, b, y, c, h, a;
                if (N || (N = {}), N = z({}, this.options, N), R = {
                        writer: this
                    }, R.pretty = N.pretty || !1, R.allowEmpty = N.allowEmpty || !1, R.indent = (O = N.indent) != null ? O : "  ", R.newline = (P = N.newline) != null ? P : `
`, R.offset = (j = N.offset) != null ? j : 0, R.width = (b = N.width) != null ? b : 0, R.dontPrettyTextNodes = (y = (c = N.dontPrettyTextNodes) != null ? c : N.dontprettytextnodes) != null ? y : 0, R.spaceBeforeSlash = (h = (a = N.spaceBeforeSlash) != null ? a : N.spacebeforeslash) != null ? h : "", R.spaceBeforeSlash === !0) R.spaceBeforeSlash = " ";
                return R.suppressPrettyCount = 0, R.user = {}, R.state = B.None, R
            }
            indent(N, R, O) {
                var P;
                if (!R.pretty || R.suppressPrettyCount) return "";
                else if (R.pretty) {
                    if (P = (O || 0) + R.offset + 1, P > 0) return new Array(P).join(R.indent)
                }
                return ""
            }
            endline(N, R, O) {
                if (!R.pretty || R.suppressPrettyCount) return "";
                else return R.newline
            }
            attribute(N, R, O) {
                var P;
                if (this.openAttribute(N, R, O), R.pretty && R.width > 0) P = N.name + '="' + N.value + '"';
                else P = " " + N.name + '="' + N.value + '"';
                return this.closeAttribute(N, R, O), P
            }
            cdata(N, R, O) {
                var P;
                return this.openNode(N, R, O), R.state = B.OpenTag, P = this.indent(N, R, O) + "<![CDATA[", R.state = B.InsideTag, P += N.value, R.state = B.CloseTag, P += "]]>" + this.endline(N, R, O), R.state = B.None, this.closeNode(N, R, O), P
            }
            comment(N, R, O) {
                var P;
                return this.openNode(N, R, O), R.state = B.OpenTag, P = this.indent(N, R, O) + "<!-- ", R.state = B.InsideTag, P += N.value, R.state = B.CloseTag, P += " -->" + this.endline(N, R, O), R.state = B.None, this.closeNode(N, R, O), P
            }
            declaration(N, R, O) {
                var P;
                if (this.openNode(N, R, O), R.state = B.OpenTag, P = this.indent(N, R, O) + "<?xml", R.state = B.InsideTag, P += ' version="' + N.version + '"', N.encoding != null) P += ' encoding="' + N.encoding + '"';
                if (N.standalone != null) P += ' standalone="' + N.standalone + '"';
                return R.state = B.CloseTag, P += R.spaceBeforeSlash + "?>", P += this.endline(N, R, O), R.state = B.None, this.closeNode(N, R, O), P
            }
            docType(N, R, O) {
                var P, j, b, y, c;
                if (O || (O = 0), this.openNode(N, R, O), R.state = B.OpenTag, y = this.indent(N, R, O), y += "<!DOCTYPE " + N.root().name, N.pubID && N.sysID) y += ' PUBLIC "' + N.pubID + '" "' + N.sysID + '"';
                else if (N.sysID) y += ' SYSTEM "' + N.sysID + '"';
                if (N.children.length > 0) {
                    y += " [", y += this.endline(N, R, O), R.state = B.InsideTag, c = N.children;
                    for (j = 0, b = c.length; j < b; j++) P = c[j], y += this.writeChildNode(P, R, O + 1);
                    R.state = B.CloseTag, y += "]"
                }
                return R.state = B.CloseTag, y += R.spaceBeforeSlash + ">", y += this.endline(N, R, O), R.state = B.None, this.closeNode(N, R, O), y
            }
            element(N, R, O) {
                var P, j, b, y, c, h, a, n, k, e, z1, K1, y1, J0, F0, d1, H1, Z1, q1;
                if (O || (O = 0), K1 = !1, this.openNode(N, R, O), R.state = B.OpenTag, y1 = this.indent(N, R, O) + "<" + N.name, R.pretty && R.width > 0) {
                    n = y1.length, F0 = N.attribs;
                    for (z1 in F0) {
                        if (!$.call(F0, z1)) continue;
                        if (P = F0[z1], J0 = this.attribute(P, R, O), j = J0.length, n + j > R.width) q1 = this.indent(N, R, O + 1) + J0, y1 += this.endline(N, R, O) + q1, n = q1.length;
                        else q1 = " " + J0, y1 += q1, n += q1.length
                    }
                } else {
                    d1 = N.attribs;
                    for (z1 in d1) {
                        if (!$.call(d1, z1)) continue;
                        P = d1[z1], y1 += this.attribute(P, R, O)
                    }
                }
                if (y = N.children.length, c = y === 0 ? null : N.children[0], y === 0 || N.children.every(function(O1) {
                        return (O1.type === A.Text || O1.type === A.Raw || O1.type === A.CData) && O1.value === ""
                    }))
                    if (R.allowEmpty) y1 += ">", R.state = B.CloseTag, y1 += "</" + N.name + ">" + this.endline(N, R, O);
                    else R.state = B.CloseTag, y1 += R.spaceBeforeSlash + "/>" + this.endline(N, R, O);
                else if (R.pretty && y === 1 && (c.type === A.Text || c.type === A.Raw || c.type === A.CData) && c.value != null) y1 += ">", R.state = B.InsideTag, R.suppressPrettyCount++, K1 = !0, y1 += this.writeChildNode(c, R, O + 1), R.suppressPrettyCount--, K1 = !1, R.state = B.CloseTag, y1 += "</" + N.name + ">" + this.endline(N, R, O);
                else {
                    if (R.dontPrettyTextNodes) {
                        H1 = N.children;
                        for (h = 0, k = H1.length; h < k; h++)
                            if (b = H1[h], (b.type === A.Text || b.type === A.Raw || b.type === A.CData) && b.value != null) {
                                R.suppressPrettyCount++, K1 = !0;
                                break
                            }
                    }
                    y1 += ">" + this.endline(N, R, O), R.state = B.InsideTag, Z1 = N.children;
                    for (a = 0, e = Z1.length; a < e; a++) b = Z1[a], y1 += this.writeChildNode(b, R, O + 1);
                    if (R.state = B.CloseTag, y1 += this.indent(N, R, O) + "</" + N.name + ">", K1) R.suppressPrettyCount--;
                    y1 += this.endline(N, R, O), R.state = B.None
                }
                return this.closeNode(N, R, O), y1
            }
            writeChildNode(N, R, O) {
                switch (N.type) {
                    case A.CData:
                        return this.cdata(N, R, O);
                    case A.Comment:
                        return this.comment(N, R, O);
                    case A.Element:
                        return this.element(N, R, O);
                    case A.Raw:
                        return this.raw(N, R, O);
                    case A.Text:
                        return this.text(N, R, O);
                    case A.ProcessingInstruction:
                        return this.processingInstruction(N, R, O);
                    case A.Dummy:
                        return "";
                    case A.Declaration:
                        return this.declaration(N, R, O);
                    case A.DocType:
                        return this.docType(N, R, O);
                    case A.AttributeDeclaration:
                        return this.dtdAttList(N, R, O);
                    case A.ElementDeclaration:
                        return this.dtdElement(N, R, O);
                    case A.EntityDeclaration:
                        return this.dtdEntity(N, R, O);
                    case A.NotationDeclaration:
                        return this.dtdNotation(N, R, O);
                    default:
                        throw new Error("Unknown XML node type: " + N.constructor.name)
                }
            }
            processingInstruction(N, R, O) {
                var P;
                if (this.openNode(N, R, O), R.state = B.OpenTag, P = this.indent(N, R, O) + "<?", R.state = B.InsideTag, P += N.target, N.value) P += " " + N.value;
                return R.state = B.CloseTag, P += R.spaceBeforeSlash + "?>", P += this.endline(N, R, O), R.state = B.None, this.closeNode(N, R, O), P
            }
            raw(N, R, O) {
                var P;
                return this.openNode(N, R, O), R.state = B.OpenTag, P = this.indent(N, R, O), R.state = B.InsideTag, P += N.value, R.state = B.CloseTag, P += this.endline(N, R, O), R.state = B.None, this.closeNode(N, R, O), P
            }
            text(N, R, O) {
                var P;
                return this.openNode(N, R, O), R.state = B.OpenTag, P = this.indent(N, R, O), R.state = B.InsideTag, P += N.value, R.state = B.CloseTag, P += this.endline(N, R, O), R.state = B.None, this.closeNode(N, R, O), P
            }
            dtdAttList(N, R, O) {
                var P;
                if (this.openNode(N, R, O), R.state = B.OpenTag, P = this.indent(N, R, O) + "<!ATTLIST", R.state = B.InsideTag, P += " " + N.elementName + " " + N.attributeName + " " + N.attributeType, N.defaultValueType !== "#DEFAULT") P += " " + N.defaultValueType;
                if (N.defaultValue) P += ' "' + N.defaultValue + '"';
                return R.state = B.CloseTag, P += R.spaceBeforeSlash + ">" + this.endline(N, R, O), R.state = B.None, this.closeNode(N, R, O), P
            }
            dtdElement(N, R, O) {
                var P;
                return this.openNode(N, R, O), R.state = B.OpenTag, P = this.indent(N, R, O) + "<!ELEMENT", R.state = B.InsideTag, P += " " + N.name + " " + N.value, R.state = B.CloseTag, P += R.spaceBeforeSlash + ">" + this.endline(N, R, O), R.state = B.None, this.closeNode(N, R, O), P
            }
            dtdEntity(N, R, O) {
                var P;
                if (this.openNode(N, R, O), R.state = B.OpenTag, P = this.indent(N, R, O) + "<!ENTITY", R.state = B.InsideTag, N.pe) P += " %";
                if (P += " " + N.name, N.value) P += ' "' + N.value + '"';
                else {
                    if (N.pubID && N.sysID) P += ' PUBLIC "' + N.pubID + '" "' + N.sysID + '"';
                    else if (N.sysID) P += ' SYSTEM "' + N.sysID + '"';
                    if (N.nData) P += " NDATA " + N.nData
                }
                return R.state = B.CloseTag, P += R.spaceBeforeSlash + ">" + this.endline(N, R, O), R.state = B.None, this.closeNode(N, R, O), P
            }
            dtdNotation(N, R, O) {
                var P;
                if (this.openNode(N, R, O), R.state = B.OpenTag, P = this.indent(N, R, O) + "<!NOTATION", R.state = B.InsideTag, P += " " + N.name, N.pubID && N.sysID) P += ' PUBLIC "' + N.pubID + '" "' + N.sysID + '"';
                else if (N.pubID) P += ' PUBLIC "' + N.pubID + '"';
                else if (N.sysID) P += ' SYSTEM "' + N.sysID + '"';
                return R.state = B.CloseTag, P += R.spaceBeforeSlash + ">" + this.endline(N, R, O), R.state = B.None, this.closeNode(N, R, O), P
            }
            openNode(N, R, O) {}
            closeNode(N, R, O) {}
            openAttribute(N, R, O) {}
            closeAttribute(N, R, O) {}
        }
    }).call(u9B)
});