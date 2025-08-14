var UQA = E((te8, EQA) => {
    var {
        buildOptions: Bn9
    } = QQA(), Qn9 = KQA(), {
        prettify: Zn9
    } = HQA(), Dn9 = Sa1();
    class zQA {
        constructor(A) {
            this.externalEntities = {}, this.options = Bn9(A)
        }
        parse(A, B) {
            if (typeof A === "string");
            else if (A.toString) A = A.toString();
            else throw new Error("XML data is accepted in String or Bytes[] form.");
            if (B) {
                if (B === !0) B = {};
                let D = Dn9.validate(A, B);
                if (D !== !0) throw Error(`${D.err.msg}:${D.err.line}:${D.err.col}`)
            }
            let Q = new Qn9(this.options);
            Q.addExternalEntities(this.externalEntities);
            let Z = Q.parseXml(A);
            if (this.options.preserveOrder || Z === void 0) return Z;
            else return Zn9(Z, this.options)
        }
        addEntity(A, B) {
            if (B.indexOf("&") !== -1) throw new Error("Entity value can't have '&'");
            else if (A.indexOf("&") !== -1 || A.indexOf(";") !== -1) throw new Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
            else if (B === "&") throw new Error("An entity with value '&' is not permitted");
            else this.externalEntities[A] = B
        }
    }
    EQA.exports = zQA
});