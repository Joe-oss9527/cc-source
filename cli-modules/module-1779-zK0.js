var zK0 = E((b9B, f9B) => {
    (function() {
        var A, B = {}.hasOwnProperty;
        f9B.exports = A = function() {
            class Q {
                constructor(Z) {
                    var D, G, F;
                    if (this.assertLegalChar = this.assertLegalChar.bind(this), this.assertLegalName = this.assertLegalName.bind(this), Z || (Z = {}), this.options = Z, !this.options.version) this.options.version = "1.0";
                    G = Z.stringify || {};
                    for (D in G) {
                        if (!B.call(G, D)) continue;
                        F = G[D], this[D] = F
                    }
                }
                name(Z) {
                    if (this.options.noValidation) return Z;
                    return this.assertLegalName("" + Z || "")
                }
                text(Z) {
                    if (this.options.noValidation) return Z;
                    return this.assertLegalChar(this.textEscape("" + Z || ""))
                }
                cdata(Z) {
                    if (this.options.noValidation) return Z;
                    return Z = "" + Z || "", Z = Z.replace("]]>", "]]]]><![CDATA[>"), this.assertLegalChar(Z)
                }
                comment(Z) {
                    if (this.options.noValidation) return Z;
                    if (Z = "" + Z || "", Z.match(/--/)) throw new Error("Comment text cannot contain double-hypen: " + Z);
                    return this.assertLegalChar(Z)
                }
                raw(Z) {
                    if (this.options.noValidation) return Z;
                    return "" + Z || ""
                }
                attValue(Z) {
                    if (this.options.noValidation) return Z;
                    return this.assertLegalChar(this.attEscape(Z = "" + Z || ""))
                }
                insTarget(Z) {
                    if (this.options.noValidation) return Z;
                    return this.assertLegalChar("" + Z || "")
                }
                insValue(Z) {
                    if (this.options.noValidation) return Z;
                    if (Z = "" + Z || "", Z.match(/\?>/)) throw new Error("Invalid processing instruction value: " + Z);
                    return this.assertLegalChar(Z)
                }
                xmlVersion(Z) {
                    if (this.options.noValidation) return Z;
                    if (Z = "" + Z || "", !Z.match(/1\.[0-9]+/)) throw new Error("Invalid version number: " + Z);
                    return Z
                }
                xmlEncoding(Z) {
                    if (this.options.noValidation) return Z;
                    if (Z = "" + Z || "", !Z.match(/^[A-Za-z](?:[A-Za-z0-9._-])*$/)) throw new Error("Invalid encoding: " + Z);
                    return this.assertLegalChar(Z)
                }
                xmlStandalone(Z) {
                    if (this.options.noValidation) return Z;
                    if (Z) return "yes";
                    else return "no"
                }
                dtdPubID(Z) {
                    if (this.options.noValidation) return Z;
                    return this.assertLegalChar("" + Z || "")
                }
                dtdSysID(Z) {
                    if (this.options.noValidation) return Z;
                    return this.assertLegalChar("" + Z || "")
                }
                dtdElementValue(Z) {
                    if (this.options.noValidation) return Z;
                    return this.assertLegalChar("" + Z || "")
                }
                dtdAttType(Z) {
                    if (this.options.noValidation) return Z;
                    return this.assertLegalChar("" + Z || "")
                }
                dtdAttDefault(Z) {
                    if (this.options.noValidation) return Z;
                    return this.assertLegalChar("" + Z || "")
                }
                dtdEntityValue(Z) {
                    if (this.options.noValidation) return Z;
                    return this.assertLegalChar("" + Z || "")
                }
                dtdNData(Z) {
                    if (this.options.noValidation) return Z;
                    return this.assertLegalChar("" + Z || "")
                }
                assertLegalChar(Z) {
                    var D, G;
                    if (this.options.noValidation) return Z;
                    if (this.options.version === "1.0") {
                        if (D = /[\0-\x08\x0B\f\x0E-\x1F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/g, this.options.invalidCharReplacement !== void 0) Z = Z.replace(D, this.options.invalidCharReplacement);
                        else if (G = Z.match(D)) throw new Error(`Invalid character in string: ${Z} at index ${G.index}`)
                    } else if (this.options.version === "1.1") {
                        if (D = /[\0\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/g, this.options.invalidCharReplacement !== void 0) Z = Z.replace(D, this.options.invalidCharReplacement);
                        else if (G = Z.match(D)) throw new Error(`Invalid character in string: ${Z} at index ${G.index}`)
                    }
                    return Z
                }
                assertLegalName(Z) {
                    var D;
                    if (this.options.noValidation) return Z;
                    if (Z = this.assertLegalChar(Z), D = /^([:A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]|[\uD800-\uDB7F][\uDC00-\uDFFF])([\x2D\.0-:A-Z_a-z\xB7\xC0-\xD6\xD8-\xF6\xF8-\u037D\u037F-\u1FFF\u200C\u200D\u203F\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]|[\uD800-\uDB7F][\uDC00-\uDFFF])*$/, !Z.match(D)) throw new Error(`Invalid character in name: ${Z}`);
                    return Z
                }
                textEscape(Z) {
                    var D;
                    if (this.options.noValidation) return Z;
                    return D = this.options.noDoubleEncoding ? /(?!&(lt|gt|amp|apos|quot);)&/g : /&/g, Z.replace(D, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r/g, "&#xD;")
                }
                attEscape(Z) {
                    var D;
                    if (this.options.noValidation) return Z;
                    return D = this.options.noDoubleEncoding ? /(?!&(lt|gt|amp|apos|quot);)&/g : /&/g, Z.replace(D, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;").replace(/\t/g, "&#x9;").replace(/\n/g, "&#xA;").replace(/\r/g, "&#xD;")
                }
            }
            return Q.prototype.convertAttKey = "@", Q.prototype.convertPIKey = "?", Q.prototype.convertTextKey = "#text", Q.prototype.convertCDataKey = "#cdata", Q.prototype.convertCommentKey = "#comment", Q.prototype.convertRawKey = "#raw", Q
        }.call(this)
    }).call(b9B)
});