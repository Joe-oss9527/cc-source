var KqB = E((XqB) => {
    var lw0, pw0, iw0;
    Object.defineProperty(XqB, "__esModule", {
        value: !0
    });
    XqB.FileSubjectTokenSupplier = void 0;
    var nw0 = W1("util"),
        aw0 = W1("fs"),
        D98 = nw0.promisify((lw0 = aw0.readFile) !== null && lw0 !== void 0 ? lw0 : () => {}),
        G98 = nw0.promisify((pw0 = aw0.realpath) !== null && pw0 !== void 0 ? pw0 : () => {}),
        F98 = nw0.promisify((iw0 = aw0.lstat) !== null && iw0 !== void 0 ? iw0 : () => {});
    class JqB {
        constructor(A) {
            this.filePath = A.filePath, this.formatType = A.formatType, this.subjectTokenFieldName = A.subjectTokenFieldName
        }
        async getSubjectToken(A) {
            let B = this.filePath;
            try {
                if (B = await G98(B), !(await F98(B)).isFile()) throw new Error
            } catch (D) {
                if (D instanceof Error) D.message = `The file at ${B} does not exist, or it is not a file. ${D.message}`;
                throw D
            }
            let Q, Z = await D98(B, {
                encoding: "utf8"
            });
            if (this.formatType === "text") Q = Z;
            else if (this.formatType === "json" && this.subjectTokenFieldName) Q = JSON.parse(Z)[this.subjectTokenFieldName];
            if (!Q) throw new Error("Unable to parse the subject_token from the credential_source file");
            return Q
        }
    }
    XqB.FileSubjectTokenSupplier = JqB
});