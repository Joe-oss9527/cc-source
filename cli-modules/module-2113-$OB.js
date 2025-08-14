var $OB = E((UG3, wOB) => {
    var h78 = Pq0(),
        g78 = Sq0(),
        u78 = jq0(),
        UOB = Pv(),
        m3 = UOB.TAG_NAMES,
        uv1 = UOB.NAMESPACES,
        m78 = {
            treeAdapter: h78
        },
        d78 = /&/g,
        c78 = /\u00a0/g,
        l78 = /"/g,
        p78 = /</g,
        i78 = />/g;
    class TG1 {
        constructor(A, B) {
            this.options = g78(m78, B), this.treeAdapter = this.options.treeAdapter, this.html = "", this.startNode = A
        }
        serialize() {
            return this._serializeChildNodes(this.startNode), this.html
        }
        _serializeChildNodes(A) {
            let B = this.treeAdapter.getChildNodes(A);
            if (B)
                for (let Q = 0, Z = B.length; Q < Z; Q++) {
                    let D = B[Q];
                    if (this.treeAdapter.isElementNode(D)) this._serializeElement(D);
                    else if (this.treeAdapter.isTextNode(D)) this._serializeTextNode(D);
                    else if (this.treeAdapter.isCommentNode(D)) this._serializeCommentNode(D);
                    else if (this.treeAdapter.isDocumentTypeNode(D)) this._serializeDocumentTypeNode(D)
                }
        }
        _serializeElement(A) {
            let B = this.treeAdapter.getTagName(A),
                Q = this.treeAdapter.getNamespaceURI(A);
            if (this.html += "<" + B, this._serializeAttributes(A), this.html += ">", B !== m3.AREA && B !== m3.BASE && B !== m3.BASEFONT && B !== m3.BGSOUND && B !== m3.BR && B !== m3.COL && B !== m3.EMBED && B !== m3.FRAME && B !== m3.HR && B !== m3.IMG && B !== m3.INPUT && B !== m3.KEYGEN && B !== m3.LINK && B !== m3.META && B !== m3.PARAM && B !== m3.SOURCE && B !== m3.TRACK && B !== m3.WBR) {
                let Z = B === m3.TEMPLATE && Q === uv1.HTML ? this.treeAdapter.getTemplateContent(A) : A;
                this._serializeChildNodes(Z), this.html += "</" + B + ">"
            }
        }
        _serializeAttributes(A) {
            let B = this.treeAdapter.getAttrList(A);
            for (let Q = 0, Z = B.length; Q < Z; Q++) {
                let D = B[Q],
                    G = TG1.escapeString(D.value, !0);
                if (this.html += " ", !D.namespace) this.html += D.name;
                else if (D.namespace === uv1.XML) this.html += "xml:" + D.name;
                else if (D.namespace === uv1.XMLNS) {
                    if (D.name !== "xmlns") this.html += "xmlns:";
                    this.html += D.name
                } else if (D.namespace === uv1.XLINK) this.html += "xlink:" + D.name;
                else this.html += D.prefix + ":" + D.name;
                this.html += '="' + G + '"'
            }
        }
        _serializeTextNode(A) {
            let B = this.treeAdapter.getTextNodeContent(A),
                Q = this.treeAdapter.getParentNode(A),
                Z = void 0;
            if (Q && this.treeAdapter.isElementNode(Q)) Z = this.treeAdapter.getTagName(Q);
            if (Z === m3.STYLE || Z === m3.SCRIPT || Z === m3.XMP || Z === m3.IFRAME || Z === m3.NOEMBED || Z === m3.NOFRAMES || Z === m3.PLAINTEXT || Z === m3.NOSCRIPT) this.html += B;
            else this.html += TG1.escapeString(B, !1)
        }
        _serializeCommentNode(A) {
            this.html += "<!--" + this.treeAdapter.getCommentNodeContent(A) + "-->"
        }
        _serializeDocumentTypeNode(A) {
            let B = this.treeAdapter.getDocumentTypeNodeName(A);
            this.html += "<" + u78.serializeContent(B, null, null) + ">"
        }
    }
    TG1.escapeString = function(A, B) {
        if (A = A.replace(d78, "&amp;").replace(c78, "&nbsp;"), B) A = A.replace(l78, "&quot;");
        else A = A.replace(p78, "&lt;").replace(i78, "&gt;");
        return A
    };
    wOB.exports = TG1
});