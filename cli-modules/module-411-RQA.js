var RQA = E((A15, MQA) => {
    var Yn9 = LQA(),
        Wn9 = {
            attributeNamePrefix: "@_",
            attributesGroupName: !1,
            textNodeName: "#text",
            ignoreAttributes: !0,
            cdataPropName: !1,
            format: !1,
            indentBy: "  ",
            suppressEmptyNode: !1,
            suppressUnpairedNode: !0,
            suppressBooleanAttributes: !0,
            tagValueProcessor: function(A, B) {
                return B
            },
            attributeValueProcessor: function(A, B) {
                return B
            },
            preserveOrder: !1,
            commentPropName: !1,
            unpairedTags: [],
            entities: [{
                regex: new RegExp("&", "g"),
                val: "&amp;"
            }, {
                regex: new RegExp(">", "g"),
                val: "&gt;"
            }, {
                regex: new RegExp("<", "g"),
                val: "&lt;"
            }, {
                regex: new RegExp("'", "g"),
                val: "&apos;"
            }, {
                regex: new RegExp('"', "g"),
                val: "&quot;"
            }],
            processEntities: !0,
            stopNodes: [],
            oneListGroup: !1
        };

    function Ly(A) {
        if (this.options = Object.assign({}, Wn9, A), this.options.ignoreAttributes || this.options.attributesGroupName) this.isAttribute = function() {
            return !1
        };
        else this.attrPrefixLen = this.options.attributeNamePrefix.length, this.isAttribute = Vn9;
        if (this.processTextOrObjNode = Jn9, this.options.format) this.indentate = Xn9, this.tagEndChar = `>
`, this.newLine = `
`;
        else this.indentate = function() {
            return ""
        }, this.tagEndChar = ">", this.newLine = ""
    }
    Ly.prototype.build = function(A) {
        if (this.options.preserveOrder) return Yn9(A, this.options);
        else {
            if (Array.isArray(A) && this.options.arrayNodeName && this.options.arrayNodeName.length > 1) A = {
                [this.options.arrayNodeName]: A
            };
            return this.j2x(A, 0).val
        }
    };
    Ly.prototype.j2x = function(A, B) {
        let Q = "",
            Z = "";
        for (let D in A) {
            if (!Object.prototype.hasOwnProperty.call(A, D)) continue;
            if (typeof A[D] === "undefined") {
                if (this.isAttribute(D)) Z += ""
            } else if (A[D] === null)
                if (this.isAttribute(D)) Z += "";
                else if (D[0] === "?") Z += this.indentate(B) + "<" + D + "?" + this.tagEndChar;
            else Z += this.indentate(B) + "<" + D + "/" + this.tagEndChar;
            else if (A[D] instanceof Date) Z += this.buildTextValNode(A[D], D, "", B);
            else if (typeof A[D] !== "object") {
                let G = this.isAttribute(D);
                if (G) Q += this.buildAttrPairStr(G, "" + A[D]);
                else if (D === this.options.textNodeName) {
                    let F = this.options.tagValueProcessor(D, "" + A[D]);
                    Z += this.replaceEntitiesValue(F)
                } else Z += this.buildTextValNode(A[D], D, "", B)
            } else if (Array.isArray(A[D])) {
                let G = A[D].length,
                    F = "",
                    I = "";
                for (let Y = 0; Y < G; Y++) {
                    let W = A[D][Y];
                    if (typeof W === "undefined");
                    else if (W === null)
                        if (D[0] === "?") Z += this.indentate(B) + "<" + D + "?" + this.tagEndChar;
                        else Z += this.indentate(B) + "<" + D + "/" + this.tagEndChar;
                    else if (typeof W === "object")
                        if (this.options.oneListGroup) {
                            let J = this.j2x(W, B + 1);
                            if (F += J.val, this.options.attributesGroupName && W.hasOwnProperty(this.options.attributesGroupName)) I += J.attrStr
                        } else F += this.processTextOrObjNode(W, D, B);
                    else if (this.options.oneListGroup) {
                        let J = this.options.tagValueProcessor(D, W);
                        J = this.replaceEntitiesValue(J), F += J
                    } else F += this.buildTextValNode(W, D, "", B)
                }
                if (this.options.oneListGroup) F = this.buildObjectNode(F, D, I, B);
                Z += F
            } else if (this.options.attributesGroupName && D === this.options.attributesGroupName) {
                let G = Object.keys(A[D]),
                    F = G.length;
                for (let I = 0; I < F; I++) Q += this.buildAttrPairStr(G[I], "" + A[D][G[I]])
            } else Z += this.processTextOrObjNode(A[D], D, B)
        }
        return {
            attrStr: Q,
            val: Z
        }
    };
    Ly.prototype.buildAttrPairStr = function(A, B) {
        if (B = this.options.attributeValueProcessor(A, "" + B), B = this.replaceEntitiesValue(B), this.options.suppressBooleanAttributes && B === "true") return " " + A;
        else return " " + A + '="' + B + '"'
    };

    function Jn9(A, B, Q) {
        let Z = this.j2x(A, Q + 1);
        if (A[this.options.textNodeName] !== void 0 && Object.keys(A).length === 1) return this.buildTextValNode(A[this.options.textNodeName], B, Z.attrStr, Q);
        else return this.buildObjectNode(Z.val, B, Z.attrStr, Q)
    }
    Ly.prototype.buildObjectNode = function(A, B, Q, Z) {
        if (A === "")
            if (B[0] === "?") return this.indentate(Z) + "<" + B + Q + "?" + this.tagEndChar;
            else return this.indentate(Z) + "<" + B + Q + this.closeTag(B) + this.tagEndChar;
        else {
            let D = "</" + B + this.tagEndChar,
                G = "";
            if (B[0] === "?") G = "?", D = "";
            if ((Q || Q === "") && A.indexOf("<") === -1) return this.indentate(Z) + "<" + B + Q + G + ">" + A + D;
            else if (this.options.commentPropName !== !1 && B === this.options.commentPropName && G.length === 0) return this.indentate(Z) + `<!--${A}-->` + this.newLine;
            else return this.indentate(Z) + "<" + B + Q + G + this.tagEndChar + A + this.indentate(Z) + D
        }
    };
    Ly.prototype.closeTag = function(A) {
        let B = "";
        if (this.options.unpairedTags.indexOf(A) !== -1) {
            if (!this.options.suppressUnpairedNode) B = "/"
        } else if (this.options.suppressEmptyNode) B = "/";
        else B = `></${A}`;
        return B
    };
    Ly.prototype.buildTextValNode = function(A, B, Q, Z) {
        if (this.options.cdataPropName !== !1 && B === this.options.cdataPropName) return this.indentate(Z) + `<![CDATA[${A}]]>` + this.newLine;
        else if (this.options.commentPropName !== !1 && B === this.options.commentPropName) return this.indentate(Z) + `<!--${A}-->` + this.newLine;
        else if (B[0] === "?") return this.indentate(Z) + "<" + B + Q + "?" + this.tagEndChar;
        else {
            let D = this.options.tagValueProcessor(B, A);
            if (D = this.replaceEntitiesValue(D), D === "") return this.indentate(Z) + "<" + B + Q + this.closeTag(B) + this.tagEndChar;
            else return this.indentate(Z) + "<" + B + Q + ">" + D + "</" + B + this.tagEndChar
        }
    };
    Ly.prototype.replaceEntitiesValue = function(A) {
        if (A && A.length > 0 && this.options.processEntities)
            for (let B = 0; B < this.options.entities.length; B++) {
                let Q = this.options.entities[B];
                A = A.replace(Q.regex, Q.val)
            }
        return A
    };

    function Xn9(A) {
        return this.options.indentBy.repeat(A)
    }

    function Vn9(A) {
        if (A.startsWith(this.options.attributeNamePrefix) && A !== this.options.textNodeName) return A.substr(this.attrPrefixLen);
        else return !1
    }
    MQA.exports = Ly
});