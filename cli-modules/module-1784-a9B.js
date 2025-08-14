var a9B = E((i9B, n9B) => {
    (function() {
        var A, B, Q, Z, D, G, F, I, Y, W, J, X, V, K, C, H, z, $, L, N, R, O, P, j = {}.hasOwnProperty;
        ({
            isObject: O,
            isFunction: R,
            isPlainObject: P,
            getValue: N
        } = $M()), A = EG(), X = UK0(), K = gS1(), Z = uS1(), D = mS1(), H = aS1(), L = sS1(), C = rS1(), W = dS1(), J = nS1(), G = cS1(), I = lS1(), F = pS1(), Y = iS1(), Q = CK0(), $ = zK0(), z = oS1(), B = g71(), n9B.exports = V = class b {
            constructor(y, c, h) {
                var a;
                if (this.name = "?xml", this.type = A.Document, y || (y = {}), a = {}, !y.writer) y.writer = new z;
                else if (P(y.writer)) a = y.writer, y.writer = new z;
                this.options = y, this.writer = y.writer, this.writerOptions = this.writer.filterOptions(a), this.stringify = new $(y), this.onDataCallback = c || function() {}, this.onEndCallback = h || function() {}, this.currentNode = null, this.currentLevel = -1, this.openTags = {}, this.documentStarted = !1, this.documentCompleted = !1, this.root = null
            }
            createChildNode(y) {
                var c, h, a, n, k, e, z1, K1;
                switch (y.type) {
                    case A.CData:
                        this.cdata(y.value);
                        break;
                    case A.Comment:
                        this.comment(y.value);
                        break;
                    case A.Element:
                        a = {}, z1 = y.attribs;
                        for (h in z1) {
                            if (!j.call(z1, h)) continue;
                            c = z1[h], a[h] = c.value
                        }
                        this.node(y.name, a);
                        break;
                    case A.Dummy:
                        this.dummy();
                        break;
                    case A.Raw:
                        this.raw(y.value);
                        break;
                    case A.Text:
                        this.text(y.value);
                        break;
                    case A.ProcessingInstruction:
                        this.instruction(y.target, y.value);
                        break;
                    default:
                        throw new Error("This XML node type is not supported in a JS object: " + y.constructor.name)
                }
                K1 = y.children;
                for (k = 0, e = K1.length; k < e; k++)
                    if (n = K1[k], this.createChildNode(n), n.type === A.Element) this.up();
                return this
            }
            dummy() {
                return this
            }
            node(y, c, h) {
                if (y == null) throw new Error("Missing node name.");
                if (this.root && this.currentLevel === -1) throw new Error("Document can only have one root node. " + this.debugInfo(y));
                if (this.openCurrent(), y = N(y), c == null) c = {};
                if (c = N(c), !O(c))[h, c] = [c, h];
                if (this.currentNode = new K(this, y, c), this.currentNode.children = !1, this.currentLevel++, this.openTags[this.currentLevel] = this.currentNode, h != null) this.text(h);
                return this
            }
            element(y, c, h) {
                var a, n, k, e, z1, K1;
                if (this.currentNode && this.currentNode.type === A.DocType) this.dtdElement(...arguments);
                else if (Array.isArray(y) || O(y) || R(y)) {
                    e = this.options.noValidation, this.options.noValidation = !0, K1 = new X(this.options).element("TEMP_ROOT"), K1.element(y), this.options.noValidation = e, z1 = K1.children;
                    for (n = 0, k = z1.length; n < k; n++)
                        if (a = z1[n], this.createChildNode(a), a.type === A.Element) this.up()
                } else this.node(y, c, h);
                return this
            }
            attribute(y, c) {
                var h, a;
                if (!this.currentNode || this.currentNode.children) throw new Error("att() can only be used immediately after an ele() call in callback mode. " + this.debugInfo(y));
                if (y != null) y = N(y);
                if (O(y))
                    for (h in y) {
                        if (!j.call(y, h)) continue;
                        a = y[h], this.attribute(h, a)
                    } else {
                        if (R(c)) c = c.apply();
                        if (this.options.keepNullAttributes && c == null) this.currentNode.attribs[y] = new Q(this, y, "");
                        else if (c != null) this.currentNode.attribs[y] = new Q(this, y, c)
                    }
                return this
            }
            text(y) {
                var c;
                return this.openCurrent(), c = new L(this, y), this.onData(this.writer.text(c, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            cdata(y) {
                var c;
                return this.openCurrent(), c = new Z(this, y), this.onData(this.writer.cdata(c, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            comment(y) {
                var c;
                return this.openCurrent(), c = new D(this, y), this.onData(this.writer.comment(c, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            raw(y) {
                var c;
                return this.openCurrent(), c = new H(this, y), this.onData(this.writer.raw(c, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            instruction(y, c) {
                var h, a, n, k, e;
                if (this.openCurrent(), y != null) y = N(y);
                if (c != null) c = N(c);
                if (Array.isArray(y))
                    for (h = 0, k = y.length; h < k; h++) a = y[h], this.instruction(a);
                else if (O(y))
                    for (a in y) {
                        if (!j.call(y, a)) continue;
                        n = y[a], this.instruction(a, n)
                    } else {
                        if (R(c)) c = c.apply();
                        e = new C(this, y, c), this.onData(this.writer.processingInstruction(e, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1)
                    }
                return this
            }
            declaration(y, c, h) {
                var a;
                if (this.openCurrent(), this.documentStarted) throw new Error("declaration() must be the first node.");
                return a = new W(this, y, c, h), this.onData(this.writer.declaration(a, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            doctype(y, c, h) {
                if (this.openCurrent(), y == null) throw new Error("Missing root node name.");
                if (this.root) throw new Error("dtd() must come before the root node.");
                return this.currentNode = new J(this, c, h), this.currentNode.rootNodeName = y, this.currentNode.children = !1, this.currentLevel++, this.openTags[this.currentLevel] = this.currentNode, this
            }
            dtdElement(y, c) {
                var h;
                return this.openCurrent(), h = new F(this, y, c), this.onData(this.writer.dtdElement(h, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            attList(y, c, h, a, n) {
                var k;
                return this.openCurrent(), k = new G(this, y, c, h, a, n), this.onData(this.writer.dtdAttList(k, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            entity(y, c) {
                var h;
                return this.openCurrent(), h = new I(this, !1, y, c), this.onData(this.writer.dtdEntity(h, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            pEntity(y, c) {
                var h;
                return this.openCurrent(), h = new I(this, !0, y, c), this.onData(this.writer.dtdEntity(h, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            notation(y, c) {
                var h;
                return this.openCurrent(), h = new Y(this, y, c), this.onData(this.writer.dtdNotation(h, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            up() {
                if (this.currentLevel < 0) throw new Error("The document node has no parent.");
                if (this.currentNode) {
                    if (this.currentNode.children) this.closeNode(this.currentNode);
                    else this.openNode(this.currentNode);
                    this.currentNode = null
                } else this.closeNode(this.openTags[this.currentLevel]);
                return delete this.openTags[this.currentLevel], this.currentLevel--, this
            }
            end() {
                while (this.currentLevel >= 0) this.up();
                return this.onEnd()
            }
            openCurrent() {
                if (this.currentNode) return this.currentNode.children = !0, this.openNode(this.currentNode)
            }
            openNode(y) {
                var c, h, a, n;
                if (!y.isOpen) {
                    if (!this.root && this.currentLevel === 0 && y.type === A.Element) this.root = y;
                    if (h = "", y.type === A.Element) {
                        this.writerOptions.state = B.OpenTag, h = this.writer.indent(y, this.writerOptions, this.currentLevel) + "<" + y.name, n = y.attribs;
                        for (a in n) {
                            if (!j.call(n, a)) continue;
                            c = n[a], h += this.writer.attribute(c, this.writerOptions, this.currentLevel)
                        }
                        h += (y.children ? ">" : "/>") + this.writer.endline(y, this.writerOptions, this.currentLevel), this.writerOptions.state = B.InsideTag
                    } else {
                        if (this.writerOptions.state = B.OpenTag, h = this.writer.indent(y, this.writerOptions, this.currentLevel) + "<!DOCTYPE " + y.rootNodeName, y.pubID && y.sysID) h += ' PUBLIC "' + y.pubID + '" "' + y.sysID + '"';
                        else if (y.sysID) h += ' SYSTEM "' + y.sysID + '"';
                        if (y.children) h += " [", this.writerOptions.state = B.InsideTag;
                        else this.writerOptions.state = B.CloseTag, h += ">";
                        h += this.writer.endline(y, this.writerOptions, this.currentLevel)
                    }
                    return this.onData(h, this.currentLevel), y.isOpen = !0
                }
            }
            closeNode(y) {
                var c;
                if (!y.isClosed) {
                    if (c = "", this.writerOptions.state = B.CloseTag, y.type === A.Element) c = this.writer.indent(y, this.writerOptions, this.currentLevel) + "</" + y.name + ">" + this.writer.endline(y, this.writerOptions, this.currentLevel);
                    else c = this.writer.indent(y, this.writerOptions, this.currentLevel) + "]>" + this.writer.endline(y, this.writerOptions, this.currentLevel);
                    return this.writerOptions.state = B.None, this.onData(c, this.currentLevel), y.isClosed = !0
                }
            }
            onData(y, c) {
                return this.documentStarted = !0, this.onDataCallback(y, c + 1)
            }
            onEnd() {
                return this.documentCompleted = !0, this.onEndCallback()
            }
            debugInfo(y) {
                if (y == null) return "";
                else return "node: <" + y + ">"
            }
            ele() {
                return this.element(...arguments)
            }
            nod(y, c, h) {
                return this.node(y, c, h)
            }
            txt(y) {
                return this.text(y)
            }
            dat(y) {
                return this.cdata(y)
            }
            com(y) {
                return this.comment(y)
            }
            ins(y, c) {
                return this.instruction(y, c)
            }
            dec(y, c, h) {
                return this.declaration(y, c, h)
            }
            dtd(y, c, h) {
                return this.doctype(y, c, h)
            }
            e(y, c, h) {
                return this.element(y, c, h)
            }
            n(y, c, h) {
                return this.node(y, c, h)
            }
            t(y) {
                return this.text(y)
            }
            d(y) {
                return this.cdata(y)
            }
            c(y) {
                return this.comment(y)
            }
            r(y) {
                return this.raw(y)
            }
            i(y, c) {
                return this.instruction(y, c)
            }
            att() {
                if (this.currentNode && this.currentNode.type === A.DocType) return this.attList(...arguments);
                else return this.attribute(...arguments)
            }
            a() {
                if (this.currentNode && this.currentNode.type === A.DocType) return this.attList(...arguments);
                else return this.attribute(...arguments)
            }
            ent(y, c) {
                return this.entity(y, c)
            }
            pent(y, c) {
                return this.pEntity(y, c)
            }
            not(y, c) {
                return this.notation(y, c)
            }
        }
    }).call(i9B)
});